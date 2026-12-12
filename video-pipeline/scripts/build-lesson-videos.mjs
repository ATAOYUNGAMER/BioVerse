#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GRADE9_LESSONS } from '../../src/data/grade9/lessons.ts';
import { buildVideo } from '../src/build.mjs';

/**
 * Converts the 15 in-app Grade 9 lessons into video topics, renders them and
 * copies the resulting MP4 files into public/videos/grade9/ so the site can
 * play them. Existing videos are skipped unless --force is given.
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const pipelineRoot = path.resolve(here, '..');
const projectRoot = path.resolve(pipelineRoot, '..');
const topicsDir = path.join(pipelineRoot, 'topics', 'generated');
const outRoot = path.join(pipelineRoot, 'out', 'lessons');
const publicVideoDir = path.join(projectRoot, 'public', 'videos', 'grade9');
const posterDir = path.join(publicVideoDir, 'posters');
const manifestPath = path.join(projectRoot, 'src', 'data', 'grade9', 'lessonVideoManifest.ts');

const args = process.argv.slice(2);
const force = args.includes('--force');
const onlyIdx = args.indexOf('--only');
const only = onlyIdx >= 0 ? args[onlyIdx + 1] : null;
const limitIdx = args.indexOf('--limit');
const limit = limitIdx >= 0 ? Number(args[limitIdx + 1]) : Infinity;

const THEME_LABEL = {
  yasam: 'Yaşam Bilimi',
  organizasyon: 'Hücre ve Organizasyon',
};

const KIND_MAP = {
  hook: 'intro',
  summary: 'summary',
  'worked-example': 'example',
};

function uniqueSentences(parts) {
  const seen = [];
  for (const part of parts) {
    const clean = (part || '').replace(/\s+/g, ' ').trim();
    if (!clean) continue;
    if (seen.some((existing) => existing.includes(clean))) continue;
    seen.push(clean);
  }
  return seen.join(' ');
}

function lessonToTopic(lesson) {
  const scenes = lesson.scenes.map((scene, index) => ({
    id: `s${index + 1}`,
    kind: KIND_MAP[scene.kind] ?? 'concept',
    title: scene.stepTitle,
    subtitle: scene.subtitle,
    bullets: scene.keyTakeaways,
    note: scene.onScreenTerms.length ? scene.onScreenTerms.slice(0, 3).join(' · ') : undefined,
    narration: uniqueSentences([scene.narration, scene.subtitle, scene.keyTakeaways[0]]),
  }));

  return {
    id: lesson.id,
    title: lesson.title,
    grade: 9,
    unit: THEME_LABEL[lesson.themeId] ?? '9. Sınıf Biyoloji',
    outcomes: [lesson.outcomeId],
    language: 'tr-TR',
    ttsProvider: 'edge',
    ttsVoice: 'tr-TR-EmelNeural',
    closingQuestion: 'Bu konuda en çok hangi kavramı karıştırdın? Geri dön ve tekrar et.',
    scenes,
  };
}

fs.mkdirSync(topicsDir, { recursive: true });
fs.mkdirSync(publicVideoDir, { recursive: true });
fs.mkdirSync(posterDir, { recursive: true });

const selected = GRADE9_LESSONS.filter((lesson) => !only || lesson.id === only).slice(0, limit);
const produced = [];

for (const [index, lesson] of selected.entries()) {
  const topic = lessonToTopic(lesson);
  const topicPath = path.join(topicsDir, `${lesson.id}.json`);
  fs.writeFileSync(topicPath, JSON.stringify(topic, null, 2), 'utf8');
  const finalVideo = path.join(publicVideoDir, `${lesson.id}.mp4`);
  const posterTarget = path.join(posterDir, `${lesson.id}.png`);
  const firstSlidePath = path.join(outRoot, lesson.id, 'slides', '01-s1.png');

  // Keep posters in sync even when the MP4 is reused.
  if (fs.existsSync(firstSlidePath)) {
    fs.copyFileSync(firstSlidePath, posterTarget);
  }

  if (fs.existsSync(finalVideo) && !force) {
    console.log(`[${index + 1}/${selected.length}] atlandı (var): ${lesson.id}`);
    produced.push(lesson.id);
    continue;
  }

  console.log(`\n[${index + 1}/${selected.length}] ▶ ${lesson.title}`);
  try {
    const result = await buildVideo({
      topicPath,
      outRoot,
      height: 720,
      log: (message) => console.log(`    ${message}`),
    });
    fs.copyFileSync(result.output, finalVideo);
    if (fs.existsSync(firstSlidePath)) {
      fs.copyFileSync(firstSlidePath, posterTarget);
    }
    const sizeMb = (fs.statSync(finalVideo).size / 1024 / 1024).toFixed(1);
    console.log(`    → public/videos/grade9/${lesson.id}.mp4 (${sizeMb} MB)`);
    produced.push(lesson.id);
  } catch (error) {
    console.error(
      `    ✖ ${lesson.id} üretilemedi, sonraki derse geçiliyor: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

const available = GRADE9_LESSONS.map((l) => l.id).filter((id) =>
  fs.existsSync(path.join(publicVideoDir, `${id}.mp4`)),
);
const manifest = `// Bu dosya video-pipeline/scripts/build-lesson-videos.mjs tarafından üretilir.
export const LESSON_VIDEO_IDS: string[] = ${JSON.stringify(available, null, 2)};
`;
fs.writeFileSync(manifestPath, manifest, 'utf8');
console.log(`\n✅ Bu çalıştırmada üretilen: ${produced.length} · Toplam hazır video: ${available.length}/${GRADE9_LESSONS.length}`);
