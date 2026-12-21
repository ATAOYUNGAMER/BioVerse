import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface BiyoAiServerResult {
  status: number;
  body: unknown;
}

type SystemInstructionBuilder = (lang: string) => string;

/**
 * Biyo AI isteğini işler. Express sunucusu (`server.ts`) ve Vercel API fonksiyonu (`api/biyo-ai.ts`)
 * aynı mantığı kullanır. Sistem talimatı, `systemInstructionForLang` ile dile göre üretilir.
 */
export async function handleBiyoAiRequest(
  rawBody: unknown,
  systemInstructionForLang: SystemInstructionBuilder,
): Promise<BiyoAiServerResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as { messages?: unknown; lang?: unknown };
  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const langCode = String(body.lang || 'tr').toLowerCase().startsWith('en') ? 'en' : 'tr';

  const history: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  for (const item of rawMessages.slice(-8)) {
    if (!item || typeof item !== 'object') continue;
    const msg = item as { role?: unknown; content?: unknown };
    if (typeof msg.content !== 'string') continue;
    const text = msg.content.trim().slice(0, 2000);
    if (!text) continue;
    history.push({ role: msg.role === 'assistant' ? 'model' : 'user', parts: [{ text }] });
  }
  if (history.length === 0 || history[history.length - 1].role !== 'user') {
    return { status: 400, body: { error: 'A user message is required.' } };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { status: 503, body: { error: 'not-configured' } };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    let reply = '';
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.5-flash-lite',
          contents: history,
          config: {
            systemInstruction: systemInstructionForLang(langCode),
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            maxOutputTokens: 1600,
          },
        });
        reply = (response.text ?? '').trim();
        if (reply) break;
      } catch (err) {
        const errMessage = err instanceof Error ? err.message : String(err);
        const transient =
          errMessage.includes('503') ||
          errMessage.includes('UNAVAILABLE') ||
          errMessage.includes('high demand') ||
          errMessage.includes('overloaded');
        if (!transient || attempt === 3) throw err;
        await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
      }
    }
    if (!reply) {
      return { status: 502, body: { error: 'empty-reply' } };
    }
    return { status: 200, body: { reply } };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes('402') || message.includes('RESOURCE_EXHAUSTED') || message.includes('prepayment')) {
      return { status: 503, body: { error: 'quota' } };
    }
    console.error('[biyo-ai] upstream error:', message.slice(0, 300));
    return { status: 502, body: { error: 'upstream' } };
  }
}
