#!/usr/bin/env node
/**
 * 9. sınıf konu videoları için Türkçe ses üretimi (Erkek + Kadın).
 *
 *   node scripts/generate-grade9-audio.mjs
 *   node scripts/generate-grade9-audio.mjs --force
 *   node scripts/generate-grade9-audio.mjs --lesson lesson-cells
 *
 * Akış:
 *  1. src/data/grade9/lessonVideoScripts.json içindeki sahneleri okur.
 *  2. Her sahneyi ayrı ayrı seslendirir (ElevenLabs flash v2.5 + language_code=tr).
 *  3. Sahne dosyalarını kısa boşluklarla tek MP3'te birleştirir:
 *       public/audio/<konu>-erkek.mp3 ve public/audio/<konu>-kadin.mp3
 *  4. ffprobe ile sahne sürelerini ölçüp src/data/grade9/lessonAudioManifest.json
 *     dosyasına başlangıç zamanlarını yazar (oynatıcı bu zamanlara senkronize olur).
 *
 * ElevenLabs kredisi tükenirse script çökmez: o ana kadar üretilen dosyaları
 * korur, kalan sahneleri Microsoft Edge neural sesleriyle tamamlar ve sonunda
 * hangi konuların hangi sağlayıcıyla üretildiğini raporlar.
 *
 * API anahtarı yalnızca kök .env dosyasından okunur, hiçbir zaman yazdırılmaz.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');

const SCRIPTS_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'lessonVideoScripts.json');
const MANIFEST_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'lessonAudioManifest.json');
const OUT_DIR = path.join(PROJECT_ROOT, 'public', 'audio');
const CACHE_DIR = path.join(PIPELINE_ROOT, '.cache', 'audio-grade9');
const SILENCE_FILE = path.join(CACHE_DIR, '_gap.mp3');

const FFMPEG = path.join(
  PIPELINE_ROOT,
  'node_modules',
  '@ffmpeg-installer',
  'win32-x64',
  'ffmpeg.exe',
);
const FFPROBE = path.join(
  PIPELINE_ROOT,
  'node_modules',
  '@ffprobe-installer',
  'win32-x64',
  'ffprobe.exe',
);

const VOICES = {
  erkek: {
    elevenVoiceId: 'onwK4e9ZLuTAKqWW03F9',
    elevenName: 'Daniel - Steady Broadcaster (ElevenLabs)',
    edgeVoice: 'tr-TR-AhmetNeural',
    edgeName: 'Ahmet (Microsoft Neural)',
  },
  kadin: {
    elevenVoiceId: 'Xb7hH8MSUJpSbSDYk0k2',
    elevenName: 'Alice - Clear, Engaging Educator (ElevenLabs)',
    edgeVoice: 'tr-TR-EmelNeural',
    edgeName: 'Emel (Microsoft Neural)',
  },
};

const GAP_SECONDS = 0.28;
const MODEL_ID = 'eleven_flash_v2_5';
const MAX_CHARS_PER_SCENE = 900;

/* ------------------------------------------------------------------ */
/* yardımcılar                                                         */
/* ------------------------------------------------------------------ */

function loadEnv(file) {
  if (!fs.existsSync(file)) return {};
  const env = {};
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
  return env;
}

const env = { ...loadEnv(path.join(PROJECT_ROOT, '.env')), ...process.env };
const API_KEY = env.ELEVENLABS_API_KEY ?? '';

function ensureDirs() {
  for (const dir of [OUT_DIR, CACHE_DIR, path.dirname(MANIFEST_FILE)]) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(SILENCE_FILE)) {
    const result = spawnSync(FFMPEG, [
      '-y',
      '-f', 'lavfi',
      '-i', 'anullsrc=r=44100:cl=mono',
      '-t', String(GAP_SECONDS),
      '-q:a', '9',
      SILENCE_FILE,
    ]);
    if (result.status !== 0) {
      throw new Error(`Sessizlik dosyası oluşturulamadı: ${result.stderr?.toString().slice(0, 300)}`);
    }
  }
}

function probeDuration(file) {
  const result = spawnSync(FFPROBE, [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    file,
  ]);
  const value = Number.parseFloat(result.stdout?.toString().trim() ?? '');
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`Süre ölçülemedi: ${path.basename(file)}`);
  }
  return value;
}

function runFfmpeg(args, label) {
  const result = spawnSync(FFMPEG, args);
  if (result.status !== 0) {
    throw new Error(`${label} başarısız: ${result.stderr?.toString().slice(0, 400)}`);
  }
}

/* ------------------------------------------------------------------ */
/* ses sağlayıcıları                                                   */
/* ------------------------------------------------------------------ */

const state = {
  elevenExhausted: false,
  elevenMessage: '',
  produced: [],
  skipped: [],
  failed: [],
};

function isQuotaError(status, body) {
  if (status === 401 || status === 402 || status === 429) return true;
  const text = body.toLowerCase();
  return (
    text.includes('quota') ||
    text.includes('payment_required') ||
    text.includes('paid_plan_required') ||
    text.includes('credits')
  );
}

async function synthesizeElevenLabs({ text, voiceId, outFile }) {
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': API_KEY,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        language_code: 'tr',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.15,
          use_speaker_boost: true,
        },
      }),
    },
  );

  if (!response.ok) {
    const body = await response.text();
    if (isQuotaError(response.status, body)) {
      state.elevenExhausted = true;
      state.elevenMessage = `HTTP ${response.status}: kalan kredi yetersiz veya plan izni yok.`;
      const error = new Error(state.elevenMessage);
      error.code = 'ELEVEN_QUOTA';
      throw error;
    }
    throw new Error(`ElevenLabs HTTP ${response.status}: ${body.slice(0, 200)}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 1000) throw new Error('ElevenLabs boş ses döndürdü.');
  fs.writeFileSync(outFile, buffer);
}

async function synthesizeEdge({ text, voice, outFile }) {
  const sceneDir = path.dirname(outFile);
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      fs.rmSync(outFile, { force: true });
      fs.rmSync(path.join(sceneDir, 'audio.mp3'), { force: true });
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioFilePath } = await tts.toFile(sceneDir, text, { rate: '+5%', pitch: '-2%' });
      if (path.resolve(audioFilePath) !== path.resolve(outFile)) {
        fs.renameSync(audioFilePath, outFile);
      }
      if (fs.existsSync(outFile) && fs.statSync(outFile).size > 1000) return;
      throw new Error('Edge ses dosyası boş üretildi.');
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 1200 * attempt));
    }
  }
  throw new Error(
    `Edge TTS başarısız: ${lastError instanceof Error ? lastError.message : String(lastError)}`,
  );
}

/* ------------------------------------------------------------------ */
/* sahne ve konu üretimi                                               */
/* ------------------------------------------------------------------ */

function sceneCacheDir(lessonId, voiceKey, sceneId) {
  return path.join(CACHE_DIR, lessonId, voiceKey, sceneId);
}

async function ensureSceneAudio({ lessonId, voiceKey, scene, force }) {
  const dir = sceneCacheDir(lessonId, voiceKey, scene.id);
  fs.mkdirSync(dir, { recursive: true });
  const outFile = path.join(dir, 'scene.mp3');
  const marker = path.join(dir, '.provider');

  if (fs.existsSync(outFile) && fs.statSync(outFile).size > 1000 && !force) {
    const cached = fs.existsSync(marker) ? fs.readFileSync(marker, 'utf8').trim() : 'elevenlabs';
    return { file: outFile, provider: cached === 'edge' ? 'edge' : 'elevenlabs' };
  }

  const text = scene.narration.slice(0, MAX_CHARS_PER_SCENE);
  if (API_KEY && !state.elevenExhausted) {
    try {
      await synthesizeElevenLabs({ text, voiceId: VOICES[voiceKey].elevenVoiceId, outFile });
      fs.writeFileSync(marker, 'elevenlabs');
      return { file: outFile, provider: 'elevenlabs' };
    } catch (error) {
      if (error?.code !== 'ELEVEN_QUOTA') {
        console.warn(`  ! ElevenLabs hatası (${scene.id}): ${error.message} → Edge'e geçiliyor.`);
      } else {
        console.warn(`  ! ElevenLabs kredisi tükendi (${state.elevenMessage}) → Edge'e geçiliyor.`);
      }
    }
  }

  await synthesizeEdge({ text, voice: VOICES[voiceKey].edgeVoice, outFile });
  fs.writeFileSync(marker, 'edge');
  return { file: outFile, provider: 'edge' };
}

async function buildLessonVoice({ lesson, voiceKey, force }) {
  const finalFile = path.join(OUT_DIR, `${lesson.lessonId}-${voiceKey}.mp3`);
  const sceneFiles = [];
  const cues = [];

  let cursor = 0;
  let usedEleven = false;
  let usedEdge = false;

  for (const scene of lesson.scenes) {
    const { file, provider } = await ensureSceneAudio({
      lessonId: lesson.lessonId,
      voiceKey,
      scene,
      force,
    });
    const duration = probeDuration(file);
    sceneFiles.push(file);
    cues.push({ id: scene.id, start: Number(cursor.toFixed(3)), duration: Number(duration.toFixed(3)) });

    if (provider === 'elevenlabs') usedEleven = true;
    else usedEdge = true;

    cursor += duration + GAP_SECONDS;
  }

  // concat listesi: sahne, sessizlik, sahne, sessizlik ...
  const listFile = path.join(CACHE_DIR, lesson.lessonId, voiceKey, 'concat.txt');
  fs.mkdirSync(path.dirname(listFile), { recursive: true });
  const lines = [];
  for (const file of sceneFiles) {
    lines.push(`file '${file.replace(/'/g, "'\\''").replace(/\\/g, '/')}'`);
    lines.push(`file '${SILENCE_FILE.replace(/'/g, "'\\''").replace(/\\/g, '/')}'`);
  }
  fs.writeFileSync(listFile, `${lines.join('\n')}\n`, 'utf8');

  runFfmpeg(
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c:a', 'libmp3lame', '-b:a', '96k', finalFile],
    `${lesson.lessonId}-${voiceKey} birleştirme`,
  );

  const totalDuration = Number(cursor.toFixed(3));
  const provider = usedEleven && usedEdge ? 'mixed' : usedEdge ? 'edge' : 'elevenlabs';
  const voiceName =
    provider === 'edge' ? VOICES[voiceKey].edgeName : VOICES[voiceKey].elevenName;

  return {
    track: {
      src: `/audio/${lesson.lessonId}-${voiceKey}.mp3`,
      duration: totalDuration,
      provider,
      voiceName,
      scenes: cues,
    },
    provider,
  };
}

function loadManifest() {
  const empty = { generatedAt: '', provider: 'pending', lessons: {} };
  if (!fs.existsSync(MANIFEST_FILE)) return empty;
  try {
    const parsed = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
    return { ...empty, ...parsed, lessons: parsed.lessons ?? {} };
  } catch {
    return empty;
  }
}

function saveManifest(manifest) {
  manifest.generatedAt = new Date().toISOString();
  const providers = new Set();
  for (const entry of Object.values(manifest.lessons)) {
    if (entry?.erkek?.provider) providers.add(entry.erkek.provider);
    if (entry?.kadin?.provider) providers.add(entry.kadin.provider);
  }
  manifest.provider = [...providers].join('+') || 'pending';
  fs.writeFileSync(MANIFEST_FILE, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
}

/* ------------------------------------------------------------------ */
/* ana akış                                                            */
/* ------------------------------------------------------------------ */

const args = new Set(process.argv.slice(2));
const force = args.has('--force');
const lessonFilterIndex = process.argv.indexOf('--lesson');
const lessonFilter = lessonFilterIndex >= 0 ? process.argv[lessonFilterIndex + 1] : null;

async function main() {
  if (!API_KEY) {
    console.warn('ELEVENLABS_API_KEY bulunamadı; tüm sesler Edge neural ile üretilecek.');
  }
  if (!fs.existsSync(FFMPEG) || !fs.existsSync(FFPROBE)) {
    throw new Error('ffmpeg/ffprobe bulunamadı. video-pipeline bağımlılıklarını kontrol edin.');
  }

  ensureDirs();

  const scriptFile = JSON.parse(fs.readFileSync(SCRIPTS_FILE, 'utf8'));
  const lessons = (scriptFile.lessons ?? []).filter(
    (lesson) => !lessonFilter || lesson.lessonId === lessonFilter,
  );
  if (!lessons.length) throw new Error(`Konu bulunamadı: ${lessonFilter ?? '(tümü)'}`);

  const manifest = loadManifest();

  for (const lesson of lessons) {
    const existing = manifest.lessons[lesson.lessonId];
    for (const voiceKey of Object.keys(VOICES)) {
      const finalFile = path.join(OUT_DIR, `${lesson.lessonId}-${voiceKey}.mp3`);
      if (!force && existing?.[voiceKey] && fs.existsSync(finalFile)) {
        console.log(`↺ ${lesson.lessonId} / ${voiceKey} zaten hazır, atlanıyor.`);
        state.skipped.push(`${lesson.lessonId}-${voiceKey}`);
        continue;
      }

      console.log(`\n▶ ${lesson.lessonId} / ${voiceKey} (${lesson.scenes.length} sahne)`);
      try {
        const { track } = await buildLessonVoice({ lesson, voiceKey, force });
        manifest.lessons[lesson.lessonId] = {
          ...(manifest.lessons[lesson.lessonId] ?? {}),
          [voiceKey]: track,
        };
        saveManifest(manifest);
        state.produced.push(`${lesson.lessonId}-${voiceKey} (${track.provider})`);
        console.log(
          `  ✓ ${path.basename(track.src)} — ${track.duration.toFixed(1)} sn · ${track.provider}`,
        );
      } catch (error) {
        state.failed.push(`${lesson.lessonId}-${voiceKey}: ${error.message}`);
        console.error(`  ✗ ${lesson.lessonId}-${voiceKey}: ${error.message}`);
      }
    }
  }

  // kalan kredi bilgisi (anahtarı yazdırmadan)
  if (API_KEY) {
    try {
      const response = await fetch('https://api.elevenlabs.io/v1/user/subscription', {
        headers: { 'xi-api-key': API_KEY },
      });
      if (response.ok) {
        const data = await response.json();
        console.log(
          `\nElevenLabs kalan kredi: ${Math.max(0, (data.character_limit ?? 0) - (data.character_count ?? 0))} / ${data.character_limit ?? 0}`,
        );
      }
    } catch {
      // kredi sorgusu başarısız olsa da üretim sonucu korunur
    }
  }

  console.log('\n=== Özet ===');
  console.log(`Üretilen: ${state.produced.length}`);
  for (const item of state.produced) console.log(`  ✓ ${item}`);
  if (state.skipped.length) console.log(`Atlanan (zaten hazır): ${state.skipped.length}`);
  if (state.failed.length) {
    console.log(`Başarısız: ${state.failed.length}`);
    for (const item of state.failed) console.log(`  ✗ ${item}`);
  }
  if (state.elevenExhausted) {
    console.log('\nNot: ElevenLabs kredisi bittiği için bir bölüm Edge neural ile üretildi.');
  }
  console.log(`\nManifest: ${path.relative(PROJECT_ROOT, MANIFEST_FILE)}`);
}

main().catch((error) => {
  console.error(`\nBeklenmeyen hata: ${error.message}`);
  process.exitCode = 1;
});
