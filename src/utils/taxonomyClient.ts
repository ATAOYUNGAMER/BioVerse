import { lookupGbif, lookupNcbi } from './taxonomyLookup';

export interface GbifLookupData {
  usageKey: number | null;
  scientificName: string;
  rank: string | null;
  status: string | null;
  confidence: number | null;
  gbifUrl: string;
  [key: string]: unknown;
}

export interface NcbiLookupData {
  taxId: string | null;
  scientificName: string | null;
  division: string | null;
  ncbiUrl: string;
  [key: string]: unknown;
}

async function fetchJsonFromApi(path: string): Promise<unknown | null> {
  try {
    const res = await fetch(path);
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) return null;
    return (await res.json()) as unknown;
  } catch {
    return null;
  }
}

/**
 * Önce kendi `/api/taxonomy/gbif` ucunu dener. Sunucu fonksiyonu yoksa (statik Vercel deploy'u gibi)
 * GBIF'e doğrudan tarayıcıdan gider; GBIF CORS'a izin verir.
 */
export async function fetchGbifTaxonomy(query: string): Promise<GbifLookupData> {
  const fromApi = await fetchJsonFromApi(`/api/taxonomy/gbif?q=${encodeURIComponent(query)}`);
  if (fromApi) return fromApi as GbifLookupData;
  const fallback = await lookupGbif(query);
  if (fallback.status !== 200) throw new Error(`GBIF HTTP ${fallback.status}`);
  return fallback.body as GbifLookupData;
}

/**
 * Önce kendi `/api/taxonomy/ncbi` ucunu dener. Sunucu fonksiyonu yoksa (statik Vercel deploy'u gibi)
 * NCBI E-utilities'e doğrudan tarayıcıdan gider; NCBI CORS'a izin verir.
 */
export async function fetchNcbiTaxonomy(query: string): Promise<NcbiLookupData> {
  const fromApi = await fetchJsonFromApi(`/api/taxonomy/ncbi?q=${encodeURIComponent(query)}`);
  if (fromApi) return fromApi as NcbiLookupData;
  const fallback = await lookupNcbi(query);
  if (fallback.status !== 200) throw new Error(`NCBI HTTP ${fallback.status}`);
  return fallback.body as NcbiLookupData;
}
