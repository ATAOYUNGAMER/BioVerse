/**
 * Web Speech API helpers.
 *
 * Browsers ship dozens of voices and leave `SpeechSynthesisUtterance.voice`
 * unset by default, which makes Turkish text come out with an English voice.
 * These helpers pick the best installed voice for a language and read long
 * narrations sentence by sentence so the pronunciation stays consistent.
 */

const TURKISH_VOICE_HINTS = ['turkish', 'türkçe', 'turkiye', 'türkiye', 'turkce', 'tolga', 'emel', 'yelda', 'filiz', 'selin'];

function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** Returns all voices, waiting once for the async `voiceschanged` event if needed. */
export async function getAvailableVoices(timeoutMs = 1200): Promise<SpeechSynthesisVoice[]> {
  if (!isSpeechSupported()) return [];
  const synth = window.speechSynthesis;
  const immediate = synth.getVoices();
  if (immediate.length > 0) return immediate;

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      synth.removeEventListener('voiceschanged', finish);
      resolve(synth.getVoices());
    };
    synth.addEventListener('voiceschanged', finish);
    window.setTimeout(finish, timeoutMs);
  });
}

/**
 * Ranks voices by how natural they sound. Neural / cloud voices
 * ("Natural", "Neural", Google) beat the legacy robotic local ones.
 */
function scoreVoice(voice: SpeechSynthesisVoice, lang: string): number {
  const normalized = lang.toLowerCase();
  const prefix = normalized.split('-')[0];
  const voiceLang = voice.lang.toLowerCase();
  const name = voice.name.toLowerCase();
  let score = 0;

  if (voiceLang === normalized) score += 60;
  else if (voiceLang.startsWith(prefix)) score += 40;
  else return -1;

  if (/natural|neural|online/.test(name)) score += 25;
  if (name.includes('google')) score += 20;
  if (TURKISH_VOICE_HINTS.some((hint) => name.includes(hint))) score += 12;
  if (/premium|enhanced|siri/.test(name)) score += 8;
  if (voice.localService) score -= 4;
  return score;
}

/** Picks the most natural installed voice for a BCP-47 language tag (e.g. tr-TR). */
export function pickVoiceForLanguage(voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | null {
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -1;
  for (const voice of voices) {
    const score = scoreVoice(voice, lang);
    if (score > bestScore) {
      best = voice;
      bestScore = score;
    }
  }
  return bestScore > 0 ? best : null;
}

/**
 * Rewrites scientific notation into words the Turkish TTS engine reads
 * naturally (e.g. "ATP" -> "A T P", "H₂O" -> "H 2 O", "µm" -> "mikrometre").
 */
export function prepareTextForSpeech(text: string): string {
  return text
    .replace(/%/g, 'yüzde ')
    .replace(/°C/g, ' santigrat derece')
    .replace(/µm|μm/g, ' mikrometre')
    .replace(/\bnm\b/g, 'nanometre')
    .replace(/→/g, ' sonra ')
    .replace(/CO₂|CO2/g, 'C O 2')
    .replace(/O₂|O2/g, 'O 2')
    .replace(/H₂O/g, 'H 2 O')
    .replace(/NaCl/g, 'sodyum klorür')
    .replace(/ATP/g, 'A T P')
    .replace(/ADP/g, 'A D P')
    .replace(/mRNA/g, 'm R N A')
    .replace(/tRNA/g, 't R N A')
    .replace(/rRNA/g, 'r R N A')
    .replace(/DNA/g, 'D N A')
    .replace(/RNA/g, 'R N A')
    .replace(/pH/g, 'p H')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hasVoiceForLanguage(voices: SpeechSynthesisVoice[], lang: string): boolean {
  const prefix = lang.toLowerCase().split('-')[0];
  return voices.some((v) => v.lang.toLowerCase().startsWith(prefix));
}

/** Splits narration into sentence-sized chunks that browsers can pronounce reliably. */
export function splitIntoSpeechChunks(text: string, maxLength = 220): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const sentences = cleaned.split(/(?<=[.!?…])\s+/);
  const chunks: string[] = [];
  for (const sentence of sentences) {
    if (sentence.length <= maxLength) {
      chunks.push(sentence);
      continue;
    }
    const parts = sentence.split(/[,;:]\s+/);
    let current = '';
    for (const part of parts) {
      if ((current + ' ' + part).trim().length > maxLength && current) {
        chunks.push(current.trim());
        current = part;
      } else {
        current = `${current} ${part}`.trim();
      }
    }
    if (current) chunks.push(current.trim());
  }
  return chunks;
}

export interface SpeakOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
  voice?: SpeechSynthesisVoice | null;
  onChunkStart?: (chunk: string, index: number) => void;
  onDone?: () => void;
  onError?: (message: string) => void;
}

export interface SpeechHandle {
  cancel: () => void;
}

/**
 * Speaks text chunk by chunk. Returns a handle whose `cancel` stops playback
 * and prevents queued chunks from firing after a scene change.
 */
export function speakText(text: string, options: SpeakOptions = {}): SpeechHandle {
  if (!isSpeechSupported()) {
    options.onError?.('Bu tarayıcı sesli anlatımı desteklemiyor.');
    return { cancel: () => undefined };
  }

  const synth = window.speechSynthesis;
  const lang = options.lang ?? 'tr-TR';
  const chunks = splitIntoSpeechChunks(prepareTextForSpeech(text));
  let cancelled = false;
  const utterances: SpeechSynthesisUtterance[] = [];

  const cancel = () => {
    cancelled = true;
    for (const utter of utterances) {
      utter.onend = null;
      utter.onerror = null;
    }
    synth.cancel();
  };

  if (chunks.length === 0) {
    options.onDone?.();
    return { cancel };
  }

  chunks.forEach((chunk, index) => {
    const utter = new SpeechSynthesisUtterance(chunk);
    utter.lang = lang;
    utter.rate = options.rate ?? 1;
    utter.pitch = options.pitch ?? 1;
    if (options.voice) utter.voice = options.voice;
    utter.onstart = () => {
      if (!cancelled) options.onChunkStart?.(chunk, index);
    };
    utter.onerror = (event) => {
      if (!cancelled && event.error !== 'interrupted' && event.error !== 'canceled') {
        options.onError?.(event.error);
      }
    };
    if (index === chunks.length - 1) {
      utter.onend = () => {
        if (!cancelled) options.onDone?.();
      };
    }
    utterances.push(utter);
    synth.speak(utter);
  });

  return { cancel };
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}
