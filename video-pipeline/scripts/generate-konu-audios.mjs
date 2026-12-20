#!/usr/bin/env node
/**
 * sesler/konuN_metin.txt dosyalarındaki 15 konu metnini ElevenLabs ile
 * seslendirir (erkek + kadın). Yalnızca ElevenLabs kullanılır; başka ses
 * sağlayıcısına geçiş YOKTUR. Kredi biterse üretim durur ve rapor edilir.
 *
 *   node scripts/generate-konu-audios.mjs                 # kredi yettiğince tüm konular
 *   node scripts/generate-konu-audios.mjs --topics 1,2
 *   node scripts/generate-konu-audios.mjs --voices erkek
 *   node scripts/generate-konu-audios.mjs --force
 *
 * Çıktılar:
 *   sesler/konuN_erkek.mp3 , sesler/konuN_kadin.mp3
 *   src/data/grade9/konuAudioTimeline.json (paragraf bazlı sahne zamanları)
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');

const SES_DIR = path.join(PROJECT_ROOT, 'sesler');
const CACHE_DIR = path.join(PIPELINE_ROOT, '.cache', 'konu-ses');
const TIMELINE_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'grade9', 'konuAudioTimeline.json');

const SAMPLE_RATE = 44100;
const EDGE_PAD = Math.round(0.02 * SAMPLE_RATE);
const FADE = Math.round(0.01 * SAMPLE_RATE);
const TRIM_THRESHOLD = 260;
const PEAK_CEILING = Math.floor(32767 * 0.89);
const GAP_SECONDS = 0.25;

const MODEL_ID = 'eleven_multilingual_v2';
const VOICE_SETTINGS = {
  stability: 0.5,
  similarity_boost: 0.8,
  style: 0.0,
  use_speaker_boost: true,
};

const VOICES = {
  erkek: { id: 'cjVigY5qzO86Huf0OWal', name: 'Eric - Smooth, Trustworthy' },
  kadin: { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah - Mature, Reassuring, Confident' },
};

/** Kullanıcının konu sırası → sitedeki ders kimliği */
const TOPICS = {
  1: { lessonId: 'lesson-milestones', title: 'Biyoloji Biliminin Dönüm Noktaları' },
  2: { lessonId: 'lesson-scientific-method', title: 'Bilimsel Araştırma Süreci ve Etik' },
  3: { lessonId: 'lesson-living-traits', title: 'Canlıların Ortak Özellikleri ve Virüsler' },
  4: { lessonId: 'lesson-inorganic', title: 'İnorganik Bileşikler: Su, Mineraller ve pH' },
  5: { lessonId: 'lesson-carbs-lipids', title: 'Karbonhidratlar ve Lipitler' },
  6: { lessonId: 'lesson-proteins-nucleic', title: 'Proteinler, Nükleik Asitler, Vitaminler ve ATP' },
  7: { lessonId: 'lesson-enzymes', title: 'Enzimlerin Yapısı ve Kinetiği' },
  8: { lessonId: 'lesson-cells', title: 'Prokaryot ve Ökaryot Hücreler' },
  9: { lessonId: 'lesson-membrane', title: 'Hücre Zarı ve Madde Taşınımı' },
  10: { lessonId: 'lesson-taxonomy', title: 'Sınıflandırma ve Üç Üst Âlem' },
  11: { lessonId: 'lesson-biodiversity', title: 'Türkiye Biyoçeşitliliği ve Endemik Türler' },
  12: { lessonId: 'lesson-scientific-ethics', title: 'Bilimsel Etik, Veri Güvenilirliği ve Biyoetik' },
  13: { lessonId: 'lesson-active-transport', title: 'Aktif Taşıma, Endositoz ve Ekzositoz' },
  14: { lessonId: 'lesson-three-domains', title: 'Üç Üst Âlem: Bacteria, Archaea, Eukarya' },
  15: { lessonId: 'lesson-cell-lab', title: 'Hücre İnceleme Laboratuvarı: Organel-Görev Haritası' },
};

const FFMPEG = path.join(PIPELINE_ROOT, 'node_modules', '@ffmpeg-installer', 'win32-x64', 'ffmpeg.exe');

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

const state = {
  quotaExhausted: false,
  quotaMessage: '',
  produced: [],
  skipped: [],
  failed: [],
};

function parseArgs() {
  const args = process.argv.slice(2);
  const valueOf = (flag) => {
    const index = args.indexOf(flag);
    return index >= 0 ? args[index + 1] : null;
  };
  const topicsArg = valueOf('--topics');
  const voicesArg = valueOf('--voices');
  return {
    force: args.includes('--force'),
    topics: topicsArg
      ? topicsArg.split(',').map((v) => Number.parseInt(v.trim(), 10)).filter((n) => TOPICS[n])
      : Object.keys(TOPICS).map(Number),
    voices: voicesArg
      ? voicesArg.split(',').map((v) => v.trim()).filter((v) => VOICES[v])
      : Object.keys(VOICES),
  };
}

function readTopic(number) {
  const file = path.join(SES_DIR, `konu${number}_metin.txt`);
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const lines = raw.split('\n');
  const titleLine = (lines.shift() ?? '').trim();
  const body = lines.join('\n').trim();
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return { titleLine, paragraphs };
}

function runFfmpeg(args, label) {
  const result = spawnSync(FFMPEG, args, { maxBuffer: 1024 * 1024 * 256 });
  if (result.status !== 0) {
    throw new Error(`${label} başarısız: ${result.stderr?.toString().slice(0, 400)}`);
  }
}

function decodeToSamples(file) {
  const result = spawnSync(
    FFMPEG,
    ['-v', 'error', '-i', file, '-f', 's16le', '-ac', '1', '-ar', String(SAMPLE_RATE), '-'],
    { maxBuffer: 1024 * 1024 * 512 },
  );
  if (result.status !== 0 || !result.stdout?.length) {
    throw new Error(`Ses çözülemedi: ${path.basename(file)}`);
  }
  const raw = result.stdout;
  const length = Math.floor(raw.length / 2);
  const samples = new Int16Array(length);
  for (let i = 0; i < length; i += 1) samples[i] = raw.readInt16LE(i * 2);
  return samples;
}

function prepareSamples(samples) {
  let first = 0;
  let last = samples.length - 1;
  while (first < samples.length && Math.abs(samples[first]) < TRIM_THRESHOLD) first += 1;
  while (last > first && Math.abs(samples[last]) < TRIM_THRESHOLD) last -= 1;
  if (first >= last) return samples.slice();
  const start = Math.max(0, first - EDGE_PAD);
  const end = Math.min(samples.length, last + 1 + EDGE_PAD);
  const out = samples.slice(start, end);
  const fade = Math.min(FADE, Math.floor(out.length / 4));
  for (let i = 0; i < fade; i += 1) {
    const gain = i / fade;
    out[i] = Math.round(out[i] * gain);
    out[out.length - 1 - i] = Math.round(out[out.length - 1 - i] * gain);
  }
  return out;
}

function writeWav(file, chunks) {
  let total = 0;
  for (const chunk of chunks) total += chunk.length;
  const dataBytes = total * 2;
  const buffer = Buffer.alloc(44 + dataBytes);
  buffer.write('RIFF', 0, 'ascii');
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write('WAVE', 8, 'ascii');
  buffer.write('fmt ', 12, 'ascii');
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36, 'ascii');
  buffer.writeUInt32LE(dataBytes, 40);
  let offset = 44;
  for (const chunk of chunks) {
    for (let i = 0; i < chunk.length; i += 1) {
      buffer.writeInt16LE(chunk[i], offset);
      offset += 2;
    }
  }
  fs.writeFileSync(file, buffer);
}

function isQuotaError(status, body) {
  if (status === 401 || status === 402 || status === 403 || status === 429) return true;
  const text = body.toLowerCase();
  return (
    text.includes('quota') ||
    text.includes('payment_required') ||
    text.includes('paid_plan_required') ||
    text.includes('credits') ||
    text.includes('character_limit')
  );
}

async function getRemainingCredits() {
  const response = await fetch('https://api.elevenlabs.io/v1/user/subscription', {
    headers: { 'xi-api-key': API_KEY },
  });
  if (!response.ok) return null;
  const data = await response.json();
  return {
    remaining: Math.max(0, (data.character_limit ?? 0) - (data.character_count ?? 0)),
    limit: data.character_limit ?? 0,
    tier: data.tier ?? '',
  };
}

async function synthesize({ text, voiceId, outFile }) {
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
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
        voice_settings: VOICE_SETTINGS,
      }),
    },
  );
  if (!response.ok) {
    const body = await response.text();
    const paidPlanOnly =
      response.status === 402 &&
      body.includes('paid_plan_required') &&
      /voice/i.test(body) &&
      !/quota|credits/i.test(body);
    if (paidPlanOnly) {
      const error = new Error(
        'Bu kütüphane sesi API üzerinden yalnızca ücretli planda kullanılabilir. Plan yükseltmesi gerekli.',
      );
      error.code = 'ELEVEN_PAID_PLAN';
      throw error;
    }
    if (isQuotaError(response.status, body)) {
      state.quotaExhausted = true;
      state.quotaMessage = `HTTP ${response.status}: ${body.slice(0, 220)}`;
      const error = new Error(state.quotaMessage);
      error.code = 'ELEVEN_QUOTA';
      throw error;
    }
    throw new Error(`ElevenLabs HTTP ${response.status}: ${body.slice(0, 300)}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 1000) throw new Error('ElevenLabs boş ses döndürdü.');
  fs.writeFileSync(outFile, buffer);
}

function loadTimeline() {
  if (!fs.existsSync(TIMELINE_FILE)) {
    return { generatedAt: '', provider: 'elevenlabs', voices: {}, topics: {} };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(TIMELINE_FILE, 'utf8'));
    return { generatedAt: '', provider: 'elevenlabs', voices: {}, topics: {}, ...parsed };
  } catch {
    return { generatedAt: '', provider: 'elevenlabs', voices: {}, topics: {} };
  }
}

function saveTimeline(timeline) {
  timeline.generatedAt = new Date().toISOString();
  timeline.provider = 'elevenlabs';
  for (const [key, voice] of Object.entries(VOICES)) {
    timeline.voices[key] = { id: voice.id, name: voice.name, model: MODEL_ID };
  }
  fs.mkdirSync(path.dirname(TIMELINE_FILE), { recursive: true });
  fs.writeFileSync(TIMELINE_FILE, `${JSON.stringify(timeline, null, 2)}\n`, 'utf8');
}

async function buildTrack({ topicNumber, voiceKey, paragraphs, force }) {
  const dir = path.join(CACHE_DIR, `konu${topicNumber}_${voiceKey}`);
  fs.mkdirSync(dir, { recursive: true });
  const prepared = [];

  for (let i = 0; i < paragraphs.length; i += 1) {
    const text = paragraphs[i];
    const sceneFile = path.join(dir, `p${i + 1}.mp3`);
    if (!force && fs.existsSync(sceneFile) && fs.statSync(sceneFile).size > 1000) {
      // önbellekteki paragraf yeniden kullanılır (kredi harcanmaz)
    } else {
      if (state.quotaExhausted) {
        const error = new Error('Kredi tükendi.');
        error.code = 'ELEVEN_QUOTA';
        throw error;
      }
      const credits = await getRemainingCredits();
      if (credits && credits.remaining < text.length) {
        state.quotaExhausted = true;
        state.quotaMessage = `Kalan kredi ${credits.remaining}, gereken ${text.length} karakter.`;
        const error = new Error(state.quotaMessage);
        error.code = 'ELEVEN_QUOTA';
        throw error;
      }
      await synthesize({ text, voiceId: VOICES[voiceKey].id, outFile: sceneFile });
    }
    prepared.push({ text, samples: prepareSamples(decodeToSamples(sceneFile)) });
  }

  let peak = 0;
  for (const item of prepared) {
    for (let i = 0; i < item.samples.length; i += 1) {
      const amplitude = Math.abs(item.samples[i]);
      if (amplitude > peak) peak = amplitude;
    }
  }
  const gain = peak > PEAK_CEILING ? PEAK_CEILING / peak : 1;

  const gapLength = Math.round(GAP_SECONDS * SAMPLE_RATE);
  const gap = new Int16Array(gapLength);
  const chunks = [];
  const scenes = [];
  let cursor = 0;

  for (let i = 0; i < prepared.length; i += 1) {
    const item = prepared[i];
    if (gain < 1) {
      for (let j = 0; j < item.samples.length; j += 1) {
        item.samples[j] = Math.round(item.samples[j] * gain);
      }
    }
    const duration = item.samples.length / SAMPLE_RATE;
    scenes.push({
      id: `p${i + 1}`,
      start: Number((cursor / SAMPLE_RATE).toFixed(3)),
      duration: Number(duration.toFixed(3)),
      text: item.text,
    });
    chunks.push(item.samples, gap);
    cursor += item.samples.length + gapLength;
  }

  const workDir = path.join(CACHE_DIR, `konu${topicNumber}_${voiceKey}`);
  const wavFile = path.join(workDir, 'mix.wav');
  writeWav(wavFile, chunks);

  const outFile = path.join(SES_DIR, `konu${topicNumber}_${voiceKey}.mp3`);
  runFfmpeg(
    ['-y', '-i', wavFile, '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', String(SAMPLE_RATE), '-ac', '1', outFile],
    `konu${topicNumber}_${voiceKey} birleştirme`,
  );

  return {
    src: `sesler/konu${topicNumber}_${voiceKey}.mp3`,
    duration: Number(((cursor - gapLength) / SAMPLE_RATE).toFixed(3)),
    provider: 'elevenlabs',
    voiceName: VOICES[voiceKey].name,
    scenes,
  };
}

async function main() {
  if (!API_KEY) throw new Error('ELEVENLABS_API_KEY bulunamadı (.env).');
  if (!fs.existsSync(FFMPEG)) throw new Error('ffmpeg bulunamadı (video-pipeline bağımlılıkları).');

  const { force, topics, voices } = parseArgs();
  const timeline = loadTimeline();

  const initial = await getRemainingCredits();
  console.log(
    `ElevenLabs kalan kredi: ${initial ? `${initial.remaining} / ${initial.limit} (${initial.tier})` : 'sorgulanamadı'}`,
  );

  for (const topicNumber of topics) {
    if (state.quotaExhausted) break;
    const topic = TOPICS[topicNumber];
    const { paragraphs } = readTopic(topicNumber);
    timeline.topics[String(topicNumber)] = {
      ...(timeline.topics[String(topicNumber)] ?? {}),
      lessonId: topic.lessonId,
      title: topic.title,
      paragraphCount: paragraphs.length,
      voices: { ...(timeline.topics[String(topicNumber)]?.voices ?? {}) },
    };

    for (const voiceKey of voices) {
      if (state.quotaExhausted) break;
      const outFile = path.join(SES_DIR, `konu${topicNumber}_${voiceKey}.mp3`);
      const existing = timeline.topics[String(topicNumber)].voices[voiceKey];
      if (!force && existing && fs.existsSync(outFile) && fs.statSync(outFile).size > 1000) {
        console.log(`↺ konu${topicNumber} / ${voiceKey} zaten hazır, atlanıyor.`);
        state.skipped.push(`konu${topicNumber}_${voiceKey}`);
        continue;
      }
      console.log(`▶ konu${topicNumber} / ${voiceKey} (${paragraphs.length} paragraf)`);
      try {
        const track = await buildTrack({ topicNumber, voiceKey, paragraphs, force });
        timeline.topics[String(topicNumber)].voices[voiceKey] = track;
        saveTimeline(timeline);
        state.produced.push(`konu${topicNumber}_${voiceKey} (${track.duration.toFixed(1)} sn)`);
        console.log(`  ✓ sesler/konu${topicNumber}_${voiceKey}.mp3 — ${track.duration.toFixed(1)} sn`);
      } catch (error) {
        if (error?.code === 'ELEVEN_QUOTA') {
          console.warn(`  ! Kredi yetersiz: ${error.message}`);
          break;
        }
        if (error?.code === 'ELEVEN_PAID_PLAN') {
          console.warn(`  ! ${error.message}`);
          break;
        }
        state.failed.push(`konu${topicNumber}_${voiceKey}: ${error.message}`);
        console.error(`  ✗ konu${topicNumber}_${voiceKey}: ${error.message}`);
      }
    }
    // konu tamamlanmadıysa sonraki konuya geçme
    const done = voices.every(
      (voiceKey) => timeline.topics[String(topicNumber)]?.voices?.[voiceKey]?.duration,
    );
    if (!done) break;
  }

  const final = await getRemainingCredits();
  console.log('\n=== Özet ===');
  console.log(`Üretilen: ${state.produced.length}`);
  for (const item of state.produced) console.log(`  ✓ ${item}`);
  if (state.skipped.length) console.log(`Atlanan: ${state.skipped.length}`);
  if (state.failed.length) {
    console.log(`Başarısız: ${state.failed.length}`);
    for (const item of state.failed) console.log(`  ✗ ${item}`);
  }
  if (state.quotaExhausted) console.log(`\nKredi bitti / yetersiz: ${state.quotaMessage}`);
  if (final) console.log(`ElevenLabs kalan kredi: ${final.remaining} / ${final.limit}`);
  console.log(`Zaman çizelgesi: ${path.relative(PROJECT_ROOT, TIMELINE_FILE)}`);
}

main().catch((error) => {
  console.error(`\nBeklenmeyen hata: ${error.message}`);
  process.exitCode = 1;
});
