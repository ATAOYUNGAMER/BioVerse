import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

/** Locates ffmpeg/ffprobe: env var first, then the npm-installed binaries, then PATH. */
export function resolveFfmpeg() {
  const ffmpeg =
    process.env.FFMPEG_PATH ||
    (() => {
      try { return require('@ffmpeg-installer/ffmpeg').path; } catch { return 'ffmpeg'; }
    })();
  const ffprobe =
    process.env.FFPROBE_PATH ||
    (() => {
      try { return require('@ffprobe-installer/ffprobe').path; } catch { return 'ffprobe'; }
    })();
  return { ffmpeg, ffprobe };
}

/**
 * Runs a process and rejects with its stderr on failure.
 * @param {string} command
 * @param {string[]} args
 */
export function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk.toString(); });
    child.stderr.on('data', (chunk) => { stderr += chunk.toString(); });
    child.on('error', (err) => reject(new Error(`${path.basename(command)} çalıştırılamadı: ${err.message}`)));
    child.on('close', (code) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(`${path.basename(command)} çıkış kodu ${code}.\n${stderr.slice(-4000)}`));
    });
  });
}

/**
 * Returns media duration in seconds using ffprobe.
 * @param {string} file
 * @param {string} ffprobe
 */
export async function probeDuration(file, ffprobe) {
  const out = await run(ffprobe, [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    file,
  ]);
  const duration = Number.parseFloat(out.trim());
  if (!Number.isFinite(duration) || duration <= 0) {
    throw new Error(`Ses süresi okunamadı: ${file}. Video birleştirmeye geçilmiyor.`);
  }
  return duration;
}

/**
 * Renders one scene segment: still slide + padded narration, exactly `duration` long.
 * @param {{ slide: string, audio: string, outFile: string, duration: number, ffmpeg: string, height?: number }} options
 */
export async function renderSegment({ slide, audio, outFile, duration, ffmpeg, height = 1080 }) {
  const fadeOutStart = Math.max(0, duration - 0.35).toFixed(2);
  // `apad` pads with silence indefinitely; `-t duration` trims it exactly,
  // so the audio never ends before its scene does.
  const filter = '[1:a]apad,aresample=44100[a]';
  const target = height === 720 ? '1280x720' : '1920x1080';
  // A slow Ken Burns push keeps the still frame from feeling like a static
  // slideshow without distracting from the narration.
  const motion = `zoompan=z='min(zoom+0.00035,1.075)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${target}:fps=30`;
  await run(ffmpeg, [
    '-y',
    '-loop', '1',
    '-framerate', '30',
    '-i', slide,
    '-i', audio,
    '-filter_complex', filter,
    '-map', '0:v',
    '-map', '[a]',
    '-t', duration.toFixed(2),
    '-c:v', 'libx264',
    '-preset', 'veryfast',
    '-crf', '20',
    '-pix_fmt', 'yuv420p',
    '-vf', `${motion},format=yuv420p,fade=t=in:st=0:d=0.25,fade=t=out:st=${fadeOutStart}:d=0.35`,
    '-c:a', 'aac',
    '-b:a', '192k',
    '-ar', '44100',
    '-ac', '2',
    '-movflags', '+faststart',
    outFile,
  ]);
}

/**
 * Concatenates pre-rendered segments without re-encoding.
 * @param {{ segments: string[], outFile: string, ffmpeg: string }} options
 */
export async function concatSegments({ segments, outFile, ffmpeg }) {
  const listFile = `${outFile}.concat.txt`;
  fs.writeFileSync(
    listFile,
    segments.map((segment) => `file '${segment.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`).join('\n'),
    'utf8',
  );
  await run(ffmpeg, [
    '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', listFile,
    '-c', 'copy',
    '-movflags', '+faststart',
    outFile,
  ]);
  fs.rmSync(listFile, { force: true });
}
