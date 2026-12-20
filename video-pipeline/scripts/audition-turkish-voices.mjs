#!/usr/bin/env node
/**
 * ElevenLabs Türkçe kütüphane seslerini KREDİ HARCAМADAN dinlemeye hazırlık:
 * /v1/shared-voices listesindeki ücretsiz önizleme (preview_url) MP3'lerini indirir,
 * ffmpeg ile çözer ve konuşma temposu / duraksama oranı ölçer.
 * Çıktı: video-pipeline/.cache/voice-audition/rapor.json + sıralı liste.
 *
 *   node scripts/audition-turkish-voices.mjs
 *   node scripts/audition-turkish-voices.mjs --min-free
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');
const CACHE = path.join(PIPELINE_ROOT, '.cache', 'voice-audition');
const FFMPEG = path.join(PIPELINE_ROOT, 'node_modules', '@ffmpeg-installer', 'win32-x64', 'ffmpeg.exe');

const SAMPLE_RATE = 16000;
const WINDOW_MS = 20;
const WINDOW = (SAMPLE_RATE * WINDOW_MS) / 1000;
/** Bu eşik altındaki 20 ms'lik pencereler sessizlik sayılır (~ -38 dBFS RMS). */
const SILENCE_RMS = 0.012;

const minFreeOnly = process.argv.includes('--min-free');

function loadVoices() {
  const files = {
    male: path.join(CACHE, 'shared_male.json'),
    female: path.join(CACHE, 'shared_female.json'),
  };
  const out = [];
  for (const [gender, file] of Object.entries(files)) {
    if (!fs.existsSync(file)) continue;
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const v of raw.voices ?? []) {
      out.push({
        gender,
        id: v.voice_id,
        name: v.name,
        category: v.category,
        description: v.description ?? '',
        previewUrl: v.preview_url,
        clonedBy: v.cloned_by_count ?? 0,
        usage1y: v.usage_character_count_1y ?? 0,
        freeUsersAllowed: v.free_users_allowed !== false,
        addBlockedReason: v.add_blocked_reason ?? null,
        rate: v.rate,
      });
    }
  }
  return out;
}

function rmsStats(pcm) {
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.byteLength / 2));
  const windows = [];
  for (let i = 0; i + WINDOW <= samples.length; i += WINDOW) {
    let sum = 0;
    for (let j = 0; j < WINDOW; j += 1) {
      const v = samples[i + j] / 32768;
      sum += v * v;
    }
    windows.push(Math.sqrt(sum / WINDOW));
  }
  return windows;
}

function summarize(windows) {
  let silent = 0;
  let longestSilenceMs = 0;
  let currentSilenceMs = 0;
  for (const rms of windows) {
    if (rms < SILENCE_RMS) {
      silent += 1;
      currentSilenceMs += WINDOW_MS;
      if (currentSilenceMs > longestSilenceMs) longestSilenceMs = currentSilenceMs;
    } else {
      currentSilenceMs = 0;
    }
  }
  const totalMs = windows.length * WINDOW_MS;
  return {
    totalMs,
    silentRatio: totalMs ? silent / windows.length : 0,
    longestSilenceMs,
  };
}

async function analyze(file) {
  const { stdout } = await execFileAsync(
    FFMPEG,
    ['-v', 'error', '-i', file, '-f', 's16le', '-ac', '1', '-ar', String(SAMPLE_RATE), '-'],
    { encoding: 'buffer', maxBuffer: 1024 * 1024 * 64 },
  );
  return summarize(rmsStats(stdout));
}

async function main() {
  fs.mkdirSync(path.join(CACHE, 'previews'), { recursive: true });
  const voices = loadVoices().filter(
    (v) => v.previewUrl && (!minFreeOnly || (v.freeUsersAllowed && !v.addBlockedReason)),
  );
  console.log(`${voices.length} ses önizlemesi indiriliyor…`);
  const results = [];
  let cursor = 0;
  const worker = async () => {
    while (cursor < voices.length) {
      const voice = voices[cursor];
      cursor += 1;
      const file = path.join(CACHE, 'previews', `${voice.id}.mp3`);
      try {
        if (!fs.existsSync(file) || fs.statSync(file).size < 1000) {
          const response = await fetch(voice.previewUrl);
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
        }
        const stats = await analyze(file);
        // Süreç: ölçümler + etiketler. "natural/doğal" vb. adlar küçük bonus alır.
        let score = 0;
        score += Math.min(25, Math.log10(voice.clonedBy + 1) * 8);
        if (/natural|doğal|warm|sıcak|clear|net|narrator|anlatıcı|educat|öğret/.test(
          `${voice.name} ${voice.description}`.toLowerCase(),
        )) {
          score += 18;
        }
        if (/story|masal|storyteller/.test(voice.name.toLowerCase())) score += 4;
        score -= Math.min(20, stats.silentRatio * 60);
        results.push({ ...voice, ...stats, score: Number(score.toFixed(1)) });
      } catch (error) {
        console.error(`  ✗ ${voice.name}: ${error.message}`);
      }
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));

  for (const gender of ['male', 'female']) {
    const list = results
      .filter((v) => v.gender === gender)
      .sort((a, b) => b.score - a.score);
    console.log(`\n=== ${gender === 'male' ? 'ERKEK' : 'KADIN'} adaylar (ilk 15) ===`);
    for (const v of list.slice(0, 15)) {
      console.log(
        [
          v.score.toFixed(1).padStart(5),
          v.id,
          v.name.slice(0, 42).padEnd(42),
          `sessizlik %${(v.silentRatio * 100).toFixed(0)}`,
          `enUzunSessizlik ${(v.longestSilenceMs / 1000).toFixed(1)}sn`,
          `toplam ${(v.totalMs / 1000).toFixed(1)}sn`,
          v.freeUsersAllowed ? 'ücretsizKullanım=evet' : 'ücretsizKullanım=HAYIR',
          v.addBlockedReason ? `engel=${v.addBlockedReason}` : '',
          `klon=${v.clonedBy}`,
        ].join(' | '),
      );
    }
  }
  fs.writeFileSync(path.join(CACHE, 'rapor.json'), `${JSON.stringify(results, null, 2)}\n`, 'utf8');
  console.log(`\nRapor: ${path.relative(PROJECT_ROOT, path.join(CACHE, 'rapor.json'))}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
