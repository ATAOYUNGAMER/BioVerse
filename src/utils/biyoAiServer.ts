import { GoogleGenAI, ThinkingLevel } from '@google/genai';

/**
 * Son mesajın hesap içerip içermediğini söyler.
 * `biyoAi.ts` ile aynı kuralı kullanır; burada yerel tanımlıdır çünkü Vercel
 * fonksiyonu ESM olarak çalışır ve uzantısız göreli içe aktarma dosyayı bulamaz.
 */
function looksLikeMathQuestion(text: string): boolean {
  const t = (text || '').trim();
  if (t.length === 0) return false;
  const hasNumber = /\d/.test(t);
  const hasOperator = /[+\-*/x×÷=^%]|\d\s*(kök|kok|kaç|kac|yüzde|yuzde|oran|çarpm|carpm|böl|bol|topla|çıkar|cikar|denklem|hesapla)/i.test(
    t,
  );
  const hasMathWord = /\b(hesapla|çöz|cöz|denklem|türev|integral|yüzde|yuzde|oran|kök|kok|toplam|çarpım|carpi|bölme|bolme|kaç|kac|kaçtır|kactir|sonuç|sonuc|kalan)\b/i.test(
    t,
  );
  return (hasNumber && hasOperator) || hasMathWord;
}

export interface BiyoAiServerResult {
  status: number;
  body: unknown;
}

type SystemInstructionBuilder = (lang: string) => string;
type ChatHistory = Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>;

interface KeyOutcome {
  reply?: string;
  error?: 'quota' | 'upstream' | 'empty';
}

interface KeylessProvider {
  name: string;
  url: string;
  model: string;
  timeoutMs: number;
}

/**
 * Anahtar gerektirmeyen, OpenAI uyumlu ücretsiz sohbet uçları.
 * Gemini anahtarları çalışmadığında (kota, geçersiz anahtar, kesinti) sırayla denenir.
 * Her birinin kendi hız sınırı vardır; bu yüzden birden fazla uç ve model kullanılır.
 */
const KEYLESS_PROVIDERS: KeylessProvider[] = [
  {
    name: 'ovh-gpt-oss-120b',
    url: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
    model: 'gpt-oss-120b',
    timeoutMs: 15000,
  },
  {
    name: 'kilo-auto-free',
    url: 'https://ai-gateway.kilo.ai/api/v1/chat/completions',
    model: 'kilo-auto/free',
    timeoutMs: 15000,
  },
  {
    name: 'apiaifree',
    url: 'https://api.apiaifree.com/v1/chat/completions',
    model: 'free-ai',
    timeoutMs: 12000,
  },
  {
    name: 'ovh-gpt-oss-20b',
    url: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
    model: 'gpt-oss-20b',
    timeoutMs: 10000,
  },
  {
    name: 'ovh-qwen3.8-27b',
    url: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
    model: 'Qwen3.8-27B',
    timeoutMs: 10000,
  },
];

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

/** Tek bir Gemini anahtarıyla istek atar; geçici hatalarda 3 kez dener. */
async function generateWithKey(
  apiKey: string,
  history: ChatHistory,
  systemInstruction: string,
  careful = false,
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
            // Hesap sorularında modelin düşünmesine izin ver: yanlış aritmetiği azaltır.
            thinkingConfig: { thinkingLevel: careful ? ThinkingLevel.MEDIUM : ThinkingLevel.MINIMAL },
            temperature: careful ? 0.15 : 0.7,
            maxOutputTokens: careful ? 2000 : 1600,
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

/** Tek bir anahtarsız uca OpenAI uyumlu sohbet isteği atar. */
async function requestKeylessProvider(
  provider: KeylessProvider,
  history: ChatHistory,
  systemInstruction: string,
  timeoutMs: number,
  careful = false,
): Promise<string> {
  const messages = [
    { role: 'system', content: systemInstruction },
    ...history.map((item) => ({
      role: item.role === 'model' ? 'assistant' : 'user',
      content: item.parts.map((part) => part.text).join('\n'),
    })),
  ];
  const res = await fetch(provider.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: provider.model,
      messages,
      max_tokens: careful ? 1800 : 1400,
      temperature: careful ? 0.15 : 0.4,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: unknown } }>;
  };
  const rawContent = data.choices?.[0]?.message?.content;
  if (typeof rawContent !== 'string') return '';
  return rawContent
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim();
}

/** Anahtarsız uçları sırayla dener; ilk başarılı yanıtı döndürür. */
async function generateWithKeyless(
  history: ChatHistory,
  systemInstruction: string,
  deadline: number,
  careful = false,
): Promise<string | null> {
  for (const provider of KEYLESS_PROVIDERS) {
    const remaining = deadline - Date.now();
    if (remaining < 3000) break;
    try {
      const reply = await requestKeylessProvider(
        provider,
        history,
        systemInstruction,
        Math.min(provider.timeoutMs, remaining),
        careful,
      );
      if (reply) {
        console.info(`[biyo-ai] answered by keyless fallback: ${provider.name}`);
        return reply;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`[biyo-ai] fallback ${provider.name} failed:`, message.slice(0, 120));
    }
  }
  return null;
}

/**
 * Biyo AI isteğini işler. Express sunucusu (`server.ts`) ve Vercel API fonksiyonu (`api/biyo-ai.ts`)
 * aynı mantığı kullanır. Sıra: Gemini anahtarları (varsa) → anahtarsız ücretsiz uçlar.
 * Böylece anahtar olmasa veya kota dolsa bile Biyo AI yanıt vermeye devam eder.
 */
export async function handleBiyoAiRequest(
  rawBody: unknown,
  systemInstructionForLang: SystemInstructionBuilder,
): Promise<BiyoAiServerResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as { messages?: unknown; lang?: unknown };
  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const langCode = String(body.lang || 'tr').toLowerCase().startsWith('en') ? 'en' : 'tr';

  const history: ChatHistory = [];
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

  const systemInstruction = systemInstructionForLang(langCode);
  // Son kullanıcı mesajı hesap içeriyorsa daha dikkatli ve yavaş mod kullanılır.
  const lastUserText = [...history].reverse().find((item) => item.role === 'user')?.parts[0]?.text ?? '';
  const careful = looksLikeMathQuestion(lastUserText);
  const overallDeadline = Date.now() + 50_000;
  const keys = getGeminiApiKeys();
  let sawQuota = false;
  let sawEmpty = false;
  for (const apiKey of keys) {
    const outcome = await generateWithKey(apiKey, history, systemInstruction, careful);
    if (outcome.reply) {
      return { status: 200, body: { reply: outcome.reply } };
    }
    if (outcome.error === 'quota') sawQuota = true;
    if (outcome.error === 'empty') sawEmpty = true;
  }

  const fallbackReply = await generateWithKeyless(history, systemInstruction, overallDeadline, careful);
  if (fallbackReply) {
    return { status: 200, body: { reply: fallbackReply } };
  }

  if (keys.length === 0) return { status: 503, body: { error: 'not-configured' } };
  if (sawQuota) return { status: 503, body: { error: 'quota' } };
  if (sawEmpty) return { status: 502, body: { error: 'empty-reply' } };
  return { status: 502, body: { error: 'upstream' } };
}
