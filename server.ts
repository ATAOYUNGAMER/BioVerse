import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { buildSourceZipBuffer } from './src/utils/sourceZip.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '2mb' }));

// Persistent disk-backed translation cache per language
const I18N_CACHE_DIR = path.resolve(__dirname, 'data', 'i18n-cache');
try {
  fs.mkdirSync(I18N_CACHE_DIR, { recursive: true });
} catch {
  // Ignore if directory already exists or read-only
}

const langCacheMemory = new Map<string, Record<string, string>>();
const SAFE_LANG_RE = /^[a-z]{2,5}(-[a-z]{2})?$/;

function getLangCacheFile(lang: string): string {
  return path.join(I18N_CACHE_DIR, `${lang}.json`);
}

function loadLangCache(lang: string): Record<string, string> {
  if (!SAFE_LANG_RE.test(lang)) return {};
  const existing = langCacheMemory.get(lang);
  if (existing) return existing;

  const filePath = getLangCacheFile(lang);
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(raw) as Record<string, string>;
      if (parsed && typeof parsed === 'object') {
        langCacheMemory.set(lang, parsed);
        return parsed;
      }
    }
  } catch {
    // Fall back to empty cache if file is malformed
  }
  const empty: Record<string, string> = {};
  langCacheMemory.set(lang, empty);
  return empty;
}

function saveLangCache(lang: string, cache: Record<string, string>): void {
  if (!SAFE_LANG_RE.test(lang)) return;
  langCacheMemory.set(lang, cache);
  try {
    fs.mkdirSync(I18N_CACHE_DIR, { recursive: true });
    const filePath = getLangCacheFile(lang);
    const tmpPath = `${filePath}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(cache), 'utf-8');
    fs.renameSync(tmpPath, filePath);
  } catch {
    // Keep in-memory cache even if disk write fails
  }
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiTranslationAvailable: Boolean(process.env.GEMINI_API_KEY),
  });
});

let cachedSourceZip: { buffer: Buffer; fileCount: number; builtAt: number } | null = null;
// Keep the archive fresh: it must always reflect the latest source edits.
const SOURCE_ZIP_CACHE_MS = 10_000;

app.get('/api/download-source', (_req, res) => {
  try {
    const now = Date.now();
    if (!cachedSourceZip || now - cachedSourceZip.builtAt > SOURCE_ZIP_CACHE_MS) {
      const built = buildSourceZipBuffer(__dirname);
      cachedSourceZip = { ...built, builtAt: now };
    }
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="bioverse-kaynak-kodlari.zip"');
    res.setHeader('Content-Length', String(cachedSourceZip.buffer.length));
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).send(cachedSourceZip.buffer);
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Source archive could not be generated';
    return res.status(500).json({ error: msg });
  }
});

// Return full cached translation map for a language (instant hydration on language switch)
app.get('/api/translations/:lang', (req, res) => {
  const lang = String(req.params.lang || '').toLowerCase().trim();
  if (!SAFE_LANG_RE.test(lang)) {
    return res.status(400).json({ error: 'Invalid language code.' });
  }
  const cache = loadLangCache(lang);
  return res.json({
    lang,
    count: Object.keys(cache).length,
    translations: cache,
  });
});

// Return cached entry counts across all persisted languages
app.get('/api/translations-stats', (_req, res) => {
  const stats: Record<string, number> = {};
  try {
    if (fs.existsSync(I18N_CACHE_DIR)) {
      for (const file of fs.readdirSync(I18N_CACHE_DIR)) {
        if (!file.endsWith('.json')) continue;
        const code = file.replace(/\.json$/, '');
        if (!SAFE_LANG_RE.test(code)) continue;
        stats[code] = Object.keys(loadLangCache(code)).length;
      }
    }
  } catch {
    // Ignore fs errors
  }
  for (const [code, map] of langCacheMemory.entries()) {
    stats[code] = Object.keys(map).length;
  }
  return res.json({ stats });
});

let geminiDepletedUntil = 0;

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

// Server-side scientific translation endpoint with persistent disk + memory caching
app.post('/api/translate', async (req, res) => {
  const { targetLanguage, targetLanguageName, texts } = req.body as {
    targetLanguage?: string;
    targetLanguageName?: string;
    texts?: Record<string, string>;
  };

  const langCode = String(targetLanguage || '').toLowerCase().trim();
  if (!SAFE_LANG_RE.test(langCode) || !texts || typeof texts !== 'object') {
    return res.status(400).json({ error: 'Invalid translation payload.' });
  }

  const cache = loadLangCache(langCode);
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
    return res.json({ translations: resultMap, cachedCount, translatedCount: 0, provider: 'cache' });
  }

  const limited = uncachedEntries.slice(0, 120);
  let provider = 'none';
  let translatedCount = 0;

  // Tier 2: Try Gemini scientific translator when key is configured & not billing-depleted
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && Date.now() > geminiDepletedUntil) {
    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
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

  // Tier 3: Automatic science-preserving fallback translator for any remaining untranslated keys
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
    saveLangCache(langCode, cache);
  }

  return res.json({
    translations: resultMap,
    cachedCount,
    translatedCount,
    provider,
  });
});

// In-memory cache for external taxonomic verification lookups (GBIF & NCBI)
const taxonomyCache = new Map<string, { ts: number; data: unknown }>();
const CACHE_TTL_MS = 1000 * 60 * 30;

async function fetchWithTimeout(url: string, timeoutMs = 5000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
  } finally {
    clearTimeout(timer);
  }
}

app.get('/api/taxonomy/gbif', async (req, res) => {
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!rawQuery || rawQuery.length > 140) {
    return res.status(400).json({ error: 'Valid taxon query parameter "q" is required.' });
  }
  const cacheKey = `gbif:${rawQuery.toLowerCase()}`;
  const cached = taxonomyCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return res.json(cached.data);
  }

  try {
    const matchUrl = `https://api.gbif.org/v1/species/match?verbose=false&name=${encodeURIComponent(rawQuery)}`;
    const resp = await fetchWithTimeout(matchUrl, 5000);
    if (!resp.ok) {
      return res.status(502).json({ error: `GBIF upstream returned HTTP ${resp.status}`, query: rawQuery });
    }
    const json = (await resp.json()) as Record<string, unknown>;

    const buildPayload = (data: Record<string, unknown>, fallbackName: string) => {
      const usageKey = data.usageKey ?? data.key ?? null;
      return {
        source: 'GBIF Backbone Taxonomy',
        query: rawQuery,
        usageKey,
        scientificName: data.scientificName ?? fallbackName,
        canonicalName: data.canonicalName ?? null,
        rank: data.rank ?? null,
        status: data.status ?? data.taxonomicStatus ?? null,
        matchType: data.matchType ?? null,
        confidence: data.confidence ?? null,
        kingdom: data.kingdom ?? null,
        phylum: data.phylum ?? null,
        class: data.class ?? null,
        order: data.order ?? null,
        family: data.family ?? null,
        genus: data.genus ?? null,
        gbifUrl: usageKey
          ? `https://www.gbif.org/species/${usageKey}`
          : `https://www.gbif.org/species/search?q=${encodeURIComponent(rawQuery)}`,
      };
    };

    const matchType = typeof json.matchType === 'string' ? json.matchType : null;
    const confidence = typeof json.confidence === 'number' ? json.confidence : null;
    const matchedName = String(json.scientificName ?? '');
    // Strain/izolat kayıtları (ör. "Helicobacter pylori_A A") tür kaydı değildir; bu durumda tür kaydını ara.
    const isStrainLabel = /_[A-Z]\b/.test(matchedName);
    const matchIsReliable =
      Boolean(json.usageKey) &&
      (matchType === 'EXACT' || matchType === 'FUZZY') &&
      (confidence ?? 0) >= 95 &&
      !isStrainLabel;

    let payload = matchIsReliable ? buildPayload(json, rawQuery) : null;

    if (!payload) {
      // GBIF eşleyicisi tür adını bazen NONE, HIGHERRANK veya strain olarak döner.
      // Bu durumda species/search içinde adı birebir eşleşen kabul edilmiş kaydı ara.
      const searchExact = async (rank: 'SPECIES' | 'GENUS'): Promise<Record<string, unknown> | null> => {
        const url = `https://api.gbif.org/v1/species/search?q=${encodeURIComponent(`"${rawQuery}"`)}&rank=${rank}&limit=20`;
        const searchResp = await fetchWithTimeout(url, 5000);
        if (!searchResp.ok) return null;
        const data = (await searchResp.json()) as { results?: Array<Record<string, unknown>> };
        const results = data.results ?? [];
        const target = rawQuery.trim().toLowerCase();
        const norm = (v: unknown) => String(v ?? '').trim().toLowerCase();
        const exactAccepted = results.find(
          (item) => norm(item.canonicalName) === target && norm(item.taxonomicStatus) === 'accepted',
        );
        if (exactAccepted) return { ...exactAccepted, matchType: 'SEARCH', confidence: null };
        const exactAny = results.find((item) => norm(item.canonicalName) === target);
        return exactAny ? { ...exactAny, matchType: 'SEARCH', confidence: null } : null;
      };

      const found = (await searchExact('SPECIES')) ?? (await searchExact('GENUS'));
      if (found) {
        payload = buildPayload(found, rawQuery);
      } else if (matchType === 'FUZZY' && json.usageKey) {
        // Ad GBIF'te küçük bir yazım farkıyla kayıtlıdır (ör. cinsiyet sonu farkı); bu eşlemeyi koru.
        payload = buildPayload(json, rawQuery);
      } else {
        // HIGHERRANK yalnızca cins düzeyinde bir eşlemedir; tür doğrulaması olarak gösterme.
        payload = {
          ...buildPayload(json, rawQuery),
          usageKey: null,
          matchType: matchType ?? 'NONE',
          confidence: null,
          gbifUrl: `https://www.gbif.org/species/search?q=${encodeURIComponent(rawQuery)}`,
        };
      }
    }

    taxonomyCache.set(cacheKey, { ts: Date.now(), data: payload });
    return res.json(payload);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'GBIF lookup timed out or failed';
    return res.status(504).json({ error: message, query: rawQuery });
  }
});

app.get('/api/taxonomy/ncbi', async (req, res) => {
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!rawQuery || rawQuery.length > 140) {
    return res.status(400).json({ error: 'Valid taxon query parameter "q" is required.' });
  }
  const cacheKey = `ncbi:${rawQuery.toLowerCase()}`;
  const cached = taxonomyCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return res.json(cached.data);
  }

  try {
    const runEsearch = async (term: string): Promise<string | null> => {
      const url = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=taxonomy&term=${encodeURIComponent(term)}&retmode=json`;
      const resp = await fetchWithTimeout(url, 5000);
      if (!resp.ok) {
        throw new Error(`NCBI esearch returned HTTP ${resp.status}`);
      }
      const json = (await resp.json()) as { esearchresult?: { idlist?: string[] } };
      return json.esearchresult?.idlist?.[0] ?? null;
    };
    // Önce bilimsel ad alanında ara; sonuç yoksa tüm adlarda (eş anlamlılar dâhil) ara.
    let taxId = await runEsearch(`${rawQuery}[Scientific Name]`);
    if (!taxId) {
      taxId = await runEsearch(rawQuery);
    }

    if (!taxId) {
      const payload = {
        source: 'NCBI Taxonomy Database',
        query: rawQuery,
        taxId: null,
        scientificName: null,
        rank: null,
        division: null,
        ncbiUrl: `https://www.ncbi.nlm.nih.gov/taxonomy/?term=${encodeURIComponent(rawQuery)}`,
      };
      taxonomyCache.set(cacheKey, { ts: Date.now(), data: payload });
      return res.json(payload);
    }

    const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=taxonomy&id=${encodeURIComponent(
      taxId,
    )}&retmode=json`;
    const sumResp = await fetchWithTimeout(summaryUrl, 5000);
    const sumJson = sumResp.ok
      ? ((await sumResp.json()) as { result?: Record<string, { scientificname?: string; commonname?: string; rank?: string; division?: string }> })
      : {};
    const record = sumJson.result?.[taxId];

    const payload = {
      source: 'NCBI Taxonomy Database',
      query: rawQuery,
      taxId,
      scientificName: record?.scientificname ?? rawQuery,
      commonName: record?.commonname ?? null,
      rank: record?.rank ?? null,
      division: record?.division ?? null,
      ncbiUrl: `https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=${taxId}`,
    };
    taxonomyCache.set(cacheKey, { ts: Date.now(), data: payload });
    return res.json(payload);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'NCBI lookup timed out or failed';
    return res.status(504).json({ error: message, query: rawQuery });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, process.env.HOST || '127.0.0.1', () => {
    console.log(`BIOVERSE server listening on http://localhost:${PORT}`);
  });
}

startServer();
