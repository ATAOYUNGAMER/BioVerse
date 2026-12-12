#!/usr/bin/env node
import { createRequire } from 'node:module';
import { resolveFfmpeg, run } from '../src/render.mjs';

const require = createRequire(import.meta.url);
const checks = [];

checks.push({ name: 'Node.js ≥ 20', ok: Number(process.versions.node.split('.')[0]) >= 20, detail: process.version });

try {
  require.resolve('sharp');
  checks.push({ name: 'sharp (SVG → PNG)', ok: true, detail: 'hazır' });
} catch {
  checks.push({ name: 'sharp (SVG → PNG)', ok: false, detail: 'npm install sharp' });
}

try {
  require.resolve('msedge-tts');
  checks.push({ name: 'msedge-tts (Türkçe neural ses)', ok: true, detail: require('msedge-tts/package.json').version });
} catch {
  checks.push({ name: 'msedge-tts (Türkçe neural ses)', ok: false, detail: 'npm install msedge-tts' });
}

const { ffmpeg, ffprobe } = resolveFfmpeg();
for (const [name, bin] of [['ffmpeg', ffmpeg], ['ffprobe', ffprobe]]) {
  try {
    await run(bin, ['-version']);
    checks.push({ name, ok: true, detail: bin });
  } catch {
    checks.push({
      name,
      ok: false,
      detail:
        process.platform === 'win32'
          ? 'winget install Gyan.FFmpeg  ·  veya: npm install @ffmpeg-installer/ffmpeg @ffprobe-installer/ffprobe'
          : process.platform === 'darwin'
            ? 'brew install ffmpeg'
            : 'sudo apt install ffmpeg',
    });
  }
}

let allOk = true;
for (const check of checks) {
  if (!check.ok) allOk = false;
  console.log(`${check.ok ? '✓' : '✖'} ${check.name} ${check.detail ? `(${check.detail})` : ''}`);
}
console.log(allOk ? '\nTüm bağımlılıklar hazır.' : '\nEksikleri yukarıdaki komutlarla kurun.');
process.exit(allOk ? 0 : 1);
