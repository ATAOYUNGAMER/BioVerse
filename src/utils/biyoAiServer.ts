import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface BiyoAiServerResult {
  status: number;
  body: unknown;
}

type SystemInstructionBuilder = (lang: string) => string;

interface KeyOutcome {
  reply?: string;
  error?: 'quota' | 'upstream' | 'empty';
}

/**
 * Virgül veya satır sonu ile ayrılmış anahtarları listeden çıkarır.
 * `GEMINI_API_KEY` ve isteğe bağlı `GEMINI_API_KEY_BACKUP` değişkenlerini okur.
 */
function getGeminiApiKeys(): string[] {
  const raw = [process.env.GEMINI_API_KEY, process.env.GEMINI_API_KEY_BACKUP].filter(
    (v): v is string => typeof v === 'string' && v.length > 0,
  );
  const keys = raw
    .flatMap((entry) => entry.split(/[,\n]/))
    .map((key) => key.trim())
    .filter((key) => key.length > 0);
  return Array.from(new Set(keys));
}

function isQuotaOrAuthError(message: string): boolean {
  return (
    message.includes('402') ||
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('prepayment') ||
    message.includes('429') ||
    message.includes('API_KEY_INVALID') ||
    message.includes('API key not valid') ||
    message.includes('PERMISSION_DENIED')
  );
}

/** Tek bir anahtarla istek atar; geçici hatalarda 3 kez dener. */
async function generateWithKey(
  apiKey: string,
  history: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  systemInstruction: string,
): Promise<KeyOutcome> {
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  try {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.5-flash-lite',
          contents: history,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            maxOutputTokens: 1600,
          },
        });
        const reply = (response.text ?? '').trim();
        if (reply) return { reply };
      } catch (err) {
        const errMessage = err instanceof Error ? err.message : String(err);
        const transient =
          errMessage.includes('503') ||
          errMessage.includes('UNAVAILABLE') ||
          errMessage.includes('high demand') ||
          errMessage.includes('overloaded');
        if (!transient || attempt === 3 || isQuotaOrAuthError(errMessage)) throw err;
        await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
      }
    }
    return { error: 'empty' };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (isQuotaOrAuthError(message)) {
      return { error: 'quota' };
    }
    console.error('[biyo-ai] upstream error:', message.slice(0, 300));
    return { error: 'upstream' };
  }
}

/**
 * Biyo AI isteğini işler. Express sunucusu (`server.ts`) ve Vercel API fonksiyonu (`api/biyo-ai.ts`)
 * aynı mantığı kullanır. Anahtarlar sırayla denenir; biri kota/anahtar hatası verirse
 * otomatik olarak yedek anahtara geçilir.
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

  const keys = getGeminiApiKeys();
  if (keys.length === 0) {
    return { status: 503, body: { error: 'not-configured' } };
  }

  const systemInstruction = systemInstructionForLang(langCode);
  let sawQuota = false;
  let sawEmpty = false;
  for (const apiKey of keys) {
    const outcome = await generateWithKey(apiKey, history, systemInstruction);
    if (outcome.reply) {
      return { status: 200, body: { reply: outcome.reply } };
    }
    if (outcome.error === 'quota') sawQuota = true;
    if (outcome.error === 'empty') sawEmpty = true;
  }

  if (sawQuota) return { status: 503, body: { error: 'quota' } };
  if (sawEmpty) return { status: 502, body: { error: 'empty-reply' } };
  return { status: 502, body: { error: 'upstream' } };
}
