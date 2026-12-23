import { createTranslationService } from '../../src/utils/translateServer.js';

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

const service = createTranslationService({ cacheDir: null });

/** Vercel serverless fonksiyonu: GET /api/translations/:lang */
export default function handler(req: ApiRequest, res: ApiResponse): void {
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }
  const raw = req.query?.lang;
  const lang = Array.isArray(raw) ? raw[0] : raw ?? '';
  const result = service.handleTranslations(lang);
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(result.status).json(result.body);
}
