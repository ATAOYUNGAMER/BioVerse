#!/usr/bin/env node
/**
 * Ücretsiz planda API'de kullanılabilen hazır (premade) ElevenLabs seslerini
 * kısa bir Türkçe cümleyle dener; sessizlik oranını ölçer. Sadece ElevenLabs.
 * Çıktı: video-pipeline/.cache/free-voice-probe/
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');
const CACHE_DIR = path.join(PIPELINE_ROOT, '.cache', 'free-voice-probe');
const FFMPEG = path.join(PIPELINE_ROOT, 'node_modules', '@ffmpeg-installer', 'win32-x64', 'ffmpeg.exe');

const env = Object.fromEntries(
  fs
    .readFileSync(path.join(PROJECT_ROOT, '.env'), 'utf8')
    .split(/\r?\n/)
    .filter((l) => /^[A-Za-z_][A-Za-z0-9_]*\s*=/.test(l))
    .map((l) => {
      const i = l.indexOf('=');
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^['"]|['"]$/g, '')];
    }),
);
const API_KEY = env.ELEVENLABS_API_KEY;

const TEXT =
  'Merhaba arkadaşlar! Bugün hücreyi ve biyolojinin dönüm noktalarını birlikte keşfedeceğiz. Hazırsanız başlayalım.';

const CANDIDATES = [
  { id: 'JBFqnCBsd6RMkjVDRZzb', name: 'George', gender: 'erkek' },
  { id: 'nPczCjzI2devNBz1zQrb', name: 'Brian', gender: 'erkek' },
  { id: 'iP95p4xoKVk53GoZ742B', name: 'Chris', gender: 'erkek' },
  { id: 'cjVigY5qzO86Huf0OWal', name: 'Eric', gender: 'erkek' },
  { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda', gender: 'kadin' },
  { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', gender: 'kadin' },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah', gender: 'kadin' },
  { id: 'hpp4J3VqNfWAUOO0d1Us', name: 'Bella', gender: 'kadin' },
  { id: 'Xb7hH8MSUJpSbSDYk0k2', name: 'Alice', gender: 'kadin' },
  { id: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', gender: 'kadin' },
  { id: 'pFZP5JQG7iQjIQuC4Bku', name: 'Lily', gender: 'kadin' },
];

function silenceStats(file) {
  const res = spawnSync(FFMPEG, ['-v', 'error', '-i', file, '-f', 's16le', '-ac', '1', '-ar', '16000', 'pipe:1'], {
    maxBuffer: 1024 * 1024 * 64,
  });
  if (res.status !== 0) throw new Error(String(res.stderr));
  const pcm = res.stdout;
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.length / 2));
  const sr = 16000;
  const win = Math.floor(sr * 0.05);
  let silent = 0;
  let total = 0;
  let run = 0;
  let longest = 0;
  let energy = 0;
  let voiced = 0;
  for (let i = 0; i + win <= samples.length; i += win) {
    let sum = 0;
    for (let j = 0; j < win; j++) sum += samples[i + j] * samples[i + j];
    const rms = Math.sqrt(sum / win);
    total++;
    if (rms < 280) {
      silent++;
      run++;
      if (run > longest) longest = run;
    } else {
      run = 0;
      energy += rms;
      voiced++;
    }
  }
  const dur = samples.length / sr;
  return {
    seconds: +dur.toFixed(2),
    charsPerSec: +(TEXT.length / dur).toFixed(2),
    silenceRatio: +(silent / Math.max(1, total)).toFixed(3),
    longestPauseSec: +(longest * 0.05).toFixed(2),
    avgRms: Math.round(energy / Math.max(1, voiced)),
  };
}

fs.mkdirSync(CACHE_DIR, { recursive: true });
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const modelArgIdx = process.argv.indexOf('--model');
const model = modelArgIdx >= 0 ? process.argv[modelArgIdx + 1] : 'eleven_multilingual_v2';

for (const c of CANDIDATES) {
  if (only.length && !only.includes(c.name)) continue;
  const file = path.join(CACHE_DIR, `${c.name}_${model}.mp3`);
  if (fs.existsSync(file) && fs.statSync(file).size > 1000) {
    console.log(c.name, '(önbellek)', JSON.stringify(silenceStats(file)));
    continue;
  }
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${c.id}?output_format=mp3_44100_128`,
    {
      method: 'POST',
      headers: { 'xi-api-key': API_KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify({
        text: TEXT,
        model_id: model,
        voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.0, use_speaker_boost: true },
      }),
    },
  );
  if (!res.ok) {
    console.log(c.name, 'HTTP', res.status, (await res.text()).slice(0, 200));
    if (res.status === 401 || res.status === 402 || res.status === 429) break;
    continue;
  }
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  console.log(c.name, c.gender, JSON.stringify(silenceStats(file)));
}
