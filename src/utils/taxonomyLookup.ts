/**
 * Biyolojik taksonomi doğrulama (GBIF & NCBI) için ortak arama mantığı.
 * Express sunucusu (`server.ts`) ve Vercel API fonksiyonları (`api/taxonomy/*`) bu dosyayı kullanır.
 */

export interface TaxonomyLookupResult {
  status: number;
  body: unknown;
}

const CACHE_TTL_MS = 1000 * 60 * 30;
const taxonomyCache = new Map<string, { ts: number; data: unknown }>();

function parseQuery(input: unknown): string | null {
  const raw = typeof input === 'string' ? input.trim() : '';
  return raw && raw.length <= 140 ? raw : null;
}

async function fetchWithTimeout(url: string, timeoutMs = 9000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Taksonomi servisleri (GBIF/NCBI) bazen yavaş yanıt verir veya geçici 5xx/429 döner.
 * Bu yüzden daha uzun zaman aşımı ve tek yeniden deneme uygulanır; aksi halde
 * "eşleşme bulunamadı" gibi görünen hatalar oluşuyordu.
 */
async function fetchTaxonomy(url: string, timeoutMs = 9000, attempts = 2): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const resp = await fetchWithTimeout(url, timeoutMs);
      // 429 = NCBI hız sınırı (API anahtarsız saniyede ~3 istek); kısa bekleyip tekrar dene.
      if (resp.ok || (resp.status < 500 && resp.status !== 429)) return resp;
      lastError = new Error(`HTTP ${resp.status}`);
    } catch (err) {
      lastError = err;
    }
    if (attempt < attempts) {
      await new Promise((resolve) => setTimeout(resolve, 400 * attempt + 600));
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Taxonomy fetch failed');
}

// NCBI eutils isteklerini sıraya sokup aralarında en az ~400 ms bırakır (hız sınırına takılmasın).
let eutilsChain: Promise<void> = Promise.resolve();
let lastEutilsAt = 0;
const EUTILS_MIN_INTERVAL_MS = 420;

async function fetchEutils(url: string): Promise<Response> {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const previous = eutilsChain;
  eutilsChain = previous.then(() => gate);
  await previous;
  try {
    const wait = Math.max(0, EUTILS_MIN_INTERVAL_MS - (Date.now() - lastEutilsAt));
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    lastEutilsAt = Date.now();
    return await fetchTaxonomy(url);
  } finally {
    release();
  }
}

export async function lookupGbif(input: unknown): Promise<TaxonomyLookupResult> {
  const rawQuery = parseQuery(input);
  if (!rawQuery) {
    return { status: 400, body: { error: 'Valid taxon query parameter "q" is required.' } };
  }
  const cacheKey = `gbif:${rawQuery.toLowerCase()}`;
  const cached = taxonomyCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return { status: 200, body: cached.data };
  }

  try {
    const matchUrl = `https://api.gbif.org/v1/species/match?verbose=false&name=${encodeURIComponent(rawQuery)}`;
    const resp = await fetchTaxonomy(matchUrl);
    if (!resp.ok) {
      return { status: 502, body: { error: `GBIF upstream returned HTTP ${resp.status}`, query: rawQuery } };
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
        const searchResp = await fetchTaxonomy(url);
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
    return { status: 200, body: payload };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'GBIF lookup timed out or failed';
    return { status: 504, body: { error: message, query: rawQuery } };
  }
}

export async function lookupNcbi(input: unknown): Promise<TaxonomyLookupResult> {
  const rawQuery = parseQuery(input);
  if (!rawQuery) {
    return { status: 400, body: { error: 'Valid taxon query parameter "q" is required.' } };
  }
  const cacheKey = `ncbi:${rawQuery.toLowerCase()}`;
  const cached = taxonomyCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return { status: 200, body: cached.data };
  }

  try {
    const runEsearch = async (term: string): Promise<string | null> => {
      const url = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=taxonomy&term=${encodeURIComponent(term)}&retmode=json&tool=bioverse`;
      const resp = await fetchEutils(url);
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
      return { status: 200, body: payload };
    }

    const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=taxonomy&id=${encodeURIComponent(
      taxId,
    )}&retmode=json&tool=bioverse`;
    const sumResp = await fetchEutils(summaryUrl);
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
    return { status: 200, body: payload };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'NCBI lookup timed out or failed';
    return { status: 504, body: { error: message, query: rawQuery } };
  }
}
