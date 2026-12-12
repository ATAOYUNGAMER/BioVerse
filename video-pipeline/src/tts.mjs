import fs from 'node:fs';
import path from 'node:path';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

/**
 * Turkish speech synthesis for the pipeline.
 * The language code is validated before any audio is produced; the build
 * step refuses to continue without a real audio file (see build.mjs).
 */

export const DEFAULT_TURKISH_VOICE = 'tr-TR-EmelNeural';
export const TURKISH_VOICES = [
  'tr-TR-EmelNeural',
  'tr-TR-AhmetNeural',
];

/**
 * @param {string} voice
 */
export function assertTurkishVoice(voice) {
  if (!/^tr-TR-/i.test(voice)) {
    throw new Error(`Türkçe olmayan ses reddedildi: "${voice}". Ses "tr-TR-..." ile başlamalı.`);
  }
}

/**
 * Speaks text with Microsoft Edge's neural Turkish voices (no API key).
 * @param {{ text: string, voice: string, outFile: string }} options
 */
async function synthesizeEdge({ text, voice, outFile }) {
  assertTurkishVoice(voice);
  const dir = path.dirname(outFile);
  fs.mkdirSync(dir, { recursive: true });

  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      fs.rmSync(outFile, { force: true });
      fs.rmSync(path.join(dir, 'audio.mp3'), { force: true });
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      // A slightly brisker pace keeps students engaged; the neural voice
      // already sounds natural, so only light prosody shaping is applied.
      const { audioFilePath } = await tts.toFile(dir, text, { rate: '+6%', pitch: '-2%' });
      if (path.resolve(audioFilePath) !== path.resolve(outFile)) {
        fs.renameSync(audioFilePath, outFile);
      }
      if (fs.existsSync(outFile) && fs.statSync(outFile).size > 1000) return;
      throw new Error('Ses dosyası boş üretildi.');
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
    }
  }
  throw new Error(`Edge TTS üç denemede başarısız: ${lastError instanceof Error ? lastError.message : String(lastError)}`);
}

/**
 * Optional ElevenLabs provider. Requires ELEVENLABS_API_KEY and a Turkish-capable voice id.
 * @param {{ text: string, voiceId: string, outFile: string }} options
 */
async function synthesizeElevenLabs({ text, voiceId, outFile }) {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    throw new Error('ElevenLabs için ELEVENLABS_API_KEY ortam değişkeni gerekli.');
  }
  if (!voiceId) {
    throw new Error('ElevenLabs için voiceId (Türkçe destekli ses) gerekli: topic.ttsVoice veya ELEVENLABS_VOICE_ID.');
  }
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: { stability: 0.45, similarity_boost: 0.75 },
    }),
  });
  if (!response.ok) {
    throw new Error(`ElevenLabs isteği başarısız: HTTP ${response.status} ${await response.text()}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 1000) throw new Error('ElevenLabs boş ses döndürdü.');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, buffer);
}

/**
 * Produces one MP3 per scene. Existing files are reused unless `force` is set.
 * @param {{
 *   scenes: Array<{ id: string, narration: string }>,
 *   outDir: string,
 *   provider: 'edge' | 'elevenlabs' | 'local',
 *   voice: string,
 *   force?: boolean,
 *   log?: (message: string) => void,
 * }} options
 * @returns {Promise<Record<string, string>>} scene id → audio file path
 */
export async function synthesizeScenes({ scenes, outDir, provider, voice, force = false, log = console.log }) {
  fs.mkdirSync(outDir, { recursive: true });
  /** @type {Record<string, string>} */
  const audioByScene = {};

  for (const scene of scenes) {
    const outFile = path.join(outDir, `${scene.id}.mp3`);
    if (fs.existsSync(outFile) && fs.statSync(outFile).size > 1000 && !force) {
      log(`  ↺ ses önbellekten: ${scene.id}.mp3`);
      audioByScene[scene.id] = outFile;
      continue;
    }

    if (provider === 'edge') {
      assertTurkishVoice(voice);
      await synthesizeEdge({ text: scene.narration, voice, outFile });
    } else if (provider === 'elevenlabs') {
      const voiceId = voice || process.env.ELEVENLABS_VOICE_ID || '';
      await synthesizeElevenLabs({ text: scene.narration, voiceId, outFile });
    } else {
      throw new Error(
        `local sağlayıcıda "${scene.id}.mp3" hazır olmalı: ${outFile} bulunamadı. Dosyayı koyup yeniden çalıştırın.`,
      );
    }

    if (!fs.existsSync(outFile) || fs.statSync(outFile).size < 1000) {
      throw new Error(`Ses üretilemedi: ${scene.id}. Video birleştirmeye geçilmiyor.`);
    }
    log(`  ✓ ses: ${scene.id}.mp3 (${Math.round(fs.statSync(outFile).size / 1024)} KB)`);
    audioByScene[scene.id] = outFile;
  }

  return audioByScene;
}
