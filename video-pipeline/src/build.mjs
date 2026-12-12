import fs from 'node:fs';
import path from 'node:path';
import { validateTopic } from './schema.mjs';
import { renderSlide, slideToPng } from './slides.mjs';
import { DEFAULT_TURKISH_VOICE, assertTurkishVoice, synthesizeScenes } from './tts.mjs';
import { concatSegments, probeDuration, renderSegment, resolveFfmpeg } from './render.mjs';

/**
 * Orchestrates one lesson video:
 *   JSON → validated scenes → Turkish MP3 per scene → SVG/PNG slide per scene
 *   → one MP4 segment per scene (audio-synced) → concatenated final MP4.
 */

function formatSrtTime(seconds) {
  const ms = Math.round(seconds * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const rest = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(rest).padStart(3, '0')}`;
}

/**
 * @param {{ topicPath: string, outRoot?: string, forceTts?: boolean, keepSegments?: boolean, height?: number, log?: (m: string) => void }} options
 */
export async function buildVideo({ topicPath, outRoot = 'out', forceTts = false, keepSegments = false, height = 1080, log = console.log }) {
  const resolvedTopicPath = path.resolve(topicPath);
  if (!fs.existsSync(resolvedTopicPath)) {
    throw new Error(`Konu dosyası bulunamadı: ${resolvedTopicPath}`);
  }
  const topic = validateTopic(JSON.parse(fs.readFileSync(resolvedTopicPath, 'utf8')));

  const provider = topic.ttsProvider ?? 'edge';
  const voice = topic.ttsVoice ?? DEFAULT_TURKISH_VOICE;
  if (provider === 'edge') assertTurkishVoice(voice);

  const { ffmpeg, ffprobe } = resolveFfmpeg();
  const outDir = path.resolve(outRoot, topic.id);
  const audioDir = path.join(outDir, 'audio');
  const slidesDir = path.join(outDir, 'slides');
  const segmentsDir = path.join(outDir, 'segments');
  for (const dir of [audioDir, slidesDir, segmentsDir]) fs.mkdirSync(dir, { recursive: true });

  log(`▶ ${topic.title} (${topic.scenes.length} sahne, ${provider} / ${voice})`);

  log('1/4 Türkçe seslendirme üretiliyor...');
  const audioByScene = await synthesizeScenes({
    scenes: topic.scenes,
    outDir: audioDir,
    provider,
    voice,
    force: forceTts,
    log,
  });

  log('2/4 Slaytlar çiziliyor ve ses süreleri ölçülüyor...');
  const timeline = [];
  let cursor = 0;
  for (const [index, scene] of topic.scenes.entries()) {
    const audio = audioByScene[scene.id];
    if (!audio) throw new Error(`"${scene.id}" için ses yok. Video birleştirmeye geçilmiyor.`);
    const audioDuration = await probeDuration(audio, ffprobe);
    const duration = Number((audioDuration + 0.7).toFixed(2));
    const svg = renderSlide({ topic, scene, index, total: topic.scenes.length });
    const slideFile = path.join(slidesDir, `${String(index + 1).padStart(2, '0')}-${scene.id}.png`);
    await slideToPng(svg, slideFile);
    timeline.push({ scene, audio, slide: slideFile, audioDuration, duration, start: cursor });
    cursor += duration;
    log(`  ✓ ${scene.id}: ses ${audioDuration.toFixed(2)} sn → sahne ${duration.toFixed(2)} sn`);
  }

  log('3/4 Sahneler sesle senkron MP4 segmentlerine dönüştürülüyor...');
  const segments = [];
  for (const [index, item] of timeline.entries()) {
    const segmentFile = path.join(segmentsDir, `${String(index + 1).padStart(2, '0')}-${item.scene.id}.mp4`);
    await renderSegment({
      slide: item.slide,
      audio: item.audio,
      outFile: segmentFile,
      duration: item.duration,
      ffmpeg,
      height,
    });
    segments.push(segmentFile);
    log(`  ✓ segment ${index + 1}/${timeline.length}`);
  }

  log('4/4 Segmentler birleştiriliyor...');
  const finalFile = path.join(outDir, `${topic.id}.mp4`);
  await concatSegments({ segments, outFile: finalFile, ffmpeg });

  const finalDuration = await probeDuration(finalFile, ffprobe);
  if (Math.abs(finalDuration - cursor) > 2) {
    throw new Error(`Video süresi beklenenle uyuşmuyor: ${finalDuration.toFixed(1)} sn ≠ ${cursor.toFixed(1)} sn.`);
  }

  // Subtitles (one block per scene, exactly covering its own segment).
  const srt = timeline
    .map((item, i) => {
      const text = item.scene.subtitle || item.scene.narration;
      return `${i + 1}\n${formatSrtTime(item.start)} --> ${formatSrtTime(item.start + item.duration)}\n${text}\n`;
    })
    .join('\n');
  fs.writeFileSync(path.join(outDir, `${topic.id}.srt`), srt, 'utf8');

  const manifest = {
    topic: topic.id,
    title: topic.title,
    voice,
    provider,
    language: topic.language,
    scenes: timeline.map((item) => ({
      id: item.scene.id,
      title: item.scene.title,
      audioSeconds: Number(item.audioDuration.toFixed(2)),
      sceneSeconds: item.duration,
      startSeconds: Number(item.start.toFixed(2)),
    })),
    totalSeconds: Number(cursor.toFixed(2)),
    output: finalFile,
  };
  fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

  if (!keepSegments) fs.rmSync(segmentsDir, { recursive: true, force: true });

  log(`✅ Video hazır: ${finalFile} (${finalDuration.toFixed(1)} sn)`);
  log(`   Altyazı: ${path.join(outDir, `${topic.id}.srt`)}`);
  return { output: finalFile, duration: finalDuration, manifest };
}
