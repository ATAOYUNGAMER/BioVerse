import { createTranslationService } from '../src/utils/translateServer.js';

interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export const config = { maxDuration: 30 };

const service = createTranslationService({ cacheDir: null });

/** Vercel serverless fonksiyonu: GET /api/translations-stats */
export default function handler(req: ApiRequest, res: ApiResponse): void {
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }
  const result = service.handleStats();
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  res.status(result.status).json(result.body);
}
