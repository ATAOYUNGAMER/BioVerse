import { handleBiyoAiRequest } from '../src/utils/biyoAiServer.js';
import { buildBiyoAiSystemInstruction } from '../src/utils/biyoAi.js';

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

/** Vercel serverless fonksiyonu: POST /api/biyo-ai */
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
  const result = await handleBiyoAiRequest(body, buildBiyoAiSystemInstruction);
  res.status(result.status).json(result.body);
}
