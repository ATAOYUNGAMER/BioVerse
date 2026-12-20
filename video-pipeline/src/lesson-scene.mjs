/**
 * 9. sınıf konu videoları için sinematik sahne çizici (1280 × 720).
 * Anlatım metni, ses süresine göre kelime kelime zamanlanır; başlık, görsel
 * şemalar, anahtar kavramlar, altyazı ve soru kartları konuşmayla senkron
 * hareket eder. Hem sitedeki oynatıcı (tarayıcı Canvas) hem MP4 hattı
 * (@napi-rs/canvas) bu modülü kullanır.
 */
import {
  paletteFor,
  clamp01,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  pulse,
  rgba,
  text,
  measure,
  clipText,
  wrapText,
  fitText,
  panel,
  fillRR,
  circle,
  line,
  checkMark,
  linGrad,
  radGrad,
} from './lesson-kit.mjs';
import { VISUALS } from './lesson-visuals.mjs';

const W = 1280;
const H = 720;
const STAGE = { x: 64, y: 166, w: 1152, h: 396 };

const KIND_LABELS = {
  hook: 'GİRİŞ',
  daily: 'GÜNLÜK YAŞAM',
  core: 'ÇEKİRDEK BİLGİ',
  visual: 'GÖRSEL ANLATIM',
  quiz: 'MİNİ SORU',
  fact: 'BİLİYOR MUYDUN?',
  summary: 'ÖZET',
};

/* ------------------------------------------------------------------ */
/* Kelime zaman çizelgesi                                              */
/* ------------------------------------------------------------------ */

const VOWELS = new Set(['a', 'e', 'ı', 'i', 'o', 'ö', 'u', 'ü', 'â', 'î', 'û']);
const rawLower = (v) => String(v ?? '').toLocaleLowerCase('tr');

export function cleanWord(value) {
  return rawLower(value).replace(/[^a-z0-9çğıöşüâîû]/g, '');
}

function syllableCount(word) {
  let count = 0;
  let prevVowel = false;
  for (const ch of rawLower(word)) {
    const isVowel = VOWELS.has(ch);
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

export function buildWordTimeline(narration, duration) {
  const safeDuration = Math.max(0.8, Number(duration) || 8);
  const key = `${safeDuration.toFixed(3)}|${narration ?? ''}`;
  const cached = timelineCache.get(key);
  if (cached) return cached;

  const tokens = String(narration ?? '').trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) {
    const empty = { words: [], chunks: [], total: safeDuration };
    timelineCache.set(key, empty);
    return empty;
  }
  const items = tokens.map((token) => ({
    text: token,
    clean: cleanWord(token),
    weight: 0.55 + syllableCount(token) * 0.62,
    pause: pauseAfter(token),
  }));
  const speechTotal = items.reduce((s, it) => s + it.weight, 0);
  const pauseTotal = items.reduce((s, it) => s + it.pause, 0);
  const lead = 0.1;
  const usable = Math.max(0.5, safeDuration - lead - 0.08);
  const scale = usable / Math.max(0.001, speechTotal + pauseTotal);
  let cursor = lead;
  const words = items.map((it, index) => {
    const start = cursor;
    const end = start + it.weight * scale;
    cursor = end + it.pause * scale;
    return { index, text: it.text, clean: it.clean || `w${index}`, start, end };
  });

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
  const timeline = { words, chunks, total: safeDuration };
  timelineCache.set(key, timeline);
  return timeline;
}

function tokenMatches(wordClean, phraseToken) {
  if (!wordClean || !phraseToken) return false;
  if (wordClean === phraseToken) return true;
  if (phraseToken.length >= 4 && wordClean.startsWith(phraseToken)) return true;
  if (wordClean.length >= 5 && phraseToken.startsWith(wordClean)) return true;
  if (phraseToken.length >= 5 && wordClean.length >= 5) {
    const stem = phraseToken.slice(0, Math.max(4, phraseToken.length - 2));
    if (wordClean.startsWith(stem)) return true;
  }
  return false;
}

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

/** Anlatımda geçen ifadenin başlangıç anı; bulunamazsa yedek süre. */
function atTime(words, phrase, fallback, duration) {
  const hit = findPhraseTime(words, phrase);
  if (!hit) return fallback;
  return Math.min(Math.max(0.05, hit.start), Math.max(1, duration - 0.35));
}

function termTimes(words, terms) {
  return (terms ?? []).slice(0, 5).map((term, i) => {
    const hit = findPhraseTime(words, term);
    return hit ? hit.start : Math.min(0.3 + i * 0.28, 2.4);
  });
}

/* ------------------------------------------------------------------ */
/* Arka plan                                                           */
/* ------------------------------------------------------------------ */

function drawBackdrop(ctx, t, pal) {
  ctx.fillStyle = linGrad(ctx, 0, 0, W, H, [
    [0, '#050d18'],
    [0.55, '#0a1626'],
    [1, '#040a13'],
  ]);
  ctx.fillRect(0, 0, W, H);

  const ax1 = 230 + 90 * Math.sin(t * 0.24);
  const ay1 = 150 + 60 * Math.cos(t * 0.21);
  ctx.fillStyle = radGrad(ctx, ax1, ay1, 0, ax1, ay1, 430, [
    [0, rgba(pal.from, 0.34)],
    [1, rgba(pal.from, 0)],
  ]);
  ctx.fillRect(0, 0, W, H);
  const ax2 = 1040 + 80 * Math.sin(t * 0.19 + 1.4);
  const ay2 = 590 + 55 * Math.cos(t * 0.17 + 0.5);
  ctx.fillStyle = radGrad(ctx, ax2, ay2, 0, ax2, ay2, 460, [
    [0, rgba(pal.to, 0.24)],
    [1, rgba(pal.to, 0)],
  ]);
  ctx.fillRect(0, 0, W, H);

  // büyük yavaş dönen yörünge halkaları
  circle(ctx, 1180, 40, 260 + 12 * Math.sin(t * 0.4), {
    stroke: rgba(pal.to, 0.12),
    lw: 2,
    dash: [14, 22],
    dashOffset: t * 18,
  });
  circle(ctx, 60, 700, 210 + 10 * Math.cos(t * 0.35), {
    stroke: rgba(pal.soft, 0.09),
    lw: 2,
    dash: [8, 20],
    dashOffset: -t * 14,
  });

  // ince ızgara
  ctx.save();
  ctx.strokeStyle = 'rgba(226,232,240,0.045)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  const shift = (t * 6) % 48;
  for (let x = -48 + shift; x <= W; x += 48) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
  }
  for (let y = 0; y <= H; y += 48) {
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
  }
  ctx.stroke();
  ctx.restore();

  // süzülen parçacıklar
  for (let i = 0; i < 28; i += 1) {
    const baseX = (i * 173.3) % W;
    const baseY = (i * 97.7) % H;
    const px = (baseX + t * (7 + (i % 5) * 4)) % (W + 40) - 20;
    const py = baseY + Math.sin(t * 0.7 + i * 1.3) * 16;
    const r = 1.4 + (i % 3) * 0.9;
    circle(ctx, px, py, r, {
      fill: i % 4 === 0 ? pal.soft : pal.to,
      alpha: 0.1 + 0.24 * pulse(t, 1.1, i * 0.7),
    });
  }

  // gezinen ışık bandı
  const scanY = ((t * 64) % 880) - 110;
  ctx.fillStyle = linGrad(ctx, 0, scanY, 0, scanY + 120, [
    [0, rgba(pal.to, 0)],
    [0.5, rgba(pal.to, 0.07)],
    [1, rgba(pal.to, 0)],
  ]);
  ctx.fillRect(0, scanY, W, 120);

  // köşe karartmaları
  ctx.fillStyle = linGrad(ctx, 0, 0, 0, 110, [
    [0, 'rgba(2,6,12,0.5)'],
    [1, 'rgba(2,6,12,0)'],
  ]);
  ctx.fillRect(0, 0, W, 110);
  ctx.fillStyle = linGrad(ctx, 0, H - 110, 0, H, [
    [0, 'rgba(2,6,12,0)'],
    [1, 'rgba(2,6,12,0.5)'],
  ]);
  ctx.fillRect(0, H - 110, W, 110);
}

/* ------------------------------------------------------------------ */
/* Üst bilgi                                                           */
/* ------------------------------------------------------------------ */

function drawHeader(ctx, { scene, sceneIndex, sceneCount, lessonTitle, pal }) {
  const label = KIND_LABELS[scene.kind] ?? 'DERS';
  const bw = measure(ctx, label, 13, 700) + 30;
  fillRR(ctx, 64, 20, bw, 28, 14, rgba(pal.from, 0.32));
  ctx.save();
  ctx.strokeStyle = rgba(pal.to, 0.6);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(64 + 14, 34, 13.5, Math.PI * 0.5, Math.PI * 1.5);
  ctx.lineTo(64 + bw - 14, 20.5);
  ctx.arc(64 + bw - 14, 34, 13.5, Math.PI * 1.5, Math.PI * 0.5);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  text(ctx, label, 64 + bw / 2, 39, { size: 13, weight: 700, color: pal.soft, align: 'center' });
  ctx.save();
  ctx.font = `500 15px "Segoe UI", Arial, sans-serif`;
  const titleStr = clipText(ctx, lessonTitle ?? '', 600);
  ctx.restore();
  text(ctx, titleStr, 64 + bw + 14, 39, { size: 15, weight: 500, color: '#8fa3b8' });

  const dotGap = 6;
  const widths = Array.from({ length: sceneCount }, (_, i) => (i === sceneIndex ? 22 : 8));
  const total = widths.reduce((a, b) => a + b, 0) + dotGap * Math.max(0, sceneCount - 1);
  let dx = 1216 - total;
  widths.forEach((w, i) => {
    fillRR(ctx, dx, 30, w, 8, 4, rgba(pal.to, i === sceneIndex ? 1 : i < sceneIndex ? 0.6 : 0.28));
    dx += w + dotGap;
  });
  text(ctx, `SAHNE ${sceneIndex + 1} / ${sceneCount}`, 1216 - total - 14, 39, {
    size: 12,
    weight: 600,
    color: '#64748b',
    align: 'right',
  });
}

/* ------------------------------------------------------------------ */
/* Kinetik başlık + alt başlık                                         */
/* ------------------------------------------------------------------ */

function drawTitle(ctx, { title, words, localT, pal, dur }) {
  const tokens = String(title ?? '').split(/\s+/).filter(Boolean);
  let size = 42;
  let total = measure(ctx, tokens.join(' '), size, 700);
  if (total > 1090) {
    size = Math.max(27, Math.floor((size * 1090) / total));
  }
  // başlık kelimelerinin konuşmadaki anları
  let searchFrom = 0;
  const times = tokens.map((tok, i) => {
    const clean = cleanWord(tok);
    if (clean.length >= 3) {
      for (let k = searchFrom; k < words.length; k += 1) {
        if (tokenMatches(words[k].clean, clean)) {
          searchFrom = k;
          return words[k].start;
        }
      }
    }
    return Math.min(0.1 + i * 0.075, Math.max(0.1, dur * 0.12));
  });
  let x = 64;
  let lastEnd = 0.4;
  tokens.forEach((tok, i) => {
    const w = measure(ctx, tok, size, 700);
    const space = measure(ctx, ' ', size, 700);
    const tm = times[i];
    const appear = localT - tm;
    const a = clamp01(appear / 0.2);
    if (a > 0.004) {
      const k = easeOutBack(clamp01(appear / 0.42));
      const active = localT >= tm && localT < tm + 0.55;
      const sc = (0.86 + 0.14 * k) * (active ? 1.045 : 1);
      ctx.save();
      ctx.globalAlpha *= a;
      ctx.translate(x + w / 2, 106 + (1 - k) * 22);
      ctx.scale(sc, sc);
      ctx.font = `700 ${size}px ${FONT_STACK}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      if (active) {
        ctx.shadowColor = pal.to;
        ctx.shadowBlur = 18;
      }
      ctx.fillStyle = active ? pal.soft : '#ffffff';
      ctx.fillText(tok, 0, 0);
      ctx.restore();
      if (active) {
        const u = clamp01((localT - tm) / 0.55);
        const uw = w * easeOutCubic(Math.min(1, u * 3));
        fillRR(ctx, x + (w - uw) / 2, 114, uw, 4, 2, rgba(pal.to, 1 - u * 0.5));
      }
    }
    x += w + space;
    lastEnd = Math.max(lastEnd, tm + 0.55);
  });
  return lastEnd;
}

const FONT_STACK = '"Segoe UI", "Inter", "Trebuchet MS", Arial, sans-serif';

function drawTakeaway(ctx, { takeaway, localT, revealAt, pal }) {
  if (!takeaway) return;
  const a = clamp01((localT - revealAt) / 0.4);
  if (a <= 0.004) return;
  const str = clipTextMeasure(ctx, takeaway, 1060, 18, 500);
  const w = measure(ctx, str, 18, 500);
  const wipe = easeOutCubic(a);
  fillRR(ctx, 64, 130, 22 * wipe + 4, 4, 2, pal.to, a);
  ctx.save();
  ctx.beginPath();
  ctx.rect(100, 122, (w + 12) * wipe, 36);
  ctx.clip();
  text(ctx, str, 100, 148, { size: 18, weight: 500, color: '#a9bbd0' });
  ctx.restore();
}

function clipTextMeasure(ctx, str, maxW, size, weight) {
  if (measure(ctx, str, size, weight) <= maxW) return str;
  let out = String(str);
  while (out.length > 1 && measure(ctx, `${out}…`, size, weight) > maxW) out = out.slice(0, -1);
  return `${out.trim()}…`;
}

/* ------------------------------------------------------------------ */
/* Görsel alanı                                                        */
/* ------------------------------------------------------------------ */

function drawVisual(ctx, { scene, localT, p, dur, words, pal, accent }) {
  const fn = VISUALS[scene.visual] ?? VISUALS.timeline;
  ctx.save();
  ctx.translate(STAGE.x, STAGE.y);
  // sahne boyunca hafif kamera itişi
  const zoom = 1 + 0.014 * easeOutCubic(p);
  ctx.translate(STAGE.w / 2, STAGE.h / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-STAGE.w / 2 + Math.sin(localT * 0.35) * 4, -STAGE.h / 2 + Math.cos(localT * 0.3) * 3);
  // görsel için yumuşak zemin paneli
  fillRR(ctx, -12, -10, STAGE.w + 24, STAGE.h + 20, 26, 'rgba(8,20,36,0.34)');
  ctx.save();
  ctx.strokeStyle = 'rgba(148,163,184,0.13)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(-12, -10, STAGE.w + 24, STAGE.h + 20, 26) : ctx.rect(-12, -10, STAGE.w + 24, STAGE.h + 20);
  ctx.stroke();
  ctx.restore();
  fn(ctx, {
    t: localT,
    localT,
    p,
    dur,
    words,
    pal,
    accent,
    at: (phrase, fallback) => atTime(words, phrase, fallback, dur),
  });
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* Anahtar kavram çipleri                                              */
/* ------------------------------------------------------------------ */

function drawTerms(ctx, { terms, words, localT, pal }) {
  if (!Array.isArray(terms) || !terms.length) return;
  const times = termTimes(words, terms);
  let x = 64;
  terms.slice(0, 5).forEach((term, i) => {
    const w = measure(ctx, term, 14, 600) + 34;
    if (x + w > 1216) return;
    const tm = times[i];
    const a = easeOutCubic(clamp01((localT - tm) / 0.35));
    if (a > 0.004) {
      const active = localT >= tm && localT < tm + 1.25;
      const y = 574 + Math.sin(localT * 2 + i * 1.1) * 2 + (1 - a) * 14;
      ctx.save();
      ctx.globalAlpha *= a;
      fillRR(ctx, x, y, w, 32, 16, active ? rgba(pal.from, 0.45) : 'rgba(255,255,255,0.055)');
      ctx.strokeStyle = active ? rgba(pal.to, 0.9) : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = active ? 1.8 : 1;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, y, w, 32, 16) : ctx.rect(x, y, w, 32);
      ctx.stroke();
      if (active) circle(ctx, x + 15, y + 16, 3.5 + 1.2 * pulse(localT, 4), { fill: pal.to });
      text(ctx, term, x + (active ? 25 : 17), y + 21, {
        size: 14,
        weight: 600,
        color: active ? '#ffffff' : '#c3d0df',
      });
      ctx.restore();
    }
    x += w + 10;
  });
}

/* ------------------------------------------------------------------ */
/* Karaoke altyazı                                                     */
/* ------------------------------------------------------------------ */

function drawCaptions(ctx, { timeline, localT, pal }) {
  const { chunks } = timeline;
  if (!chunks.length) return;
  let chunk = null;
  for (const c of chunks) {
    if (localT >= c.start - 0.14 && localT <= c.end + 0.32) {
      chunk = c;
      break;
    }
  }
  if (!chunk) {
    for (let i = chunks.length - 1; i >= 0; i -= 1) {
      if (chunks[i].start <= localT && localT - chunks[i].end < 0.45) {
        chunk = chunks[i];
        break;
      }
    }
  }
  if (!chunk) return;
  const size = 22;
  const weight = 600;
  const space = measure(ctx, ' ', size, weight);
  const widths = chunk.words.map((w) => measure(ctx, w.text, size, weight));
  const totalW = widths.reduce((a, b) => a + b, 0) + space * (chunk.words.length - 1);
  const padX = 26;
  const appear = easeOutCubic(clamp01((localT - (chunk.start - 0.12)) / 0.22));
  const boxW = totalW + padX * 2 + (chunk.words.length - 1) * 0;
  const bx = 640 - boxW / 2;
  const by = 608 + (1 - appear) * 8;
  ctx.save();
  ctx.globalAlpha *= appear;
  fillRR(ctx, bx, by, boxW, 50, 16, 'rgba(4,12,22,0.82)');
  ctx.strokeStyle = rgba(pal.to, 0.22);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(bx, by, boxW, 50, 16) : ctx.rect(bx, by, boxW, 50);
  ctx.stroke();
  let x = bx + padX;
  chunk.words.forEach((w, i) => {
    const spoken = localT >= w.start;
    const current = localT >= w.start && localT < w.end + 0.08;
    text(ctx, w.text, x, by + 33, {
      size,
      weight,
      color: current ? '#ffffff' : spoken ? '#eaf2fb' : 'rgba(203,213,225,0.42)',
    });
    if (current) {
      const u = clamp01((localT - w.start) / Math.max(0.12, w.end - w.start));
      fillRR(ctx, x, by + 39, widths[i] * u, 3, 1.5, pal.to);
    }
    x += widths[i] + space;
  });
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* Mini soru kartı                                                     */
/* ------------------------------------------------------------------ */

function drawQuiz(ctx, { scene, localT, p, dur, words, pal }) {
  const quiz = scene.quiz;
  if (!quiz) return;
  const cardX = 96;
  const cardY = 170;
  const cardW = 1088;
  const cardH = 418;
  const k = easeOutBack(clamp01((localT - 0.05) / 0.45));
  const a = clamp01((localT - 0.05) / 0.25);
  const revealT = atTime(words, quiz.options[quiz.correctIndex] ?? '', atTime(words, 'doğru', dur * 0.62, dur), dur);
  const revealed = localT >= revealT;
  const revU = clamp01((localT - revealT) / 0.5);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.translate(640, cardY + cardH / 2);
  ctx.scale(0.94 + 0.06 * k, 0.94 + 0.06 * k);
  ctx.translate(-640, -(cardY + cardH / 2));
  panel(ctx, cardX, cardY, cardW, cardH, {
    r: 24,
    fill: 'rgba(9,20,36,0.88)',
    stroke: rgba(pal.to, 0.4),
    lw: 1.6,
    glow: revealed ? rgba('#34d399', 0.35) : null,
    glowBlur: 30,
  });
  // üst şerit
  fillRR(ctx, cardX + 36, cardY + 22, 6, 18, 3, rgba('#fde047', 0.5 + 0.5 * pulse(localT, 3)));
  text(ctx, 'MİNİ KONTROL', cardX + 52, cardY + 37, { size: 14, weight: 700, color: '#fde047' });
  text(ctx, revealed ? 'CEVAP AÇIKLANDI' : 'CEVABI DÜŞÜN', cardX + cardW - 36, cardY + 37, {
    size: 13,
    weight: 700,
    color: revealed ? '#6ee7b7' : 'rgba(203,213,225,0.65)',
    align: 'right',
  });

  // soru: kelime kelime
  const size = 30;
  const lines = wrapText(ctx, quiz.question, cardW - 72, size, 700, 2);
  let wordCursor = 0;
  const qWords = String(quiz.question).split(/\s+/).filter(Boolean);
  lines.forEach((lnLine, li) => {
    const toks = lnLine.split(/\s+/).filter(Boolean);
    const fullW = measure(ctx, toks.join(' '), size, 700);
    let lx = cardX + (cardW - fullW) / 2;
    toks.forEach((tok) => {
      const w = measure(ctx, tok, size, 700);
      const clean = cleanWord(tok);
      let hitIdx = -1;
      for (let j = wordCursor; j < Math.min(words.length, wordCursor + 6); j += 1) {
        if (tokenMatches(words[j].clean, clean)) {
          hitIdx = j;
          break;
        }
      }
      let tm;
      if (hitIdx >= 0) {
        tm = words[hitIdx].start;
        wordCursor = hitIdx + 1;
      } else {
        tm = 0.18 + qWords.indexOf(tok) * 0.06;
      }
      const ap = easeOutBack(clamp01((localT - tm) / 0.4));
      const aa = clamp01((localT - tm) / 0.2);
      if (aa > 0.004) {
        ctx.save();
        ctx.globalAlpha *= aa;
        text(ctx, tok, lx, cardY + 86 + li * 36 + (1 - ap) * 14, {
          size,
          weight: 700,
          color: localT >= tm && localT < tm + 0.5 ? pal.soft : '#ffffff',
        });
        ctx.restore();
      }
      lx += w + measure(ctx, ' ', size, 700);
    });
  });

  // seçenekler
  const optionsTop = cardY + (lines.length > 1 ? 150 : 132);
  const colW = (cardW - 72 - 24) / 2;
  quiz.options.slice(0, 4).forEach((opt, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const ox = cardX + 36 + col * (colW + 24);
    const oy = optionsTop + row * 82;
    const tm = 0.4 + i * 0.16;
    const ap = clamp01((localT - tm) / 0.35);
    const isCorrect = revealed && i === quiz.correctIndex;
    const dim = revealed && i !== quiz.correctIndex;
    if (ap <= 0.004) return;
    ctx.save();
    ctx.globalAlpha *= ap * (dim ? 0.42 : 1);
    const lift = isCorrect ? 1 + 0.025 * Math.sin(localT * 6) : dim ? 0.975 : 1;
    ctx.translate(ox + colW / 2, oy + 36 + (1 - easeOutCubic(ap)) * 22);
    ctx.scale(lift, lift);
    ctx.translate(-(ox + colW / 2), -(oy + 36));
    panel(ctx, ox, oy, colW, 72, {
      r: 16,
      fill: isCorrect ? rgba('#10b981', 0.24 + 0.08 * pulse(localT, 5)) : 'rgba(255,255,255,0.045)',
      stroke: isCorrect ? '#34d399' : 'rgba(148,163,184,0.28)',
      lw: isCorrect ? 2.6 : 1.4,
      glow: isCorrect ? '#34d399' : null,
      glowBlur: 24,
    });
    circle(ctx, ox + 38, oy + 36, 17, {
      fill: isCorrect ? '#34d399' : 'rgba(148,163,184,0.22)',
    });
    text(ctx, String.fromCharCode(65 + i), ox + 38, oy + 42, {
      size: 17,
      weight: 700,
      color: isCorrect ? '#04231b' : '#e2e8f0',
      align: 'center',
    });
    ctx.save();
    ctx.font = `600 19px ${FONT_STACK}`;
    const label = clipText(ctx, opt, colW - 110);
    ctx.restore();
    text(ctx, label, ox + 68, oy + 42, {
      size: 19,
      weight: 600,
      color: isCorrect ? '#d1fae5' : '#dbe6f2',
    });
    if (isCorrect) {
      checkMark(ctx, ox + colW - 34, oy + 36, 22, '#6ee7b7', revU, 3.2);
      for (let s = 0; s < 7; s += 1) {
        const ang = (s / 7) * Math.PI * 2 + localT * 1.4;
        const rr = 34 + 22 * pulse(localT, 2.4, s);
        circle(ctx, ox + colW - 34 + Math.cos(ang) * rr, oy + 36 + Math.sin(ang) * rr * 0.7, 2.4, {
          fill: '#6ee7b7',
          alpha: 0.5 * Math.sin(Math.PI * revU),
        });
      }
    }
    ctx.restore();
  });

  // açıklama
  const exA = clamp01((localT - revealT - 0.1) / 0.45);
  const exLines = wrapText(ctx, quiz.explanation ?? '', cardW - 72, 17, 500, 2);
  exLines.forEach((exLine, i) => {
    text(ctx, exLine, cardX + cardW / 2, cardY + 324 + i * 24, {
      size: 17,
      weight: 500,
      color: '#b6c6d8',
      align: 'center',
      alpha: 0.3 + 0.7 * exA,
    });
  });

  // durum + geri sayım
  const status = revealed
    ? `Doğru cevap: ${String.fromCharCode(65 + quiz.correctIndex)}) ${quiz.options[quiz.correctIndex] ?? ''}`
    : 'Cevabı düşün…';
  text(ctx, clipTextMeasure(ctx, status, 600, 17, 600), cardX + 36, cardY + cardH - 28, {
    size: 17,
    weight: 600,
    color: revealed ? '#6ee7b7' : 'rgba(203,213,225,0.8)',
  });
  const barX = cardX + cardW - 336;
  const barY = cardY + cardH - 36;
  fillRR(ctx, barX, barY, 300, 8, 4, 'rgba(255,255,255,0.1)');
  fillRR(ctx, barX, barY, 300 * clamp01(localT / Math.max(0.1, revealT)), 8, 4, revealed ? '#34d399' : '#fbbf24');
  if (!revealed) {
    circle(ctx, barX + 300 * clamp01(localT / Math.max(0.1, revealT)), barY + 4, 6 + 2 * pulse(localT, 5), {
      fill: '#fde047',
      alpha: 0.7,
    });
  }
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* Alt şerit: ilerleme + künye                                         */
/* ------------------------------------------------------------------ */

function drawFooter(ctx, { localT, sceneDuration, sceneIndex, sceneCount, pal, dur }) {
  const p = clamp01(localT / Math.max(0.5, sceneDuration));
  const x = 64;
  const w = 1152;
  fillRR(ctx, x, 682, w, 6, 3, 'rgba(255,255,255,0.09)');
  const fw = w * p;
  if (fw > 2) {
    ctx.save();
    rrFill(this, ctx, x, 682, fw, 6, 3, linGrad(ctx, x, 0, x + w, 0, [
      [0, pal.from],
      [1, pal.to],
    ]));
    ctx.restore();
    circle(ctx, x + fw, 685, 8 + 3 * pulse(localT, 4), { fill: rgba(pal.to, 0.22) });
    circle(ctx, x + fw, 685, 4.5, { fill: '#f8fafc', glow: pal.to, glowBlur: 14 });
  }
  text(ctx, 'BİOVERSE · 9. SINIF BİYOLOJİ', 64, 708, { size: 12, weight: 600, color: '#5c738a' });
  text(ctx, `${sceneIndex + 1} / ${sceneCount}`, 1216, 708, { size: 12, weight: 600, color: '#5c738a', align: 'right' });
}

function rrFill(_, ctx, x, y, w, h, r, fill) {
  ctx.save();
  ctx.beginPath();
  const rad = Math.min(r, w / 2, h / 2);
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* Sahne katmanı                                                       */
/* ------------------------------------------------------------------ */

function drawSceneLayer(ctx, cfg) {
  const { scene, localT, sceneDuration, sceneIndex, sceneCount, lessonTitle, accent, showSubtitles } = cfg;
  const pal = paletteFor(accent);
  const dur = Math.max(0.8, sceneDuration || 8);
  const p = clamp01(localT / dur);
  const timeline = buildWordTimeline(scene.narration, dur);
  const words = timeline.words;

  drawBackdrop(ctx, localT, pal);
  drawHeader(ctx, { scene, sceneIndex, sceneCount, lessonTitle, pal });
  const titleDone = drawTitle(ctx, { title: scene.title, words, localT, pal, dur });
  drawTakeaway(ctx, {
    takeaway: scene.takeaway,
    localT,
    revealAt: Math.min(titleDone, dur * 0.35) + 0.1,
    pal,
  });

  if (scene.quiz) {
    drawQuiz(ctx, { scene, localT, p, dur, words, pal });
  } else {
    drawVisual(ctx, { scene, localT, p, dur, words, pal, accent });
    drawTerms(ctx, { terms: scene.terms, words, localT, pal });
  }
  if (showSubtitles) drawCaptions(ctx, { timeline, localT, pal });
  drawFooter(ctx, { localT, sceneDuration: dur, sceneIndex, sceneCount, pal, dur });
}

/* ------------------------------------------------------------------ */
/* Dışa açılan kare çizici                                             */
/* ------------------------------------------------------------------ */

/**
 * Tek bir video karesi çizer. ctx ölçeği 1280×720 mantıksal uzayına kurulmuş olmalı.
 * @param {CanvasRenderingContext2D} ctx
 * @param {{
 *  scene: object, prevScene?: object|null, localT: number, sceneDuration: number,
 *  prevDuration?: number, sceneIndex: number, sceneCount: number,
 *  lessonTitle?: string, accent?: string, showSubtitles?: boolean
 * }} opts
 */
export function drawLessonFrame(ctx, opts) {
  const {
    scene,
    prevScene = null,
    localT = 0,
    sceneDuration = 8,
    prevDuration = 8,
    sceneIndex = 0,
    sceneCount = 1,
    lessonTitle = '',
    accent = 'aqua',
    showSubtitles = true,
  } = opts;
  if (!scene) {
    ctx.fillStyle = '#050d18';
    ctx.fillRect(0, 0, W, H);
    return;
  }
  const dur = Math.max(0.8, sceneDuration);
  const t = Math.min(Math.max(0, localT), dur);
  const pal = paletteFor(accent);
  const TRANSITION = 0.66;

  if (prevScene && prevScene.id !== scene.id && t < TRANSITION) {
    const prevDur = Math.max(0.8, prevDuration || 8);
    drawSceneLayer(ctx, {
      scene: prevScene,
      localT: prevDur,
      sceneDuration: prevDur,
      sceneIndex: Math.max(0, sceneIndex - 1),
      sceneCount,
      lessonTitle,
      accent,
      showSubtitles: false,
    });
    const wipe = easeInOutCubic(clamp01(t / (TRANSITION - 0.04)));
    // eski sahneyi hafifçe karart
    ctx.fillStyle = `rgba(3,8,15,${(0.5 * wipe).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
    const edge = -180 + wipe * (W + 360);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.max(0, edge + 120), 0);
    ctx.lineTo(Math.max(0, edge - 120), H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.clip();
    ctx.translate((1 - wipe) * -46, 0);
    drawSceneLayer(ctx, {
      scene,
      localT: t,
      sceneDuration: dur,
      sceneIndex,
      sceneCount,
      lessonTitle,
      accent,
      showSubtitles,
    });
    ctx.restore();
    // katmanlı geçiş kenarı: ışık şeridi
    const glowA = Math.sin(Math.PI * wipe);
    if (glowA > 0.01) {
      ctx.save();
      ctx.globalAlpha *= glowA;
      ctx.fillStyle = linGrad(ctx, edge - 150, 0, edge + 60, 0, [
        [0, rgba(pal.to, 0)],
        [0.7, rgba(pal.to, 0.22)],
        [1, rgba(pal.to, 0.55)],
      ]);
      ctx.beginPath();
      ctx.moveTo(edge - 60, 0);
      ctx.lineTo(edge + 120, 0);
      ctx.lineTo(edge - 120, H);
      ctx.lineTo(edge - 300, H);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = rgba(pal.soft, 0.95);
      ctx.lineWidth = 3;
      ctx.shadowColor = pal.to;
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.moveTo(edge + 120, 0);
      ctx.lineTo(edge - 120, H);
      ctx.stroke();
      ctx.restore();
    }
    return;
  }

  drawSceneLayer(ctx, {
    scene,
    localT: t,
    sceneDuration: dur,
    sceneIndex,
    sceneCount,
    lessonTitle,
    accent,
    showSubtitles,
  });
}

export const SCENE_SIZE = { width: W, height: H };
