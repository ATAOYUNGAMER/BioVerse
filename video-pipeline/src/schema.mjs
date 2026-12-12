/**
 * Topic schema validation for the Bioverse video pipeline.
 * A topic is a JSON file describing one lesson video: metadata plus an
 * ordered list of scenes. Every scene carries the exact Turkish narration
 * that will be synthesized, so audio and visuals never drift apart.
 */

/** @typedef {'intro' | 'concept' | 'comparison' | 'example' | 'summary'} SceneKind */
/** @typedef {'membrane' | 'osmosis' | 'cell' | 'dna' | 'graph'} DiagramKind */

/**
 * @typedef {Object} TopicScene
 * @property {string} id
 * @property {SceneKind} kind
 * @property {string} title
 * @property {string} [subtitle]
 * @property {string[]} [bullets]
 * @property {{ headers: string[], rows: string[][] }} [table]
 * @property {DiagramKind} [diagram]
 * @property {string} [question]
 * @property {string[]} [answerSteps]
 * @property {string} [note]
 * @property {string} narration  Exact Turkish sentence(s) sent to TTS.
 */

/**
 * @typedef {Object} Topic
 * @property {string} id
 * @property {string} title
 * @property {number} grade
 * @property {string} unit
 * @property {string[]} outcomes
 * @property {'tr-TR'} language
 * @property {string} [ttsVoice]
 * @property {'edge' | 'elevenlabs' | 'local'} [ttsProvider]
 * @property {TopicScene[]} scenes
 * @property {string} [closingQuestion]
 */

const SCENE_KINDS = new Set(['intro', 'concept', 'comparison', 'example', 'summary']);
const DIAGRAMS = new Set(['membrane', 'osmosis', 'cell', 'dna', 'graph']);
const TTS_PROVIDERS = new Set(['edge', 'elevenlabs', 'local']);

class TopicValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'TopicValidationError';
  }
}

function assertString(value, path, { optional = false, min = 1 } = {}) {
  if (value === undefined || value === null) {
    if (optional) return;
    throw new TopicValidationError(`Eksik alan: ${path} (metin bekleniyordu).`);
  }
  if (typeof value !== 'string' || value.trim().length < min) {
    throw new TopicValidationError(`${path} geçerli bir metin olmalıydı (en az ${min} karakter).`);
  }
}

function assertStringArray(value, path, { optional = false, minItems = 0 } = {}) {
  if (value === undefined || value === null) {
    if (optional) return;
    throw new TopicValidationError(`Eksik alan: ${path} (metin dizisi bekleniyordu).`);
  }
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string' || !item.trim())) {
    throw new TopicValidationError(`${path} yalnızca dolu metinlerden oluşan bir dizi olmalı.`);
  }
  if (value.length < minItems) {
    throw new TopicValidationError(`${path} en az ${minItems} öğe içermeli.`);
  }
}

/**
 * Validates a parsed topic JSON object.
 * @param {unknown} raw
 * @returns {Topic}
 */
export function validateTopic(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new TopicValidationError('Konu dosyası bir JSON nesnesi olmalı.');
  }
  const topic = /** @type {Topic} */ (raw);
  assertString(topic.id, 'id');
  if (!/^[a-z0-9-]+$/.test(topic.id)) {
    throw new TopicValidationError('id yalnızca küçük harf, rakam ve tire içerebilir (ör. hucre-zarindan-madde-gecisleri).');
  }
  assertString(topic.title, 'title');
  if (typeof topic.grade !== 'number' || !Number.isInteger(topic.grade) || topic.grade < 1 || topic.grade > 12) {
    throw new TopicValidationError('grade 1 ile 12 arasında bir tam sayı olmalı.');
  }
  assertString(topic.unit, 'unit');
  assertStringArray(topic.outcomes, 'outcomes');
  assertString(topic.language, 'language');
  if (!/^tr/i.test(topic.language)) {
    throw new TopicValidationError('language "tr-TR" olmalı: Türkçe seslendirme zorunludur.');
  }
  assertString(topic.ttsVoice, 'ttsVoice', { optional: true });
  if (topic.ttsProvider !== undefined && !TTS_PROVIDERS.has(topic.ttsProvider)) {
    throw new TopicValidationError('ttsProvider "edge", "elevenlabs" veya "local" olmalı.');
  }
  if (!Array.isArray(topic.scenes) || topic.scenes.length === 0) {
    throw new TopicValidationError('scenes boş olmayan bir dizi olmalı.');
  }
  const seen = new Set();
  topic.scenes.forEach((scene, idx) => {
    const path = `scenes[${idx}]`;
    if (!scene || typeof scene !== 'object') throw new TopicValidationError(`${path} bir nesne olmalı.`);
    assertString(scene.id, `${path}.id`);
    if (!/^[a-z0-9-]+$/.test(scene.id)) throw new TopicValidationError(`${path}.id küçük harf, rakam ve tireden oluşmalı.`);
    if (seen.has(scene.id)) throw new TopicValidationError(`Tekrarlanan sahne id: ${scene.id}`);
    seen.add(scene.id);
    if (!SCENE_KINDS.has(scene.kind)) throw new TopicValidationError(`${path}.kind geçersiz: ${scene.kind}`);
    assertString(scene.title, `${path}.title`);
    assertString(scene.narration, `${path}.narration`, { min: 10 });
    assertString(scene.subtitle, `${path}.subtitle`, { optional: true });
    assertStringArray(scene.bullets, `${path}.bullets`, { optional: true });
    assertStringArray(scene.answerSteps, `${path}.answerSteps`, { optional: true });
    assertString(scene.question, `${path}.question`, { optional: true });
    assertString(scene.note, `${path}.note`, { optional: true });
    if (scene.diagram !== undefined && !DIAGRAMS.has(scene.diagram)) {
      throw new TopicValidationError(`${path}.diagram geçersiz: ${scene.diagram}`);
    }
    if (scene.table !== undefined) {
      if (!Array.isArray(scene.table.headers) || !Array.isArray(scene.table.rows)) {
        throw new TopicValidationError(`${path}.table headers ve rows dizileri içermeli.`);
      }
      const width = scene.table.headers.length;
      if (width === 0 || scene.table.rows.some((row) => !Array.isArray(row) || row.length !== width)) {
        throw new TopicValidationError(`${path}.table satırları başlık sütun sayısıyla eşleşmeli.`);
      }
    }
  });
  assertString(topic.closingQuestion, 'closingQuestion', { optional: true });
  return topic;
}

export { TopicValidationError };
