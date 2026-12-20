#!/usr/bin/env node
/**
 * 9. sınıf konu videoları için ANİMASYONLU MP4 üretir.
 * Her kare, dersin senaryosu ve ses zaman çizelgesiyle senkron çizilir;
 * mevcut ElevenLabs seslendirmesi (public/audio/*.mp3) ile birleştirilir.
 *
 *   node scripts/build-grade9-animated-videos.mjs --lesson lesson-cells
 *   node scripts/build-grade9-animated-videos.mjs --lesson lesson-cells,lesson-enzymes --voice erkek --force
 *   node scripts/build-grade9-animated-videos.mjs --force
 *
 * Çıktılar:
 *   public/videos/grade9/<lesson>-erkek.mp4
 *   public/videos/grade9/<lesson>-kadin.mp4
 *   public/videos/grade9/<lesson>.mp4        (varsayılan: erkek ses)
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { renderFrameSvg } from '../src/animated-scene.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');

const SCRIPTS_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'lessonVideoScripts.json');
const MANIFEST_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'lessonAudioManifest.json');
const AUDIO_DIR = path.join(PROJECT_ROOT, 'public', 'audio');
const VIDEO_DIR = path.join(PROJECT_ROOT, 'public', 'videos', 'grade9');
const FFMPEG = path.join(PIPELINE_ROOT, 'node_modules', '@ffmpeg-installer', 'win32-x64', 'ffmpeg.exe');

const FPS = 25;
const WIDTH = 1280;
const HEIGHT = 720;

const args = process.argv.slice(2);
const force = args.includes('--force');
const lessonIdx = args.indexOf('--lesson');
const lessonFilter = lessonIdx >= 0 ? args[lessonIdx + 1].split(',').map((v) => v.trim()).filter(Boolean) : null;
const voiceIdx = args.indexOf('--voice');
const voiceFilter = voiceIdx >= 0 ? args[voiceIdx + 1] : null;

const scriptsFile = JSON.parse(fs.readFileSync(SCRIPTS_FILE, 'utf8'));
const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
const scriptMap = new Map(scriptsFile.lessons.map((lesson) => [lesson.lessonId, lesson]));

const lessonIds = Object.keys(manifest.lessons ?? {}).filter(
  (id) => (!lessonFilter || lessonFilter.includes(id)) && scriptMap.has(id),
);
if (!lessonIds.length) {
  throw new Error(`Ders bulunamadı: ${lessonFilter ? lessonFilter.join(', ') : '(tümü)'}`);
}
if (!fs.existsSync(FFMPEG)) {
  throw new Error('ffmpeg bulunamadı. video-pipeline bağımlılıklarını kontrol edin.');
}

fs.mkdirSync(VIDEO_DIR, { recursive: true });

async function renderVideo({ lesson, voiceKey, track }) {
  const output = path.join(VIDEO_DIR, `${lesson.lessonId}-${voiceKey}.mp4`);
  if (fs.existsSync(output) && !force) {
    console.log(`↺ atlandı (var): ${path.basename(output)}`);
    return false;
  }
  const audio = path.join(AUDIO_DIR, path.basename(track.src));
  if (!fs.existsSync(audio)) {
    console.warn(`! Ses dosyası yok, atlanıyor: ${track.src}`);
    return false;
  }

  const duration = track.duration;
  const totalFrames = Math.round(duration * FPS);
  const cues = track.scenes;
  const tmpOutput = `${output}.tmp.mp4`;
  const startedAt = Date.now();

  const ffmpeg = spawn(
    FFMPEG,
    [
      '-y',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgb24',
      '-s',
      `${WIDTH}x${HEIGHT}`,
      '-r',
      String(FPS),
      '-i',
      '-',
      '-i',
      audio,
      '-map',
      '0:v:0',
      '-map',
      '1:a:0',
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '22',
      '-pix_fmt',
      'yuv420p',
      '-r',
      String(FPS),
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-ar',
      '44100',
      '-ac',
      '1',
      '-t',
      duration.toFixed(3),
      '-movflags',
      '+faststart',
      tmpOutput,
    ],
    { stdio: ['pipe', 'ignore', 'pipe'] },
  );

  let stderr = '';
  ffmpeg.stderr.on('data', (chunk) => {
    stderr += chunk.toString();
    if (stderr.length > 12000) stderr = stderr.slice(-6000);
  });
  const finished = new Promise((resolve, reject) => {
    ffmpeg.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg çıkış kodu ${code}: ${stderr.slice(-1500)}`));
    });
    ffmpeg.on('error', reject);
  });

  for (let i = 0; i < totalFrames; i += 1) {
    const t = i / FPS;
    let idx = 0;
    for (let k = 0; k < cues.length; k += 1) {
      if (t + 0.04 >= cues[k].start) idx = k;
    }
    idx = Math.min(idx, cues.length - 1);
    const cue = cues[idx];
    const localT = Math.max(0, t - cue.start);
    const progress = Math.min(1, Math.max(0, localT / Math.max(0.5, cue.duration)));
    const scene = lesson.scenes[idx] ?? lesson.scenes[0];
    const svg = renderFrameSvg({
      lesson,
      scene,
      sceneIndex: idx,
      sceneCount: cues.length,
      progress,
      t,
      localT,
      sceneDuration: cue.duration,
    });
    const raw = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer();
    if (raw.length !== WIDTH * HEIGHT * 3) {
      throw new Error(`Beklenmeyen kare boyutu: ${raw.length}`);
    }
    if (!ffmpeg.stdin.write(raw)) await once(ffmpeg.stdin, 'drain');
  }
  ffmpeg.stdin.end();
  await finished;
  fs.renameSync(tmpOutput, output);

  if (voiceKey === 'erkek') {
    fs.copyFileSync(output, path.join(VIDEO_DIR, `${lesson.lessonId}.mp4`));
  }

  const sizeMb = (fs.statSync(output).size / 1024 / 1024).toFixed(2);
  const secs = ((Date.now() - startedAt) / 1000).toFixed(0);
  console.log(`✓ ${path.basename(output)} — ${duration.toFixed(1)} sn · ${sizeMb} MB · ${secs} sn'de üretildi`);
  return true;
}

let produced = 0;
for (const lessonId of lessonIds) {
  const lesson = scriptMap.get(lessonId);
  const entry = manifest.lessons[lessonId];
  for (const voiceKey of ['erkek', 'kadin']) {
    if (voiceFilter && voiceFilter !== voiceKey) continue;
    const track = entry?.[voiceKey];
    if (!track?.src) continue;
    const ok = await renderVideo({ lesson, voiceKey, track });
    if (ok) produced += 1;
  }
}

console.log(`\n✅ Bu çalıştırmada üretilen animasyonlu video: ${produced}`);
