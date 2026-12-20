#!/usr/bin/env node
/**
 * 9. sınıf konu videoları için güncel ses kayıtlarını (lessonAudioManifest.json)
 * poster görseliyle MP4'e mux'lar.
 *
 *   node scripts/build-grade9-audio-videos.mjs --lesson lesson-inorganic
 *   node scripts/build-grade9-audio-videos.mjs --lesson lesson-inorganic --force
 *
 * Çıktılar:
 *   public/videos/grade9/<lesson>-erkek.mp4
 *   public/videos/grade9/<lesson>-kadin.mp4
 *   public/videos/grade9/<lesson>.mp4        (varsayılan: erkek ses)
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');

const MANIFEST_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'lessonAudioManifest.json');
const AUDIO_DIR = path.join(PROJECT_ROOT, 'public', 'audio');
const VIDEO_DIR = path.join(PROJECT_ROOT, 'public', 'videos', 'grade9');
const POSTER_DIR = path.join(VIDEO_DIR, 'posters');
const FFMPEG = path.join(PIPELINE_ROOT, 'node_modules', '@ffmpeg-installer', 'win32-x64', 'ffmpeg.exe');

const args = process.argv.slice(2);
const force = args.includes('--force');
const lessonIdx = args.indexOf('--lesson');
const lessonFilter = lessonIdx >= 0 ? args[lessonIdx + 1] : null;

function runFfmpeg(argv, label) {
  const result = spawnSync(FFMPEG, argv);
  if (result.status !== 0) {
    throw new Error(`${label} başarısız: ${result.stderr?.toString().slice(0, 500)}`);
  }
}

function muxVideo({ poster, audio, output, duration }) {
  runFfmpeg(
    [
      '-y',
      '-loop',
      '1',
      '-framerate',
      '25',
      '-i',
      poster,
      '-i',
      audio,
      '-map',
      '0:v:0',
      '-map',
      '1:a:0',
      '-vf',
      'scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(ih-ih)/2,format=yuv420p',
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-tune',
      'stillimage',
      '-crf',
      '24',
      '-r',
      '25',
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
      output,
    ],
    `${path.basename(output)} mux`,
  );
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
const lessonIds = Object.keys(manifest.lessons ?? {}).filter(
  (id) => !lessonFilter || id === lessonFilter,
);

if (!lessonIds.length) {
  throw new Error(`Ders bulunamadı: ${lessonFilter ?? '(tümü)'}`);
}
if (!fs.existsSync(FFMPEG)) {
  throw new Error('ffmpeg bulunamadı. video-pipeline bağımlılıklarını kontrol edin.');
}

fs.mkdirSync(VIDEO_DIR, { recursive: true });

for (const lessonId of lessonIds) {
  const entry = manifest.lessons[lessonId];
  const poster = path.join(POSTER_DIR, `${lessonId}.png`);
  if (!fs.existsSync(poster)) {
    console.warn(`! Poster yok, atlanıyor: ${lessonId}`);
    continue;
  }

  for (const voiceKey of ['erkek', 'kadin']) {
    const track = entry?.[voiceKey];
    if (!track?.src) continue;
    const audio = path.join(AUDIO_DIR, path.basename(track.src));
    if (!fs.existsSync(audio)) {
      console.warn(`! Ses dosyası yok, atlanıyor: ${track.src}`);
      continue;
    }
    const outputs = [path.join(VIDEO_DIR, `${lessonId}-${voiceKey}.mp4`)];
    if (voiceKey === 'erkek') outputs.push(path.join(VIDEO_DIR, `${lessonId}.mp4`));

    for (const output of outputs) {
      if (fs.existsSync(output) && !force) {
        console.log(`↺ atlandı (var): ${path.basename(output)}`);
        continue;
      }
      muxVideo({ poster, audio, output, duration: track.duration });
      const sizeMb = (fs.statSync(output).size / 1024 / 1024).toFixed(2);
      console.log(`✓ ${path.basename(output)} — ${track.duration.toFixed(2)} sn · ${sizeMb} MB`);
    }
  }
}
