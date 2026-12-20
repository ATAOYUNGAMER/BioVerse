#!/usr/bin/env node
/**
 * 9. sınıf konu videoları için poster görsellerini üretir.
 * Poster, dersin ilk sahnesinin slaytından oluşur (1920×1080 PNG).
 *
 *   node scripts/build-grade9-posters.mjs
 *   node scripts/build-grade9-posters.mjs --force
 *   node scripts/build-grade9-posters.mjs --lesson lesson-living-traits
 *
 * Çıktılar:
 *   public/videos/grade9/posters/<lesson>.png
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateTopic } from '../src/schema.mjs';
import { renderSlide, slideToPng } from '../src/slides.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');

const MANIFEST_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'lessonAudioManifest.json');
const TOPICS_DIR = path.join(PIPELINE_ROOT, 'topics', 'generated');
const POSTER_DIR = path.join(PROJECT_ROOT, 'public', 'videos', 'grade9', 'posters');

const args = process.argv.slice(2);
const force = args.includes('--force');
const lessonIdx = args.indexOf('--lesson');
const lessonFilter = lessonIdx >= 0 ? args[lessonIdx + 1] : null;

const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
const lessonIds = Object.keys(manifest.lessons ?? {}).filter(
  (id) => !lessonFilter || id === lessonFilter,
);

if (!lessonIds.length) {
  throw new Error(`Ders bulunamadı: ${lessonFilter ?? '(tümü)'}`);
}

fs.mkdirSync(POSTER_DIR, { recursive: true });

let created = 0;
for (const lessonId of lessonIds) {
  const posterPath = path.join(POSTER_DIR, `${lessonId}.png`);
  if (fs.existsSync(posterPath) && !force) {
    console.log(`↺ atlandı (var): ${lessonId}.png`);
    continue;
  }
  const topicPath = path.join(TOPICS_DIR, `${lessonId}.json`);
  if (!fs.existsSync(topicPath)) {
    console.warn(`! Konu dosyası yok, atlanıyor: ${lessonId}`);
    continue;
  }
  const topic = validateTopic(JSON.parse(fs.readFileSync(topicPath, 'utf8')));
  const firstScene = topic.scenes[0];
  if (!firstScene) {
    console.warn(`! Sahne yok, atlanıyor: ${lessonId}`);
    continue;
  }
  const svg = renderSlide({ topic, scene: firstScene, index: 0, total: topic.scenes.length });
  await slideToPng(svg, posterPath);
  const sizeKb = (fs.statSync(posterPath).size / 1024).toFixed(0);
  console.log(`✓ ${lessonId}.png — ${sizeKb} KB`);
  created += 1;
}

console.log(`\n✅ Bu çalıştırmada üretilen poster: ${created}`);
