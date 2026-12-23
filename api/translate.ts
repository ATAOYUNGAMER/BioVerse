import { createTranslationService } from '../src/utils/translateServer.js';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export const config = { maxDuration: 60 };

// Vercel'de kalıcı disk yok; önbellek fonksiyon örneğinin belleğinde tutulur.
const service = createTranslationService({ cacheDir: null });

/** Vercel serverless fonksiyonu: POST /api/translate */
export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if ((req.method ?? 'POST').toUpperCase() !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }
  let body: unknown = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body) as unknown;
    } catch {
      body = null;
    }
  }
  const result = await service.handleTranslate(body);
  res.status(result.status).json(result.body);
}
