import { lookupNcbi } from '../../src/utils/taxonomyLookup.js';

interface ApiRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export const config = { maxDuration: 30 };

/** Vercel serverless fonksiyonu: /api/taxonomy/ncbi?q=... */
export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }
  const rawQuery = req.query?.q;
  const query = Array.isArray(rawQuery) ? rawQuery[0] : rawQuery ?? '';
  const result = await lookupNcbi(query);
  res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=600');
  res.status(result.status).json(result.body);
}
