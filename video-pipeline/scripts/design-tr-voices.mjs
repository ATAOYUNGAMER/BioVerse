#!/usr/bin/env node
/**
 * ElevenLabs Voice Design API ile ücretsiz planda kendi Türkçe seslerimizi
 * (erkek + kadın) tasarlar. Sadece ElevenLabs kullanılır.
 *
 *   node scripts/design-tr-voices.mjs            # tasarım + ölçüm (kayıt yok)
 *   node scripts/design-tr-voices.mjs --save     # seçilenleri My Voices'a kaydet
 *
 * Çıktılar: video-pipeline/.cache/voice-design/{erkek,kadin}.json + p*.mp3
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');
const CACHE_DIR = path.join(PIPELINE_ROOT, '.cache', 'voice-design');
const FFMPEG = path.join(PIPELINE_ROOT, 'node_modules', '@ffmpeg-installer', 'win32-x64', 'ffmpeg.exe');

function loadEnv(file) {
  if (!fs.existsSync(file)) return {};
  const env = {};
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
  return env;
}

const env = loadEnv(path.join(PROJECT_ROOT, '.env'));
const API_KEY = env.ELEVENLABS_API_KEY;
if (!API_KEY) throw new Error('ELEVENLABS_API_KEY yok');

const SAVE = process.argv.includes('--save');

const PREVIEW_TEXT =
  'Merhaba arkadaşlar! Bugün biyolojinin en heyecan verici konularından birine birlikte bakacağız. ' +
  'Bir damla suyun içinde bile binlerce canlı olabileceğini biliyor muydunuz? ' +
  'Mikroskobun icadıyla birlikte bilim insanları, görünmeyen dünyanın kapısını araladı. ' +
  'Hücrenin keşfi, biyolojinin seyrini tamamen değiştirdi. Hazırsanız başlayalım!';

// Yaklaşık 400 karakter: tek tasarım çağrısı ~400 kredi.
const TARGETS = {
  erkek: {
    voiceName: 'Biyoloji Anlatıcı - Erkek',
    description:
      'A native Turkish male biology teacher in his late twenties, speaking standard Istanbul Turkish. ' +
      'Warm, friendly, lively and natural voice with a subtle smile, like a popular science YouTuber. ' +
      'Clear articulation, conversational energy, smooth continuous flow with very few pauses. ' +
      'Real human voice, not robotic, not a formal news anchor, not theatrical. Clean studio recording.',
  },
  kadin: {
    voiceName: 'Biyoloji Anlatıcı - Kadın',
    description:
      'A native Turkish female biology teacher in her late twenties, speaking standard Istanbul Turkish. ' +
      'Warm, bright, friendly and natural voice with a subtle smile, like a popular science YouTuber. ' +
      'Clear articulation, conversational energy, smooth continuous flow with very few pauses. ' +
      'Real human voice, not robotic, not a formal news anchor, not theatrical. Clean studio recording.',
  },
};

function pcmFromMp3(file) {
  const res = spawnSync(FFMPEG, ['-v', 'error', '-i', file, '-f', 's16le', '-ac', '1', '-ar', '16000', 'pipe:1'], {
    maxBuffer: 1024 * 1024 * 64,
  });
  if (res.status !== 0) throw new Error(String(res.stderr));
  return res.stdout;
}

function silenceStats(pcm) {
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.length / 2));
  const sr = 16000;
  const win = Math.floor(sr * 0.05);
  let silentWindows = 0;
  let totalWindows = 0;
  let longest = 0;
  let run = 0;
  let voicedEnergy = 0;
  let voicedCount = 0;
  for (let i = 0; i + win <= samples.length; i += win) {
    let sum = 0;
    for (let j = 0; j < win; j++) sum += samples[i + j] * samples[i + j];
    const rms = Math.sqrt(sum / win);
    totalWindows++;
    if (rms < 280) {
      silentWindows++;
      run++;
      if (run > longest) longest = run;
    } else {
      run = 0;
      voicedEnergy += rms;
      voicedCount++;
    }
  }
  const dur = samples.length / sr;
  return {
    seconds: +dur.toFixed(2),
    charsPerSec: +(PREVIEW_TEXT.length / dur).toFixed(2),
    silenceRatio: +(silentWindows / Math.max(1, totalWindows)).toFixed(3),
    longestPauseSec: +(longest * 0.05).toFixed(2),
    avgVoicedRms: Math.round(voicedEnergy / Math.max(1, voicedCount)),
  };
}

async function design(gender) {
  const cfg = TARGETS[gender];
  const res = await fetch('https://api.elevenlabs.io/v1/text-to-voice/design', {
    method: 'POST',
    headers: { 'xi-api-key': API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      voice_description: cfg.description,
      text: PREVIEW_TEXT,
      model_id: 'eleven_multilingual_ttv_v2',
    }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`design ${gender} HTTP ${res.status}: ${body}`);
  const json = JSON.parse(body);
  const previews = json.previews || [];
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const out = [];
  for (let i = 0; i < previews.length; i++) {
    const p = previews[i];
    const audio = p.audio_base_64 || p.audioBase64;
    const gid = p.generated_voice_id || p.generatedVoiceId;
    const file = path.join(CACHE_DIR, `${gender}_${i}.mp3`);
    fs.writeFileSync(file, Buffer.from(audio, 'base64'));
    const stats = silenceStats(pcmFromMp3(file));
    out.push({ index: i, generatedVoiceId: gid, file, stats });
    console.log(gender, i, gid, JSON.stringify(stats));
  }
  const report = path.join(CACHE_DIR, `${gender}.json`);
  fs.writeFileSync(report, JSON.stringify({ gender, description: cfg.description, previewText: PREVIEW_TEXT, previews: out }, null, 2));
  return out;
}

async function save(gender) {
  const reportFile = path.join(CACHE_DIR, `${gender}.json`);
  const report = JSON.parse(fs.readFileSync(reportFile, 'utf8'));
  if (report.savedVoiceId) return report.savedVoiceId;
  const chosen = report.chosen;
  const preview = report.previews.find((p) => p.index === chosen);
  const cfg = TARGETS[gender];
  const res = await fetch('https://api.elevenlabs.io/v1/text-to-voice', {
    method: 'POST',
    headers: { 'xi-api-key': API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      voice_name: cfg.voiceName,
      voice_description: cfg.description,
      generated_voice_id: preview.generatedVoiceId,
    }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`save ${gender} HTTP ${res.status}: ${body}`);
  const json = JSON.parse(body);
  report.savedVoiceId = json.voice_id;
  fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));
  console.log('saved', gender, json.voice_id);
  return json.voice_id;
}

if (!SAVE) {
  for (const gender of Object.keys(TARGETS)) await design(gender);
} else {
  for (const gender of Object.keys(TARGETS)) await save(gender);
}
