#!/usr/bin/env node
/**
 * ElevenLabs Türkçe ses keşfi.
 *
 * Kullanım:
 *   node scripts/discover-elevenlabs-voices.mjs
 *   node scripts/discover-elevenlabs-voices.mjs --apply
 *
 * API anahtarı yalnızca kök .env dosyasından okunur ve asla yazdırılmaz.
 * /v1/voices (hesabınızdaki sesler) ve /v1/shared-voices (kütüphane) taranır;
 * Türkçe etiketli/doğrulanmış sesler doğallık ve eğitim kullanımına göre puanlanır.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPELINE_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(PIPELINE_ROOT, '..');
const VOICES_FILE = path.join(PIPELINE_ROOT, 'voices.json');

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
const apiKey = env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error('ELEVENLABS_API_KEY bulunamadı. Kök .env dosyasına ekleyin.');
  process.exit(2);
}

const args = new Set(process.argv.slice(2));
const apply = args.has('--apply');

async function getJson(url) {
  const response = await fetch(url, { headers: { 'xi-api-key': apiKey } });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${(await response.text()).slice(0, 180)}`);
  }
  return response.json();
}

function hasTurkish(voice) {
  const labels = voice.labels ?? {};
  const language = String(labels.language ?? voice.language ?? '').toLowerCase();
  const verified = (voice.verified_languages ?? []).map((item) =>
    String(item.language ?? item.locale ?? '').toLowerCase(),
  );
  return language.startsWith('tr') || verified.some((item) => item.startsWith('tr'));
}

function score(voice) {
  const labels = voice.labels ?? {};
  const category = String(voice.category ?? labels.category ?? '').toLowerCase();
  const useCase = String(voice.use_case ?? labels.use_case ?? '').toLowerCase();
  const accent = String(voice.accent ?? labels.accent ?? '').toLowerCase();
  let score = 0;
  if (hasTurkish(voice)) score += 40;
  if (category === 'high_quality') score += 18;
  if (category === 'professional') score += 12;
  if (category === 'premade') score += 8;
  if (accent === 'istanbul') score += 8;
  if (accent === 'standard') score += 5;
  if (/educat|narrat|conversation|story/.test(useCase)) score += 8;
  if (/social_media|advertisement/.test(useCase)) score -= 6;
  if (voice.cloned_by_count) score += Math.min(5, Math.log10(voice.cloned_by_count + 1) * 2);
  return score;
}

function normalise(voice, source) {
  const labels = voice.labels ?? {};
  return {
    id: voice.voice_id ?? voice.voiceId,
    name: voice.name,
    gender: String(voice.gender ?? labels.gender ?? '').toLowerCase(),
    language: voice.language ?? labels.language,
    accent: voice.accent ?? labels.accent,
    category: voice.category ?? labels.category,
    useCase: voice.use_case ?? labels.use_case,
    description: (voice.description ?? '').slice(0, 180),
    source,
    score: score(voice),
  };
}

function dedupe(list) {
  const seen = new Set();
  return list.filter((voice) => {
    if (!voice.id || seen.has(voice.id)) return false;
    seen.add(voice.id);
    return true;
  });
}

const [own, sharedMale, sharedFemale] = await Promise.all([
  getJson('https://api.elevenlabs.io/v1/voices?page_size=100').catch((error) => {
    console.error('Hesap sesleri alınamadı:', error.message);
    return { voices: [] };
  }),
  getJson('https://api.elevenlabs.io/v1/shared-voices?page_size=100&language=tr&gender=male').catch(
    (error) => {
      console.error('Erkek kütüphane sesleri alınamadı:', error.message);
      return { voices: [] };
    },
  ),
  getJson('https://api.elevenlabs.io/v1/shared-voices?page_size=100&language=tr&gender=female').catch(
    (error) => {
      console.error('Kadın kütüphane sesleri alınamadı:', error.message);
      return { voices: [] };
    },
  ),
]);

const ownVoices = (own.voices ?? []).map((voice) => normalise(voice, 'account'));
const maleVoices = dedupe([
  ...ownVoices.filter((voice) => voice.gender === 'male' && hasTurkish({ labels: { language: voice.language } })),
  ...(sharedMale.voices ?? []).map((voice) => normalise(voice, 'shared')),
]).sort((a, b) => b.score - a.score);
const femaleVoices = dedupe([
  ...ownVoices.filter((voice) => voice.gender === 'female' && hasTurkish({ labels: { language: voice.language } })),
  ...(sharedFemale.voices ?? []).map((voice) => normalise(voice, 'shared')),
]).sort((a, b) => b.score - a.score);
const otherFemale = ownVoices
  .filter((voice) => voice.gender === 'female' && !hasTurkish({ labels: { language: voice.language } }))
  .sort((a, b) => b.score - a.score);

console.log('\nErkek adaylar (ilk 8):');
for (const voice of maleVoices.slice(0, 8)) {
  console.log(`  ${voice.score.toString().padStart(3)} | ${voice.id} | ${voice.name} | ${voice.category ?? '-'} | ${voice.accent ?? '-'}`);
}
console.log('\nKadın adaylar (ilk 8):');
for (const voice of femaleVoices.slice(0, 8)) {
  console.log(`  ${voice.score.toString().padStart(3)} | ${voice.id} | ${voice.name} | ${voice.category ?? '-'} | ${voice.accent ?? '-'}`);
}
if (!femaleVoices.length && otherFemale.length) {
  console.log('\nTürkçe etiketli kadın ses yok. Hesaptaki premade kadın sesler (model language_code=tr ile denenebilir):');
  for (const voice of otherFemale.slice(0, 8)) {
    console.log(`  ${voice.id} | ${voice.name}`);
  }
}

if (apply && maleVoices[0] && femaleVoices[0]) {
  const current = JSON.parse(fs.readFileSync(VOICES_FILE, 'utf8'));
  current.selected.erkek = {
    provider: 'elevenlabs',
    id: maleVoices[0].id,
    name: maleVoices[0].name,
    note: 'discover-elevenlabs-voices.mjs tarafından seçildi.',
  };
  current.selected.kadin = {
    provider: 'elevenlabs',
    id: femaleVoices[0].id,
    name: femaleVoices[0].name,
    note: 'discover-elevenlabs-voices.mjs tarafından seçildi.',
  };
  current.generatedAt = new Date().toISOString();
  fs.writeFileSync(VOICES_FILE, `${JSON.stringify(current, null, 2)}\n`, 'utf8');
  console.log('\nvoices.json güncellendi.');
} else if (apply) {
  console.log('\nUygun aday bulunamadığı için voices.json değiştirilmedi.');
}
