/**
 * Anlatım metnini kelime kelime zaman çizelgesine böler.
 * Ses kaydındaki sahne süresi kullanılır; hece sayısı ve noktalama
 * duraklamalarına göre kelime başlangıç/bitiş anları hesaplanır.
 * Bu sayede ekrandaki animasyonlar ve altyazı konuşmayla senkron ilerler.
 */

const VOWELS = new Set(['a', 'e', 'ı', 'i', 'o', 'ö', 'u', 'ü', 'â', 'î', 'û']);
const VOWELS_ASCII = new Set(['a', 'e', 'i', 'o', 'u']);

export function cleanWord(value) {
  return String(value ?? '')
    .toLocaleLowerCase('tr')
    .replace(/[^a-z0-9çğıöşüâîû]/g, '');
}

export function rawLower(value) {
  return String(value ?? '').toLocaleLowerCase('tr');
}

function syllableCount(word) {
  let count = 0;
  let prevVowel = false;
  for (const ch of rawLower(word)) {
    const isVowel = VOWELS.has(ch) || VOWELS_ASCII.has(ch);
    if (isVowel && !prevVowel) count += 1;
    prevVowel = isVowel;
  }
  if (/[0-9]/.test(word)) count = Math.max(count, 1) + (word.match(/[0-9]/g)?.length ?? 0) * 0.6;
  return Math.max(1, count);
}

function pauseAfter(token) {
  const tail = token.replace(/[)"'”’»]/g, '');
  if (/(\.\.\.|…)$/.test(tail)) return 0.34;
  if (/[.!?]$/.test(tail)) return 0.3;
  if (/[;:]$/.test(tail)) return 0.17;
  if (/[,]$/.test(tail)) return 0.13;
  return 0;
}

const timelineCache = new Map();

/**
 * @param {string} narration
 * @param {number} duration sahne ses süresi (sn)
 */
export function buildWordTimeline(narration, duration) {
  const key = `${duration.toFixed(3)}|${narration}`;
  const cached = timelineCache.get(key);
  if (cached) return cached;

  const tokens = String(narration ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!tokens.length) {
    const empty = { words: [], chunks: [], total: duration };
    timelineCache.set(key, empty);
    return empty;
  }

  const items = tokens.map((token) => {
    const clean = cleanWord(token);
    const weight = 0.55 + syllableCount(clean || token) * 0.62;
    return { text: token, clean, weight, pause: pauseAfter(token) };
  });

  const speechTotal = items.reduce((sum, it) => sum + it.weight, 0);
  const pauseTotal = items.reduce((sum, it) => sum + it.pause, 0);
  const lead = 0.1;
  const usable = Math.max(0.5, duration - lead - 0.08);
  const scale = usable / Math.max(0.001, speechTotal + pauseTotal);

  let cursor = lead;
  const words = items.map((it, index) => {
    const start = cursor;
    const end = start + it.weight * scale;
    cursor = end + it.pause * scale;
    const clean = it.clean || `w${index}`;
    return { index, text: it.text, clean, start, end };
  });

  // Altyazı parçaları: satır başına en fazla ~5 kelime / ~42 karakter.
  const chunks = [];
  let current = [];
  let chars = 0;
  const flush = () => {
    if (!current.length) return;
    chunks.push({
      words: current,
      start: current[0].start,
      end: current[current.length - 1].end,
      text: current.map((w) => w.text).join(' '),
    });
    current = [];
    chars = 0;
  };
  for (const word of words) {
    const nextLen = chars + (current.length ? 1 : 0) + word.text.length;
    if (current.length >= 5 || (current.length && nextLen > 44)) flush();
    current.push(word);
    chars += (current.length > 1 ? 1 : 0) + word.text.length;
    if (/[.!?:;]$/.test(word.text) && current.length >= 3) flush();
  }
  flush();

  const timeline = { words, chunks, total: duration };
  timelineCache.set(key, timeline);
  return timeline;
}

function tokenMatches(wordClean, phraseToken) {
  if (!wordClean || !phraseToken) return false;
  if (wordClean === phraseToken) return true;
  if (phraseToken.length >= 4 && wordClean.startsWith(phraseToken)) return true;
  if (wordClean.length >= 5 && phraseToken.startsWith(wordClean)) return true;
  // Türkçe ekler: "enzimlerin" ~ "enzim", "hücrelerin" ~ "hücre"
  if (phraseToken.length >= 5 && wordClean.length >= 5) {
    const stem = phraseToken.slice(0, Math.max(4, phraseToken.length - 2));
    if (wordClean.startsWith(stem)) return true;
  }
  return false;
}

/** Anlatımda bir ifadenin geçtiği anı bulur (kelime dizisi eşleşmesi). */
export function findPhraseTime(words, phrase) {
  const tokens = String(phrase ?? '')
    .split(/\s+/)
    .map(cleanWord)
    .filter((t) => t.length >= 2);
  if (!tokens.length || !words?.length) return null;
  for (let i = 0; i < words.length; i += 1) {
    if (!tokenMatches(words[i].clean, tokens[0])) continue;
    let wi = i;
    let matched = true;
    for (let ti = 1; ti < tokens.length && matched; ti += 1) {
      let found = -1;
      for (let k = wi + 1; k < Math.min(words.length, wi + 4); k += 1) {
        if (tokenMatches(words[k].clean, tokens[ti])) {
          found = k;
          break;
        }
      }
      if (found < 0) matched = false;
      else wi = found;
    }
    if (matched) return { start: words[i].start, end: words[wi].end, wordIndex: i };
  }
  return null;
}

/** Bir ifadenin en iyi (tam eşleşme öncelikli) zamanını döndürür. */
export function findTermTimes(words, terms) {
  return (terms ?? []).map((term, i) => {
    const hit = findPhraseTime(words, term);
    return { term, start: hit ? hit.start : 0.25 + i * 0.22, matched: Boolean(hit) };
  });
}

/** Başlık kelimeleri için konuşmaya hizalı giriş anları. */
export function findTitleWordTimes(words, titleWords) {
  let searchFrom = 0;
  return titleWords.map((word, i) => {
    const clean = cleanWord(word);
    let hit = null;
    if (clean.length >= 3) {
      for (let k = searchFrom; k < words.length; k += 1) {
        if (tokenMatches(words[k].clean, clean)) {
          hit = words[k].start;
          searchFrom = k;
          break;
        }
      }
      if (hit === null) {
        for (let k = 0; k < searchFrom; k += 1) {
          if (tokenMatches(words[k].clean, clean)) {
            hit = words[k].start;
            break;
          }
        }
      }
    }
    return hit ?? 0.12 + i * 0.085;
  });
}
