import { useSyncExternalStore } from 'react';
import { getLanguageMeta } from './languages';
import { storage } from '../utils/storage';

/**
 * Fast, deterministic FNV-1a content hash so identical English/Turkish source strings
 * anywhere in BIOVERSE share one persistent server & localStorage cache entry.
 */
export function contentHashKey(text: string): string {
  const normalized = text.trim();
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b1;
  for (let i = 0; i < normalized.length; i++) {
    const c = normalized.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `k_${(h1 >>> 0).toString(36)}_${(h2 >>> 0).toString(36)}_${normalized.length}`;
}

const PURE_SYMBOLS_OR_NUMBERS_RE = /^[\d\s.,–—\-+/%°µ·×()=<>→:;!?'"[\]{}|~^₂₃₄₅₆₇₈₉₀₁]+$/;

export function isNonTranslatable(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length <= 1) return true;
  if (PURE_SYMBOLS_OR_NUMBERS_RE.test(trimmed)) return true;
  return false;
}

interface StoreSnapshot {
  version: number;
  translating: boolean;
  pendingCount: number;
}

class TranslationStore {
  private cache: Record<string, Record<string, string>> = {};
  private hydratedLangs = new Set<string>();
  private hydratePromises = new Map<string, Promise<void>>();
  private pendingQueues = new Map<string, Map<string, string>>();
  private inFlightKeys = new Map<string, Set<string>>();
  private failedTimestamps = new Map<string, Map<string, number>>();
  private flushTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private activeRequests = 0;
  private listeners = new Set<() => void>();
  private snapshot: StoreSnapshot = { version: 0, translating: false, pendingCount: 0 };
  private initializedFromLocal = false;

  private ensureLocalLoaded(): void {
    if (this.initializedFromLocal) return;
    this.initializedFromLocal = true;
    if (typeof window !== 'undefined') {
      try {
        this.cache = storage.getAiTranslationCache();
      } catch {
        this.cache = {};
      }
    }
  }

  private emit(): void {
    let pendingCount = 0;
    for (const q of this.pendingQueues.values()) pendingCount += q.size;
    for (const s of this.inFlightKeys.values()) pendingCount += s.size;

    this.snapshot = {
      version: this.snapshot.version + 1,
      translating: this.activeRequests > 0 || pendingCount > 0,
      pendingCount,
    };
    this.listeners.forEach((fn) => fn());
  }

  public subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  public getSnapshot = (): StoreSnapshot => {
    this.ensureLocalLoaded();
    return this.snapshot;
  };

  public getLangMap(lang: string): Record<string, string> {
    this.ensureLocalLoaded();
    return this.cache[lang] ?? {};
  }

  public getCached(lang: string, key: string): string | undefined {
    this.ensureLocalLoaded();
    return this.cache[lang]?.[key];
  }

  public getCachedCount(lang: string): number {
    this.ensureLocalLoaded();
    return Object.keys(this.cache[lang] ?? {}).length;
  }

  public hydrateLanguage(lang: string): Promise<void> {
    this.ensureLocalLoaded();
    if (typeof window === 'undefined' || typeof fetch !== 'function') {
      return Promise.resolve();
    }
    if (this.hydratedLangs.has(lang)) {
      return Promise.resolve();
    }
    const existingPromise = this.hydratePromises.get(lang);
    if (existingPromise) return existingPromise;

    const promise = (async () => {
      try {
        const res = await fetch(`/api/translations/${encodeURIComponent(lang)}`);
        if (!res.ok) return;
        const data = (await res.json()) as { translations?: Record<string, string> };
        if (data.translations && Object.keys(data.translations).length > 0) {
          this.mergeTranslations(lang, data.translations, false);
        }
      } catch {
        // Ignore network errors during hydration
      } finally {
        this.hydratedLangs.add(lang);
        this.hydratePromises.delete(lang);
      }
    })();

    this.hydratePromises.set(lang, promise);
    return promise;
  }

  public mergeTranslations(lang: string, entries: Record<string, string>, persistLocal = true): void {
    this.ensureLocalLoaded();
    const prev = this.cache[lang] ?? {};
    let changed = false;
    const next = { ...prev };
    for (const [k, v] of Object.entries(entries)) {
      if (typeof v === 'string' && v.trim().length > 0 && next[k] !== v) {
        next[k] = v;
        changed = true;
      }
    }
    if (!changed) return;
    this.cache = { ...this.cache, [lang]: next };
    if (persistLocal && typeof window !== 'undefined') {
      storage.setAiTranslationCache(this.cache);
    }
    this.emit();
  }

  public queue(lang: string, key: string, sourceText: string): void {
    this.ensureLocalLoaded();
    if (typeof window === 'undefined' || typeof fetch !== 'function') {
      return;
    }
    if (isNonTranslatable(sourceText)) return;
    if (this.cache[lang]?.[key]) return;

    const inFlight = this.inFlightKeys.get(lang);
    if (inFlight?.has(key)) return;

    const failedMap = this.failedTimestamps.get(lang);
    const failedAt = failedMap?.get(key);
    if (failedAt && Date.now() - failedAt < 30_000) return;

    let q = this.pendingQueues.get(lang);
    if (!q) {
      q = new Map<string, string>();
      this.pendingQueues.set(lang, q);
    }
    if (q.has(key)) return;
    q.set(key, sourceText.trim());

    // Kick off hydration if not yet done
    if (!this.hydratedLangs.has(lang) && !this.hydratePromises.has(lang)) {
      void this.hydrateLanguage(lang);
    }

    if (!this.flushTimers.has(lang)) {
      const timer = setTimeout(() => {
        this.flushTimers.delete(lang);
        void this.flush(lang);
      }, 65);
      this.flushTimers.set(lang, timer);
    }
  }

  public async flush(lang: string): Promise<void> {
    // Wait for initial server cache hydration so we don't re-translate cached items
    const hydrateP = this.hydratePromises.get(lang);
    if (hydrateP) {
      await hydrateP;
    }

    const q = this.pendingQueues.get(lang);
    if (!q || q.size === 0) return;

    const batchEntries: Array<[string, string]> = [];
    for (const [k, text] of q.entries()) {
      if (!this.cache[lang]?.[k]) {
        batchEntries.push([k, text]);
      }
    }
    q.clear();

    if (batchEntries.length === 0) {
      this.emit();
      return;
    }

    let inFlight = this.inFlightKeys.get(lang);
    if (!inFlight) {
      inFlight = new Set<string>();
      this.inFlightKeys.set(lang, inFlight);
    }
    for (const [k] of batchEntries) inFlight.add(k);

    const langMeta = getLanguageMeta(lang);
    const CHUNK = 90;
    const chunks: Array<Array<[string, string]>> = [];
    for (let i = 0; i < batchEntries.length; i += CHUNK) {
      chunks.push(batchEntries.slice(i, i + CHUNK));
    }

    this.activeRequests += 1;
    this.emit();

    try {
      await Promise.all(
        chunks.map(async (chunk) => {
          const textsObj = Object.fromEntries(chunk);
          try {
            const res = await fetch('/api/translate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                targetLanguage: lang,
                targetLanguageName: langMeta.englishName,
                texts: textsObj,
              }),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = (await res.json()) as { translations?: Record<string, string> };
            if (data.translations) {
              this.mergeTranslations(lang, data.translations, true);
            }
            // Mark any keys still missing after response to avoid tight retry loops
            let failed = this.failedTimestamps.get(lang);
            for (const [k] of chunk) {
              if (!data.translations?.[k] && !this.cache[lang]?.[k]) {
                if (!failed) {
                  failed = new Map<string, number>();
                  this.failedTimestamps.set(lang, failed);
                }
                failed.set(k, Date.now());
              }
            }
          } catch {
            let failed = this.failedTimestamps.get(lang);
            if (!failed) {
              failed = new Map<string, number>();
              this.failedTimestamps.set(lang, failed);
            }
            const now = Date.now();
            for (const [k] of chunk) failed.set(k, now);
          } finally {
            for (const [k] of chunk) inFlight?.delete(k);
          }
        }),
      );
    } finally {
      this.activeRequests = Math.max(0, this.activeRequests - 1);
      this.emit();

      // If new items were queued while translating, flush them next
      const remaining = this.pendingQueues.get(lang);
      if (remaining && remaining.size > 0 && !this.flushTimers.has(lang)) {
        const timer = setTimeout(() => {
          this.flushTimers.delete(lang);
          void this.flush(lang);
        }, 80);
        this.flushTimers.set(lang, timer);
      }
    }
  }

  public async translateExplicit(
    lang: string,
    items: Array<{ key: string; text: string }>,
  ): Promise<void> {
    if (lang === 'tr' || lang === 'en') return;
    for (const item of items) {
      if (item.text.trim()) {
        this.queue(lang, item.key, item.text);
      }
    }
    const existingTimer = this.flushTimers.get(lang);
    if (existingTimer) {
      clearTimeout(existingTimer);
      this.flushTimers.delete(lang);
    }
    await this.flush(lang);
  }
}

export const translationStore = new TranslationStore();

/**
 * Subscribe a React component to automatic translation updates.
 */
export function useTranslationStoreSnapshot(): StoreSnapshot {
  return useSyncExternalStore(
    translationStore.subscribe,
    translationStore.getSnapshot,
    translationStore.getSnapshot,
  );
}

/**
 * Resolves a localized dictionary or queues an automatic background scientific translation
 * into `lang` whenever the target language entry is missing.
 */
export function resolveAutoLocalized(
  text: Record<string, string> | undefined,
  lang: string,
  extraCache?: Record<string, string>,
  explicitKey?: string,
  autoQueue = true,
): string {
  if (!text) return '';
  if (text[lang] && text[lang].trim().length > 0) return text[lang];
  if (lang === 'tr') return text.tr || text.en || '';
  if (lang === 'en') return text.en || text.tr || '';

  const source = text.en || text.tr || '';
  if (!source) return '';

  // Check explicit cache key first (legacy compatibility)
  if (explicitKey) {
    const hit = extraCache?.[explicitKey] ?? translationStore.getCached(lang, explicitKey);
    if (hit) return hit;
  }

  // Check deterministic content-hash cache
  const hashKey = contentHashKey(source);
  const hashHit = extraCache?.[hashKey] ?? translationStore.getCached(lang, hashKey);
  if (hashHit) return hashHit;

  // Automatically enqueue for fast batch translation + persistent server caching
  if (autoQueue) {
    translationStore.queue(lang, hashKey, source);
  }
  return source;
}

/**
 * Drop-in universal helper replacing local `L(lang, tr, en, fa, ar)` functions
 * in interactive labs and SVG diagrams. Automatically translates to all 14 languages.
 */
export function locText(lang: string, tr: string, en: string, fa?: string, ar?: string): string {
  if (lang === 'tr') return tr;
  if (lang === 'en') return en;
  if (lang === 'fa' && fa) return fa;
  if (lang === 'ar' && ar) return ar;
  return resolveAutoLocalized({ tr, en, ...(fa ? { fa } : {}), ...(ar ? { ar } : {}) }, lang);
}

const TURKISH_FIELD_RE =
  /[şğıİöüçŞĞÖÜÇ]|\b(kromozom|milyon|baz|dairesel|plazmit|suşu|hücre|bölünme|kalp|yaklaşık)\b/i;

/**
 * Translates plain single-language strings (e.g., Turkish chromosome/genome strings in legacy records)
 * into any active language (including English) while keeping already-matching strings instant.
 */
export function locDynamic(text: string | undefined, lang: string): string {
  if (!text) return '';
  const trimmed = text.trim();
  if (!trimmed || isNonTranslatable(trimmed)) return trimmed;
  const isTr = TURKISH_FIELD_RE.test(trimmed);
  if (lang === 'tr' && isTr) return trimmed;
  if (lang === 'en' && !isTr) return trimmed;

  const hashKey = contentHashKey(trimmed);
  const hit = translationStore.getCached(lang, hashKey);
  if (hit) return hit;

  translationStore.queue(lang, hashKey, trimmed);
  return trimmed;
}

/**
 * Locale-aware number & date formatting helpers for BIOVERSE.
 */
export function formatLocaleNumber(value: number, lang: string, options?: Intl.NumberFormatOptions): string {
  try {
    return new Intl.NumberFormat(lang, options).format(value);
  } catch {
    return String(value);
  }
}

export function formatLocaleDate(isoOrDate: string | Date, lang: string): string {
  try {
    const d = typeof isoOrDate === 'string' ? new Date(isoOrDate) : isoOrDate;
    if (Number.isNaN(d.getTime())) return String(isoOrDate);
    return new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short', day: 'numeric' }).format(d);
  } catch {
    return String(isoOrDate);
  }
}
