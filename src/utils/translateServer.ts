import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import fs from 'fs';
import path from 'path';

export const SAFE_LANG_RE = /^[a-z]{2,5}(-[a-z]{2})?$/;

export interface ServiceResult {
  status: number;
  body: unknown;
}

const TURKISH_DIACRITICS_RE = /[şğıİöüçŞĞÖÜÇ]/;
const TURKISH_BIO_WORDS_RE =
  /\b(kromozom|milyon|baz|çifti|dairesel|plazmit|plazmitleri|suşu|hücre|bölünme|kalp|damar|yaklaşık|çift|sarmal|genom|tür|canlı|canlılar|üreme|solunum)\b/i;

function detectSourceLang(text: string): 'tr' | 'en' {
  if (TURKISH_DIACRITICS_RE.test(text) || TURKISH_BIO_WORDS_RE.test(text)) {
    return 'tr';
  }
  return 'en';
}

const PROTECTED_SCI_RE =
  /\b(?:BIOVERSE|Homo sapiens|Escherichia coli|Halobacterium salinarum|Arabidopsis thaliana|Saccharomyces cerevisiae|Pan troglodytes|Aquila chrysaetos|Plasmodium falciparum|Deinococcus radiodurans|Thermus aquaticus|Methanocaldococcus jannaschii|Bacteriophage T4|Streptococcus pneumoniae|Staphylococcus aureus|Mycobacterium tuberculosis|Pseudomonas aeruginosa|Bacillus subtilis|Lactobacillus acidophilus|Drosophila melanogaster|Caenorhabditis elegans|Danio rerio|Mus musculus|Canis lupus|Panthera leo|Orcinus orca|Balaenoptera musculus|CRISPR-Cas9|CRISPR|RuBisCO|NADPH|NADP\+|NADP⁺|NADH|FADH₂|FADH2|ATP|ADP|AMP|mRNA|tRNA|rRNA|cDNA|pgRNA|dsDNA-RT|ssRNA-RT|dsDNA|ssDNA|dsRNA|\+ssRNA|-ssRNA|DNA|RNA|PSII|PSI|ICTV|IUCN|GBIF|NCBI|WebGL|H₂O|H2O|CO₂|CO2|O₂|O2|N₂|C₆H₁₂O₆|C6H12O6|K-12|70S|80S|3D|2n)\b/g;

function maskScientificTerms(text: string): { masked: string; tokens: string[] } {
  const tokens: string[] = [];
  const masked = text.replace(PROTECTED_SCI_RE, (match) => {
    const idx = tokens.length;
    tokens.push(match);
    return `ZXQ${idx}QXZ`;
  });
  return { masked, tokens };
}

function unmaskScientificTerms(text: string, tokens: string[]): string {
  let out = text;
  tokens.forEach((tok, idx) => {
    out = out.replace(new RegExp(`ZXQ\\s*${idx}\\s*QXZ`, 'gi'), tok);
  });
  return out;
}

function toMyMemoryLang(code: string): string {
  if (code === 'zh') return 'zh-CN';
  return code;
}

async function translateSingleWithMyMemory(text: string, targetLang: string): Promise<string | null> {
  const sourceLang = detectSourceLang(text);
  if (sourceLang === targetLang) return text;

  const { masked, tokens } = maskScientificTerms(text);
  const langpair = `${toMyMemoryLang(sourceLang)}|${toMyMemoryLang(targetLang)}`;

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(masked)}&langpair=${encodeURIComponent(langpair)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!resp.ok) return null;

    const data = (await resp.json()) as {
      responseStatus?: number;
      responseData?: { translatedText?: string };
    };
    if (data.responseStatus !== 200 || !data.responseData?.translatedText) return null;
    const rawTranslated = data.responseData.translatedText.trim();
    if (!rawTranslated || rawTranslated.toUpperCase().includes('MYMEMORY WARNING')) return null;

    return unmaskScientificTerms(rawTranslated, tokens);
  } catch {
    return null;
  }
}

async function translateEntriesWithMyMemory(
  entries: Array<[string, string]>,
  targetLang: string,
): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  const CONCURRENCY = 8;
  let cursor = 0;

  async function worker(): Promise<void> {
    while (cursor < entries.length) {
      const idx = cursor++;
      const [key, text] = entries[idx];
      const translated = await translateSingleWithMyMemory(text, targetLang);
      if (translated) {
        out[key] = translated;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, entries.length) }, () => worker()));
  return out;
}

async function translateChunkWithGemini(
  ai: GoogleGenAI,
  targetLanguage: string,
  targetLanguageName: string,
  chunkEntries: Array<[string, string]>,
): Promise<Record<string, string>> {
  const indexedPayload = chunkEntries.map(([key, text], idx) => ({ id: idx, key, text }));

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: `Translate every "text" field in this JSON array into natural, publication-grade ${targetLanguageName} (ISO: ${targetLanguage}).

STRICT SCIENTIFIC & UI TRANSLATION RULES:
1. Translate EVERY translatable word completely into ${targetLanguageName}. Never leave English or Turkish UI/description words untranslated.
2. PRESERVE all Latin binomial taxonomic names (e.g., Homo sapiens, Escherichia coli, Arabidopsis thaliana, Saccharomyces cerevisiae, Halobacterium salinarum, Pan troglodytes, Aquila chrysaetos) in their exact Latin form.
3. PRESERVE all chemical formulas (H2O, H₂O, ATP, CO2, CO₂, O2, O₂, C6H12O6, C₆H₁₂O₆, NADPH, NADH, FADH2), molecular/gene symbols (DNA, RNA, mRNA, tRNA, rRNA, CRISPR-Cas9, RuBisCO, PSII, PSI, ICTV, IUCN, GBIF, NCBI), and SI units (nm, µm, mm, cm, m, kDa, Mbp, Gbp, mmHg, pH, °C, L/dk -> localize time unit like L/min).
4. Keep biological and anatomical terminology scientifically accurate for high school, university, and research audiences.
5. Keep punctuation, formatting arrows (→), bullet structure, and concise length appropriate for UI buttons/cards/labels.
6. Return ALL ${indexedPayload.length} items with their exact original "key" and translated "value".

Input:
${JSON.stringify(indexedPayload.map(({ key, text }) => ({ key, text })))}`,
    config: {
      systemInstruction: `You are a senior biology encyclopedia translator fluent in ${targetLanguageName}. Return valid JSON matching the schema with every single input key translated accurately into ${targetLanguageName}.`,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          translations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                key: { type: Type.STRING },
                value: { type: Type.STRING },
              },
              required: ['key', 'value'],
            },
          },
        },
        required: ['translations'],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? '{}').trim()) as {
    translations?: Array<{ key: string; value: string }>;
  };

  const out: Record<string, string> = {};
  if (Array.isArray(parsed.translations)) {
    for (const item of parsed.translations) {
      if (item.key && typeof item.value === 'string' && item.value.trim().length > 0) {
        out[item.key] = item.value.trim();
      }
    }
  }
  return out;
}

export interface TranslationServiceOptions {
  /** Disk cache folder. Leave out on read-only hosts such as Vercel. */
  cacheDir?: string | null;
  geminiApiKey?: string | null;
}

/**
 * Translation cache and endpoint logic shared by the local Express server and
 * the Vercel serverless functions (api/translate, api/translations, api/translations-stats).
 */
export function createTranslationService(options: TranslationServiceOptions = {}) {
  const cacheDir = options.cacheDir ?? null;
  const memory = new Map<string, Record<string, string>>();
  let geminiDepletedUntil = 0;

  if (cacheDir) {
    try {
      fs.mkdirSync(cacheDir, { recursive: true });
    } catch {
      // Ignore if the directory already exists or the disk is read-only
    }
  }

  function cachePath(lang: string): string | null {
    return cacheDir ? path.join(cacheDir, `${lang}.json`) : null;
  }

  function load(lang: string): Record<string, string> {
    if (!SAFE_LANG_RE.test(lang)) return {};
    const existing = memory.get(lang);
    if (existing) return existing;

    const filePath = cachePath(lang);
    if (filePath) {
      try {
        if (fs.existsSync(filePath)) {
          const raw = fs.readFileSync(filePath, 'utf-8');
          const parsed = JSON.parse(raw) as Record<string, string>;
          if (parsed && typeof parsed === 'object') {
            memory.set(lang, parsed);
            return parsed;
          }
        }
      } catch {
        // Fall back to an empty cache if the file is malformed
      }
    }
    const empty: Record<string, string> = {};
    memory.set(lang, empty);
    return empty;
  }

  function save(lang: string, cache: Record<string, string>): void {
    if (!SAFE_LANG_RE.test(lang)) return;
    memory.set(lang, cache);
    const filePath = cachePath(lang);
    if (!filePath) return;
    try {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      const tmpPath = `${filePath}.${Date.now()}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(cache), 'utf-8');
      fs.renameSync(tmpPath, filePath);
    } catch {
      // Keep the in-memory cache even if the disk write fails
    }
  }

  async function handleTranslate(body: unknown): Promise<ServiceResult> {
    const { targetLanguage, targetLanguageName, texts } = (body ?? {}) as {
      targetLanguage?: string;
      targetLanguageName?: string;
      texts?: Record<string, string>;
    };

    const langCode = String(targetLanguage || '').toLowerCase().trim();
    if (!SAFE_LANG_RE.test(langCode) || !texts || typeof texts !== 'object') {
      return { status: 400, body: { error: 'Invalid translation payload.' } };
    }

    const cache = load(langCode);
    const resultMap: Record<string, string> = {};
    const uncachedEntries: Array<[string, string]> = [];

    for (const [k, rawVal] of Object.entries(texts)) {
      if (typeof rawVal !== 'string') continue;
      const trimmed = rawVal.trim();
      if (!trimmed) continue;
      if (cache[k]) {
        resultMap[k] = cache[k];
      } else {
        uncachedEntries.push([k, trimmed]);
      }
    }

    const cachedCount = Object.keys(resultMap).length;
    if (uncachedEntries.length === 0) {
      return {
        status: 200,
        body: { translations: resultMap, cachedCount, translatedCount: 0, provider: 'cache' },
      };
    }

    const limited = uncachedEntries.slice(0, 120);
    let provider = 'none';
    let translatedCount = 0;

    // Tier 2: Gemini scientific translator when a key is configured and billing is not depleted
    const apiKey = options.geminiApiKey ?? process.env.GEMINI_API_KEY;
    if (apiKey && Date.now() > geminiDepletedUntil) {
      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });

        const CHUNK_SIZE = 45;
        const chunks: Array<Array<[string, string]>> = [];
        for (let i = 0; i < limited.length; i += CHUNK_SIZE) {
          chunks.push(limited.slice(i, i + CHUNK_SIZE));
        }

        const chunkResults = await Promise.all(
          chunks.map((chunk) => translateChunkWithGemini(ai, langCode, targetLanguageName || langCode, chunk)),
        );

        for (const part of chunkResults) {
          for (const [k, val] of Object.entries(part)) {
            resultMap[k] = val;
            cache[k] = val;
            translatedCount += 1;
          }
        }
        if (translatedCount > 0) provider = 'gemini';
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        if (message.includes('402') || message.includes('RESOURCE_EXHAUSTED') || message.includes('prepayment')) {
          geminiDepletedUntil = Date.now() + 15 * 60_000;
        }
      }
    }

    // Tier 3: Science-preserving fallback translator for remaining keys
    const stillMissing = limited.filter(([k]) => !resultMap[k]);
    if (stillMissing.length > 0) {
      const fallbackOut = await translateEntriesWithMyMemory(stillMissing, langCode);
      for (const [k, val] of Object.entries(fallbackOut)) {
        resultMap[k] = val;
        cache[k] = val;
        translatedCount += 1;
      }
      if (Object.keys(fallbackOut).length > 0) {
        provider = provider === 'gemini' ? 'gemini+fallback' : 'mymemory-sci';
      }
    }

    if (translatedCount > 0) {
      save(langCode, cache);
    }

    return {
      status: 200,
      body: { translations: resultMap, cachedCount, translatedCount, provider },
    };
  }

  function handleTranslations(rawLang: string | undefined): ServiceResult {
    const lang = String(rawLang || '').toLowerCase().trim();
    if (!SAFE_LANG_RE.test(lang)) {
      return { status: 400, body: { error: 'Invalid language code.' } };
    }
    const cache = load(lang);
    return {
      status: 200,
      body: { lang, count: Object.keys(cache).length, translations: cache },
    };
  }

  function handleStats(): ServiceResult {
    const stats: Record<string, number> = {};
    if (cacheDir) {
      try {
        if (fs.existsSync(cacheDir)) {
          for (const file of fs.readdirSync(cacheDir)) {
            if (!file.endsWith('.json')) continue;
            const code = file.replace(/\.json$/, '');
            if (!SAFE_LANG_RE.test(code)) continue;
            stats[code] = Object.keys(load(code)).length;
          }
        }
      } catch {
        // Ignore fs errors
      }
    }
    for (const [code, map] of memory.entries()) {
      stats[code] = Object.keys(map).length;
    }
    return { status: 200, body: { stats } };
  }

  function markGeminiDepleted(durationMs = 15 * 60_000): void {
    geminiDepletedUntil = Date.now() + durationMs;
  }

  return { handleTranslate, handleTranslations, handleStats, markGeminiDepleted };
}
