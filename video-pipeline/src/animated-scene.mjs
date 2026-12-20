/**
 * 9. sınıf konu videoları için kare kare animasyonlu SVG sahne çizicisi.
 * Her kare, dersin senaryosu (lessonVideoScripts.json) ve ses zaman çizelgesi
 * (lessonAudioManifest.json) ile senkron üretilir. sharp bu SVG'yi raster'e çevirir.
 */

export const PALETTES = {
  aqua: { from: '#0d9488', to: '#34d399', soft: '#99f6e4' },
  cyan: { from: '#0284c7', to: '#38bdf8', soft: '#bae6fd' },
  violet: { from: '#6d28d9', to: '#a78bfa', soft: '#ddd6fe' },
  lime: { from: '#4d7c0f', to: '#a3e635', soft: '#ecfccb' },
  amber: { from: '#b45309', to: '#fbbf24', soft: '#fef3c7' },
  rose: { from: '#be123c', to: '#fb7185', soft: '#ffe4e6' },
};

export function accentFor(accent) {
  return PALETTES[accent] ?? PALETTES.aqua;
}

const KIND_LABEL = {
  hook: 'GİRİŞ',
  daily: 'GÜNLÜK YAŞAM',
  core: 'ÇEKİRDEK BİLGİ',
  visual: 'GÖRSEL ANLATIM',
  quiz: 'MİNİ SORU',
  fact: 'BİLİYOR MUYDUN?',
  summary: 'ÖZET',
};

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const pulse = (t, speed, phase = 0) => 0.5 + 0.5 * Math.sin(t * speed + phase);
const easeOut = (value) => 1 - Math.pow(1 - clamp01(value), 3);

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const NARROW = new Set(['i', 'ı', 'l', 'İ', 'j', 't', 'f', 'r', '.', ',', ':', ';', '!', "'", '|', ' ', '(', ')', '-', '·']);
const WIDE = new Set(['m', 'w', 'M', 'W', 'ğ', 'Ğ', 'G', 'O', 'Q', 'D', 'H', 'N', 'U', 'A', 'B', 'C', 'R', 'S', 'T', 'E', 'L', 'K', 'P', 'V', 'X', 'Y', 'Z']);

function charWidth(ch) {
  if (NARROW.has(ch)) return 0.32;
  if (WIDE.has(ch)) return 0.68;
  if (ch >= '0' && ch <= '9') return 0.56;
  if (ch >= 'A' && ch <= 'Z') return 0.62;
  return 0.52;
}

export function textWidth(text, size, bold = false) {
  let total = 0;
  for (const ch of String(text ?? '')) total += charWidth(ch);
  return total * size * (bold ? 1.06 : 1);
}

export function wrapText(text, maxWidth, size, bold = false, maxLines = 2) {
  const words = String(text ?? '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (textWidth(candidate, size, bold) <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (last.length > 1 && textWidth(`${last}…`, size, bold) > maxWidth) last = last.slice(0, -1);
    kept[maxLines - 1] = `${last.trim()}…`;
    return kept;
  }
  return lines;
}

function fitSize(text, maxWidth, size, bold, minSize) {
  let current = size;
  while (current > minSize && textWidth(text, current, bold) > maxWidth) current -= 1;
  return current;
}

/* ------------------------------------------------------------------ */
/* Görsel modeller (640 × 260 koordinat uzayı)                         */
/* ------------------------------------------------------------------ */

function timelineGraphic(progress, t) {
  const nodes = [
    { x: 72, year: '15. yy', label: 'Akşemseddin' },
    { x: 172, year: '1665', label: 'Hooke' },
    { x: 272, year: '1674', label: 'Leeuwenhoek' },
    { x: 372, year: '1864', label: 'Pasteur' },
    { x: 472, year: '1953', label: 'Franklin' },
    { x: 572, year: '2012', label: 'CRISPR' },
  ];
  const active = Math.min(nodes.length - 1, Math.floor(progress * nodes.length));
  const lineEnd = 48 + 548 * Math.min(1, progress + 0.08);
  let s = '';
  s += `<defs><linearGradient id="tlGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#14b8a6"/><stop offset="100%" stop-color="#a3e635"/></linearGradient></defs>`;
  s += `<line x1="48" y1="150" x2="596" y2="150" stroke="#e2e8f0" stroke-opacity="0.18" stroke-width="4" stroke-linecap="round"/>`;
  s += `<line x1="48" y1="150" x2="${lineEnd.toFixed(1)}" y2="150" stroke="url(#tlGrad)" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle cx="${lineEnd.toFixed(1)}" cy="150" r="${(12 + 4 * pulse(t, 3)).toFixed(1)}" fill="#a3e635" fill-opacity="${(0.18 + 0.12 * pulse(t, 3)).toFixed(2)}"/>`;
  s += `<circle cx="${lineEnd.toFixed(1)}" cy="150" r="5" fill="#d9f99d"/>`;
  nodes.forEach((node, index) => {
    const isActive = index === active;
    const isPassed = index <= active;
    if (isActive) {
      const r = 22 + 6 * pulse(t, 2.4);
      s += `<circle cx="${node.x}" cy="150" r="${r.toFixed(1)}" fill="#34d399" fill-opacity="${(0.24 - 0.12 * pulse(t, 2.4)).toFixed(2)}"/>`;
    }
    const r = isActive ? 13 + 1.5 * Math.sin(t * 3) : 8;
    s += `<circle cx="${node.x}" cy="150" r="${r.toFixed(1)}" fill="${isPassed ? '#10b981' : '#0f172a'}" stroke="${isPassed ? '#6ee7b7' : '#475569'}" stroke-width="2.5"/>`;
    s += `<text x="${node.x}" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="${isActive ? '#ffffff' : '#cbd5e1'}">${esc(node.year)}</text>`;
    s += `<text x="${node.x}" y="184" text-anchor="middle" font-size="11" fill="#cbd5e1" fill-opacity="${isActive ? 1 : 0.72}">${esc(node.label)}</text>`;
  });
  return s;
}

function methodGraphic(progress, t) {
  const steps = ['Gözlem', 'Problem', 'Hipotez', 'Tahmin', 'Deney', 'Veri', 'Analiz', 'Sonuç'];
  const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
  let s = '';
  steps.forEach((step, index) => {
    const col = index % 4;
    const row = Math.floor(index / 4);
    const x = 66 + col * 148;
    const y = 74 + row * 96;
    const isActive = index === active;
    const passed = index < active;
    const glow = isActive ? pulse(t, 3) : 0;
    s += `<rect x="${x}" y="${y}" width="112" height="52" rx="12" fill="${isActive ? '#3b82f6' : '#0f172a'}" fill-opacity="${isActive ? (0.24 + 0.12 * glow).toFixed(2) : 0.6}" stroke="${isActive ? '#60a5fa' : passed ? '#3b82f6' : '#334155'}" stroke-width="${isActive ? 2.6 : 2}"/>`;
    s += `<text x="${x + 56}" y="${y + 31}" text-anchor="middle" font-size="12" font-weight="700" fill="${isActive ? '#ffffff' : '#cbd5e1'}">${index + 1}. ${esc(step)}</text>`;
    if (passed) {
      s += `<circle cx="${x + 104}" cy="${y + 8}" r="8" fill="#10b981"/>`;
      s += `<path d="M${x + 100} ${y + 8} l3 3 l5 -6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (col < 3) {
      const ax = x + 116;
      const ay = y + 26;
      const on = index < active;
      s += `<line x1="${ax}" y1="${ay}" x2="${ax + 20}" y2="${ay}" stroke="${on ? '#60a5fa' : '#334155'}" stroke-width="2.5" stroke-linecap="round"/>`;
      s += `<path d="M${ax + 20} ${ay - 5} L${ax + 28} ${ay} L${ax + 20} ${ay + 5}" fill="none" stroke="${on ? '#60a5fa' : '#334155'}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
  });
  s += `<path d="M540 190 C 590 220, 600 250, 520 252 C 420 254, 200 254, 122 252 C 70 250, 60 220, 96 196" fill="none" stroke="#facc15" stroke-opacity="${(0.35 + 0.35 * pulse(t, 2)).toFixed(2)}" stroke-width="2" stroke-dasharray="6 6" stroke-dashoffset="${(-t * 18).toFixed(1)}"/>`;
  s += `<circle cx="520" cy="212" r="${(6 + 2 * pulse(t, 2.2)).toFixed(1)}" fill="#facc15"/>`;
  s += `<text x="500" y="240" text-anchor="end" font-size="10.5" fill="#cbd5e1" fill-opacity="0.78">Sonuç yeni soru doğurursa döngü yeniden başlar</text>`;
  return s;
}

function virusGraphic(progress, t) {
  let s = '';
  s += `<ellipse cx="470" cy="126" rx="122" ry="96" fill="#059669" fill-opacity="0.08" stroke="#10b981" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="7 6" stroke-dashoffset="${(-t * 14).toFixed(1)}"/>`;
  s += `<text x="470" y="242" text-anchor="middle" font-size="11" fill="#cbd5e1" fill-opacity="0.78">Konak hücre (ribozom sağlar)</text>`;
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2;
    const r1 = 78;
    const r2 = 104 + 5 * Math.sin(t * 2.2 + i * 0.5);
    const op = 0.55 + 0.45 * pulse(t, 2.2, i * 0.12);
    s += `<line x1="${(300 + Math.cos(angle) * r1).toFixed(1)}" y1="${(126 + Math.sin(angle) * r1).toFixed(1)}" x2="${(300 + Math.cos(angle) * r2).toFixed(1)}" y2="${(126 + Math.sin(angle) * r2).toFixed(1)}" stroke="#f472b6" stroke-width="5" stroke-linecap="round" stroke-opacity="${op.toFixed(2)}"/>`;
  }
  const bob = Math.sin(t * 1.6) * 6;
  s += `<g transform="translate(0 ${bob.toFixed(1)})">`;
  s += `<polygon points="300,50 366,76 366,176 300,202 234,176 234,76" fill="#7c3aed" fill-opacity="0.24" stroke="#a78bfa" stroke-width="2.5"/>`;
  s += `<path d="M262 96 C 288 118, 276 148, 304 168 M304 92 C 330 116, 318 148, 344 166" stroke="#e9d5ff" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="10 6" stroke-dashoffset="${(-t * 16).toFixed(1)}"/>`;
  s += `<text x="300" y="222" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e2e8f0">Kapsit + genetik materyal</text>`;
  s += `</g>`;
  s += `<text x="96" y="60" font-size="12" font-weight="700" fill="#f472b6">Virüs</text>`;
  ['Hücresel yapı yok', 'Ribozom yok', 'Zorunlu parazit'].forEach((line, i) => {
    s += `<text x="96" y="${82 + i * 18}" font-size="11" fill="#cbd5e1" fill-opacity="0.8">${esc(line)}</text>`;
  });
  const arrowOp = 0.25 + 0.65 * pulse(t, 2);
  s += `<path d="M212 150 C 240 150, 258 150, 282 150" stroke="#facc15" stroke-width="3" stroke-dasharray="5 5" stroke-dashoffset="${(-t * 20).toFixed(1)}" fill="none" stroke-opacity="${arrowOp.toFixed(2)}"/>`;
  s += `<text x="205" y="182" text-anchor="middle" font-size="10" fill="#facc15">${progress > 0.5 ? 'çoğalma' : 'tutunma'}</text>`;
  if (progress > 0.5) {
    const a = clamp01((progress - 0.5) / 0.25);
    const copies = [
      [430, 96],
      [492, 132],
      [452, 168],
    ];
    copies.forEach(([cx, cy], i) => {
      const bob2 = Math.sin(t * 2 + i * 1.4) * 3;
      s += `<g opacity="${(a * (0.5 + 0.4 * pulse(t, 1.8, i))).toFixed(2)}" transform="translate(${cx} ${(cy + bob2).toFixed(1)})">`;
      s += `<polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="#a78bfa" fill-opacity="0.35" stroke="#c4b5fd" stroke-width="1.6"/>`;
      s += `</g>`;
    });
  }
  return s;
}

function waterGraphic(progress, t) {
  const rot = Math.sin(t * 1.1) * 4;
  let s = '';
  s += `<g transform="translate(190 128) rotate(${rot.toFixed(2)})">`;
  s += `<circle cx="0" cy="0" r="30" fill="#ef4444" fill-opacity="0.92"/>`;
  s += `<text x="0" y="6" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">O δ−</text>`;
  s += `<line x1="-22" y1="18" x2="-54" y2="48" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/>`;
  s += `<line x1="22" y1="18" x2="54" y2="48" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/>`;
  s += `<circle cx="-58" cy="52" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>`;
  s += `<circle cx="58" cy="52" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>`;
  s += `<text x="-58" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">H δ+</text>`;
  s += `<text x="58" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">H δ+</text>`;
  s += `<text x="0" y="-46" text-anchor="middle" font-size="12" font-weight="700" fill="#e2e8f0">Polar molekül · 104,5°</text>`;
  s += `</g>`;
  s += `<line x1="262" y1="150" x2="340" y2="150" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="7 6" stroke-dashoffset="${(-t * 26).toFixed(1)}"/>`;
  s += `<circle cx="${(262 + ((t * 40) % 78)).toFixed(1)}" cy="150" r="4" fill="#7dd3fc"/>`;
  s += `<text x="300" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#38bdf8">Hidrojen bağı</text>`;
  s += `<g transform="translate(430 92)">`;
  s += `<rect x="0" y="0" width="168" height="112" rx="12" fill="#0284c7" fill-opacity="${(0.12 + 0.05 * pulse(t, 1.6)).toFixed(2)}" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.8"/>`;
  s += `<text x="84" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#e2e8f0">Mineraller</text>`;
  ['Fe → Hemoglobin', 'Mg → Klorofil', 'Ca → Kemik · I → Tiroksin'].forEach((line, i) => {
    s += `<text x="84" y="${50 + i * 20}" text-anchor="middle" font-size="11" fill="#cbd5e1">${esc(line)}</text>`;
  });
  s += `</g>`;
  s += `<circle cx="300" cy="228" r="${(4 + 2 * pulse(t, 2)).toFixed(1)}" fill="#38bdf8"/>`;
  s += `<text x="300" y="250" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.75">${progress > 0.5 ? 'Kohezyon ve yüzey gerilimi' : 'Yüksek öz ısı ve çözücülük'}</text>`;
  return s;
}

function moleculeGraphic(progress, t) {
  const ring = Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
    return { x: 150 + Math.cos(angle) * 52, y: 120 + Math.sin(angle) * 52 };
  });
  const rot = t * 10;
  let s = '';
  s += `<g transform="rotate(${rot.toFixed(1)} 150 120)">`;
  s += `<polygon points="${ring.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" fill="#f59e0b" fill-opacity="0.16" stroke="#fbbf24" stroke-width="3"/>`;
  ring.forEach((p, i) => {
    s += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(6.5 + 1.5 * pulse(t, 2.4, i * 0.5)).toFixed(1)}" fill="#fbbf24"/>`;
  });
  s += `</g>`;
  s += `<text x="150" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#e2e8f0">Monosakkarit (glikoz)</text>`;
  s += `<path d="M232 120 L286 120" stroke="#e2e8f0" stroke-opacity="0.45" stroke-width="2.5" stroke-dasharray="6 5" stroke-dashoffset="${(-t * 18).toFixed(1)}"/>`;
  s += `<text x="259" y="106" text-anchor="middle" font-size="10" fill="#cbd5e1" fill-opacity="0.75">glikozidik</text>`;
  const bob = Math.sin(t * 1.8) * 2;
  s += `<g transform="translate(320 ${(120 + bob).toFixed(1)})">`;
  s += `<circle cx="0" cy="0" r="24" fill="#fb923c" fill-opacity="0.92"/>`;
  s += `<circle cx="58" cy="0" r="24" fill="#fb923c" fill-opacity="0.92"/>`;
  s += `<text x="29" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#e2e8f0">Disakkarit</text>`;
  s += `</g>`;
  s += `<g transform="translate(438 54)">`;
  s += `<rect x="0" y="0" width="158" height="128" rx="12" fill="#ea580c" fill-opacity="0.1" stroke="#fb923c" stroke-opacity="0.55" stroke-width="1.8"/>`;
  s += `<text x="79" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e2e8f0">Trigliserit</text>`;
  s += `<circle cx="28" cy="52" r="10" fill="#22d3ee"/>`;
  s += `<path d="M38 52 L120 44 M38 56 L120 64 M38 60 L120 84" stroke="#fdba74" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 6" stroke-dashoffset="${(-t * 14).toFixed(1)}"/>`;
  s += `<text x="79" y="112" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.85">gliserol + 3 yağ asidi</text>`;
  s += `</g>`;
  s += `<text x="438" y="212" font-size="10.5" fill="#cbd5e1" fill-opacity="0.75">${progress > 0.5 ? 'Ester bağı · yoğun enerji deposu' : 'Fosfolipit: amfipatik zar taşı'}</text>`;
  return s;
}

function dnaGraphic(progress, t) {
  const phase = progress * Math.PI * 2 + t * 1.1;
  const xs = Array.from({ length: 12 }, (_, i) => 40 + i * 22);
  const yAt = (x) => 130 + Math.sin((x / 264) * Math.PI * 2 + phase) * 46;
  let s = '';
  const top = xs.map((x) => `${x},${(130 - Math.sin((x / 264) * Math.PI * 2 + phase) * 46).toFixed(1)}`);
  const bot = xs.map((x) => `${x},${(130 + Math.sin((x / 264) * Math.PI * 2 + phase) * 46).toFixed(1)}`);
  s += `<polyline points="${top.join(' ')}" fill="none" stroke="#60a5fa" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<polyline points="${bot.join(' ')}" fill="none" stroke="#a78bfa" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  xs.forEach((x, i) => {
    const y1 = 130 - Math.sin((x / 264) * Math.PI * 2 + phase) * 46;
    const y2 = 130 + Math.sin((x / 264) * Math.PI * 2 + phase) * 46;
    s += `<line x1="${x}" y1="${y1.toFixed(1)}" x2="${x}" y2="${y2.toFixed(1)}" stroke="${i % 2 === 0 ? '#f472b6' : '#facc15'}" stroke-width="3" stroke-opacity="0.85"/>`;
  });
  const gx = 40 + ((t * 60) % 242);
  const gy = 130 - Math.sin((gx / 264) * Math.PI * 2 + phase) * 46;
  s += `<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="6" fill="#93c5fd" fill-opacity="0.9"/>`;
  s += `<g transform="translate(416 46)">`;
  s += `<rect x="0" y="0" width="190" height="84" rx="12" fill="#2563eb" fill-opacity="0.12" stroke="#60a5fa" stroke-opacity="${(0.55 + 0.25 * pulse(t, 1.8)).toFixed(2)}" stroke-width="1.8"/>`;
  s += `<text x="95" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e2e8f0">Nükleotit</text>`;
  s += `<text x="95" y="46" text-anchor="middle" font-size="10.5" fill="#cbd5e1">şeker + baz + fosfat</text>`;
  s += `<text x="95" y="68" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.85">DNA: deoksiriboz · timin</text>`;
  s += `</g>`;
  s += `<g transform="translate(416 150)">`;
  s += `<rect x="0" y="0" width="190" height="78" rx="12" fill="#7c3aed" fill-opacity="0.12" stroke="#a78bfa" stroke-opacity="${(0.55 + 0.25 * pulse(t, 1.8, 1.2)).toFixed(2)}" stroke-width="1.8"/>`;
  s += `<text x="95" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e2e8f0">RNA</text>`;
  s += `<text x="95" y="46" text-anchor="middle" font-size="10.5" fill="#cbd5e1">riboz + urasil</text>`;
  s += `<text x="95" y="64" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.85">tek zincir · protein sentezi</text>`;
  s += `</g>`;
  s += `<text x="112" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#facc15" fill-opacity="${(0.7 + 0.3 * pulse(t, 2.2)).toFixed(2)}">ATP → ADP + Pi + enerji</text>`;
  return s;
}

function enzymeGraphic(progress, t) {
  const dock = Math.min(1, progress * 1.6);
  let s = '';
  s += `<path d="M64 186 C 78 96, 156 58, 210 92 C 236 110, 216 140, 196 152 C 216 164, 238 196, 210 214 C 148 240, 80 232, 64 186 Z" fill="#14b8a6" fill-opacity="${(0.2 + 0.06 * pulse(t, 1.8)).toFixed(2)}" stroke="#2dd4bf" stroke-width="2.5"/>`;
  s += `<text x="138" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#e2e8f0">Enzim</text>`;
  const sx = 330 - dock * 96;
  const sy = 126 + Math.sin(t * 2.2) * 4;
  s += `<rect x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" width="40" height="40" rx="12" fill="#facc15" fill-opacity="0.88" stroke="#fde68a" stroke-width="2"/>`;
  s += `<text x="${(sx + 20).toFixed(1)}" y="${(sy - 12).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="#facc15">Substrat</text>`;
  if (progress > 0.65) {
    const a = clamp01((progress - 0.65) / 0.2);
    const px = 250 + a * 90;
    s += `<g opacity="${a.toFixed(2)}">`;
    s += `<rect x="${px.toFixed(1)}" y="${(118 + Math.sin(t * 2.5) * 3).toFixed(1)}" width="22" height="22" rx="7" fill="#a3e635" fill-opacity="0.9"/>`;
    s += `<rect x="${(px + 28).toFixed(1)}" y="${(146 + Math.cos(t * 2.5) * 3).toFixed(1)}" width="22" height="22" rx="7" fill="#a3e635" fill-opacity="0.9"/>`;
    s += `<text x="${(px + 25).toFixed(1)}" y="108" text-anchor="middle" font-size="10" fill="#a3e635">Ürün</text>`;
    s += `</g>`;
  }
  s += `<path d="M214 146 C 236 146, 244 146, 262 146" stroke="#e2e8f0" stroke-opacity="0.35" stroke-width="2.5" stroke-dasharray="5 5" stroke-dashoffset="${(-t * 16).toFixed(1)}"/>`;
  s += `<g transform="translate(360 52)">`;
  s += `<line x1="0" y1="128" x2="220" y2="128" stroke="#e2e8f0" stroke-opacity="0.3" stroke-width="2"/>`;
  s += `<line x1="0" y1="128" x2="0" y2="20" stroke="#e2e8f0" stroke-opacity="0.3" stroke-width="2"/>`;
  s += `<path d="M0 118 Q 54 18 108 78 T 208 128" fill="none" stroke="#94a3b8" stroke-dasharray="6 5" stroke-width="2.5"/>`;
  const draw = clamp01(progress * 1.15);
  s += `<path d="M0 118 Q 54 62 108 78 T 208 128" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="240" stroke-dashoffset="${(240 * (1 - draw)).toFixed(1)}"/>`;
  s += `<text x="108" y="18" text-anchor="middle" font-size="10" fill="#94a3b8">enzimsiz</text>`;
  s += `<text x="96" y="58" text-anchor="middle" font-size="10" fill="#34d399" font-weight="700">enzimli</text>`;
  s += `</g>`;
  s += `<text x="470" y="226" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.78">Aktif bölge → enzim-substrat kompleksi → ürün</text>`;
  return s;
}

function cellGraphic(progress, t) {
  let s = '';
  s += `<ellipse cx="320" cy="128" rx="242" ry="102" fill="#10b981" fill-opacity="${(0.07 + 0.03 * pulse(t, 1.2)).toFixed(2)}" stroke="#34d399" stroke-width="2.5"/>`;
  s += `<circle cx="252" cy="122" r="46" fill="#6366f1" fill-opacity="0.24" stroke="#818cf8" stroke-width="2"/>`;
  s += `<circle cx="252" cy="122" r="${(15 + 3 * pulse(t, 2)).toFixed(1)}" fill="#818cf8" fill-opacity="0.5"/>`;
  s += `<text x="252" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Çekirdek</text>`;
  s += `<ellipse cx="404" cy="96" rx="${(40 + 3 * Math.sin(t * 2)).toFixed(1)}" ry="18" fill="#f97316" fill-opacity="0.35" stroke="#fb923c" stroke-width="1.8"/>`;
  s += `<text x="404" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Mitokondri</text>`;
  s += `<ellipse cx="418" cy="162" rx="${(46 + 2 * Math.sin(t * 1.7 + 1)).toFixed(1)}" ry="20" fill="#16a34a" fill-opacity="0.32" stroke="#4ade80" stroke-width="1.8"/>`;
  s += `<text x="418" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Kloroplast</text>`;
  s += `<rect x="318" y="118" width="52" height="28" rx="6" fill="#0ea5e9" fill-opacity="0.3" stroke="#38bdf8" stroke-width="1.5"/>`;
  s += `<text x="344" y="137" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Golgi</text>`;
  s += `<circle cx="164" cy="136" r="${(15 + 2 * pulse(t, 2.2, 1)).toFixed(1)}" fill="#ec4899" fill-opacity="${(0.35 + 0.2 * pulse(t, 2.2)).toFixed(2)}" stroke="#f472b6" stroke-width="1.5"/>`;
  s += `<text x="164" y="168" text-anchor="middle" font-size="9.5" fill="#e2e8f0">Lizozom</text>`;
  s += `<path d="M330 38 C 356 70, 386 46, 412 72" fill="none" stroke="#22d3ee" stroke-width="2.5" stroke-dasharray="6 5" stroke-dashoffset="${(-t * 18).toFixed(1)}" opacity="${progress > 0.35 ? 0.95 : 0.4}"/>`;
  const u = (t * 0.35) % 1;
  const bx = Math.pow(1 - u, 3) * 330 + 3 * Math.pow(1 - u, 2) * u * 356 + 3 * (1 - u) * u * u * 386 + u * u * u * 412;
  const by = Math.pow(1 - u, 3) * 38 + 3 * Math.pow(1 - u, 2) * u * 70 + 3 * (1 - u) * u * u * 46 + u * u * u * 72;
  s += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4.5" fill="#67e8f9"/>`;
  s += `<text x="452" y="42" text-anchor="middle" font-size="10" fill="#22d3ee">Ribozom → protein</text>`;
  s += `<text x="320" y="246" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.78">Yapı işlevi belirler: organel bolluğu hücrenin işini ele verir</text>`;
  return s;
}

function membraneGraphic(progress, t) {
  let s = '';
  for (let i = 0; i < 13; i += 1) {
    const x = 62 + i * 40;
    const dy = Math.sin(t * 1.6 + i * 0.45) * 2.5;
    const op = i === 6 ? 0.25 : 1;
    s += `<g opacity="${op}" transform="translate(0 ${dy.toFixed(1)})">`;
    s += `<circle cx="${x}" cy="104" r="10" fill="#38bdf8"/>`;
    s += `<line x1="${x - 4}" y1="114" x2="${x - 4}" y2="136" stroke="#94a3b8" stroke-width="2.4"/>`;
    s += `<line x1="${x + 4}" y1="114" x2="${x + 4}" y2="136" stroke="#94a3b8" stroke-width="2.4"/>`;
    s += `<circle cx="${x}" cy="156" r="10" fill="#38bdf8"/>`;
    s += `<line x1="${x - 4}" y1="146" x2="${x - 4}" y2="124" stroke="#94a3b8" stroke-width="2.4"/>`;
    s += `<line x1="${x + 4}" y1="146" x2="${x + 4}" y2="124" stroke="#94a3b8" stroke-width="2.4"/>`;
    s += `</g>`;
  }
  s += `<rect x="296" y="86" width="74" height="88" rx="16" fill="#10b981" fill-opacity="${(0.26 + 0.08 * pulse(t, 2)).toFixed(2)}" stroke="#34d399" stroke-width="2"/>`;
  s += `<text x="333" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Taşıyıcı</text>`;
  const cy = 40 + clamp01(progress * 1.1) * 170;
  s += `<circle cx="333" cy="${cy.toFixed(1)}" r="${(10 + 2 * pulse(t, 2.4)).toFixed(1)}" fill="#facc15" fill-opacity="0.25"/>`;
  s += `<circle cx="333" cy="${cy.toFixed(1)}" r="8" fill="#facc15"/>`;
  s += `<text x="333" y="20" text-anchor="middle" font-size="10" fill="#facc15">${progress > 0.5 ? 'ATP ile gradyan tersine' : 'az → çok yönünde taşınma'}</text>`;
  const oy = 70 + Math.min(0.6, progress) * 60 + Math.sin(t * 2) * 3;
  s += `<circle cx="${(150 + Math.sin(t * 1.5) * 6).toFixed(1)}" cy="${oy.toFixed(1)}" r="8" fill="#a3e635" fill-opacity="0.9"/>`;
  s += `<text x="150" y="52" text-anchor="middle" font-size="10" fill="#a3e635">O₂ / CO₂</text>`;
  s += `<text x="500" y="66" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.8">Fosfolipit çift tabaka</text>`;
  s += `<text x="500" y="188" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.8">Kolesterol akışkanlığı dengeler</text>`;
  s += `<text x="320" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#facc15">${progress > 0.55 ? 'Aktif taşıma: ATP harcanır' : 'Pasif taşıma: ATP harcanmaz'}</text>`;
  return s;
}

function taxonomyGraphic(progress, t) {
  const domains = [
    { x: 122, label: 'Bacteria', sub: 'peptidoglikan duvar', color: '#38bdf8' },
    { x: 320, label: 'Archaea', sub: 'eter lipit', color: '#fbbf24' },
    { x: 518, label: 'Eukarya', sub: 'zarlı organel', color: '#4ade80' },
  ];
  const activeIdx = Math.min(2, Math.floor(progress * 3));
  let s = '';
  domains.forEach((d, index) => {
    const draw = clamp01(progress * 1.5 - index * 0.12);
    const len = Math.hypot(320 - d.x, 204 - 112);
    const isActive = index === activeIdx;
    s += `<line x1="320" y1="204" x2="${d.x}" y2="112" stroke="${d.color}" stroke-width="3" stroke-opacity="0.7" stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${(len * (1 - draw)).toFixed(1)}"/>`;
    s += `<rect x="${d.x - 92}" y="58" width="184" height="54" rx="12" fill="${d.color}" fill-opacity="${(progress * 0.28 + 0.08 + (isActive ? 0.08 * pulse(t, 2.5) : 0)).toFixed(2)}" stroke="${d.color}" stroke-width="${isActive ? 2.6 : 2}"/>`;
    s += `<text x="${d.x}" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${esc(d.label)}</text>`;
    s += `<text x="${d.x}" y="99" text-anchor="middle" font-size="9.5" fill="#e2e8f0" fill-opacity="0.82">${esc(d.sub)}</text>`;
  });
  s += `<circle cx="320" cy="206" r="${(9 + 2 * pulse(t, 2)).toFixed(1)}" fill="#94a3b8"/>`;
  s += `<circle cx="320" cy="206" r="${(16 + 5 * pulse(t, 2)).toFixed(1)}" fill="#94a3b8" fill-opacity="${(0.18 * (1 - pulse(t, 2))).toFixed(2)}"/>`;
  s += `<text x="320" y="234" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.8">Ortak ata · rRNA kanıtı</text>`;
  s += `<text x="66" y="26" font-size="11" font-weight="700" fill="#e2e8f0">Tür → Cins → Familya</text>`;
  s += `<text x="66" y="44" font-size="10" fill="#cbd5e1" fill-opacity="0.78">→ Takım → Sınıf → Şube → Âlem</text>`;
  return s;
}

function biodiversityGraphic(progress, t) {
  const pins = [
    { x: 128, y: 116, label: 'Kazdağı göknarı' },
    { x: 178, y: 168, label: 'Ankara çiğdemi' },
    { x: 286, y: 128, label: 'Anadolu sığlası' },
    { x: 430, y: 170, label: 'Kelaynak' },
    { x: 522, y: 132, label: 'Van kedisi' },
  ];
  let s = '';
  s += `<path d="M86 118 L176 88 L282 80 L414 86 L536 96 L566 140 L528 190 L388 198 L242 202 L128 188 L78 152 Z" fill="#16a34a" fill-opacity="${(0.14 + 0.04 * pulse(t, 1.4)).toFixed(2)}" stroke="#4ade80" stroke-width="2.5"/>`;
  s += `<text x="96" y="70" font-size="11" font-weight="700" fill="#e2e8f0">3 flora bölgesi · yüksek endemizm</text>`;
  pins.forEach((pin, index) => {
    const visible = progress * pins.length > index - 0.15;
    const op = visible ? 1 : 0.18;
    s += `<g opacity="${op}">`;
    s += `<circle cx="${pin.x}" cy="${pin.y}" r="${(6 + 3 * pulse(t, 2, index * 0.6)).toFixed(1)}" fill="#a3e635" fill-opacity="0.35"/>`;
    s += `<circle cx="${pin.x}" cy="${pin.y}" r="5" fill="#a3e635"/>`;
    s += `<text x="${pin.x}" y="${pin.y - 14}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">${esc(pin.label)}</text>`;
    s += `</g>`;
  });
  s += `<text x="320" y="232" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.8">In situ (yerinde) · Ex situ (tohum bankası)</text>`;
  return s;
}

function ethicsGraphic(progress, t) {
  const principles = ['Dürüstlük', 'Atıf', 'Veri bütünlüğü', 'Onam', 'Hayvan refahı', 'Çıkar beyanı'];
  let s = '';
  s += `<path d="M188 52 L272 82 V148 C 272 190, 230 218, 188 232 C 146 218, 104 190, 104 148 V82 Z" fill="#4f46e5" fill-opacity="${(0.14 + 0.05 * pulse(t, 1.8)).toFixed(2)}" stroke="#818cf8" stroke-width="${(2.5 + 0.6 * pulse(t, 1.8)).toFixed(2)}"/>`;
  s += `<path d="M152 138 L180 166 L232 112" fill="none" stroke="#a5b4fc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<text x="188" y="252" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.82">Bilimsel güven</text>`;
  principles.forEach((label, index) => {
    const y = 48 + index * 32;
    const active = progress * principles.length > index;
    s += `<rect x="330" y="${y}" width="248" height="26" rx="8" fill="${active ? '#4f46e5' : '#0f172a'}" fill-opacity="${active ? 0.24 : 0.45}" stroke="${active ? '#818cf8' : '#334155'}" stroke-width="1.6"/>`;
    s += `<text x="346" y="${y + 18}" font-size="10.5" font-weight="600" fill="${active ? '#ffffff' : '#cbd5e1'}">${esc(label)}</text>`;
    s += `<text x="560" y="${y + 18}" text-anchor="end" font-size="10" fill="${active ? '#a5b4fc' : '#64748b'}">${active ? '✓' : '•'}</text>`;
  });
  return s;
}

function comparisonGraphic(progress, t) {
  const columns = [
    { x: 74, name: 'Bacteria', color: '#38bdf8', lines: ['Peptidoglikan', 'Ester lipit', 'Zarlı organel yok'] },
    { x: 252, name: 'Archaea', color: '#fbbf24', lines: ['S-tabaka', 'Eter lipit', 'Zarlı organel yok'] },
    { x: 430, name: 'Eukarya', color: '#4ade80', lines: ['Çekirdek', 'Zarlı organel', '80S ribozom'] },
  ];
  const activeIdx = Math.min(2, Math.floor(progress * 3));
  let s = '';
  columns.forEach((col, index) => {
    const op = Math.min(1, Math.max(0.55, 0.55 + progress * 3 - index * 0.1));
    const isActive = index === activeIdx;
    s += `<g opacity="${op.toFixed(2)}">`;
    s += `<rect x="${col.x}" y="56" width="142" height="150" rx="14" fill="${col.color}" fill-opacity="${(0.12 + (isActive ? 0.06 * pulse(t, 2.4) : 0)).toFixed(2)}" stroke="${col.color}" stroke-width="${isActive ? 2.6 : 2}"/>`;
    s += `<text x="${col.x + 71}" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${esc(col.name)}</text>`;
    col.lines.forEach((line, li) => {
      s += `<text x="${col.x + 71}" y="${112 + li * 26}" text-anchor="middle" font-size="10.5" fill="#e2e8f0" fill-opacity="0.88">${esc(line)}</text>`;
    });
    s += `</g>`;
  });
  s += `<text x="320" y="238" text-anchor="middle" font-size="10.5" fill="#cbd5e1" fill-opacity="0.78">Üç üst âlem: hücre planı ve moleküler imzalar</text>`;
  return s;
}

function sceneGraphic(scene, progress, t) {
  switch (scene.visual) {
    case 'timeline':
      return timelineGraphic(progress, t);
    case 'method':
      return methodGraphic(progress, t);
    case 'virus':
      return virusGraphic(progress, t);
    case 'water':
      return waterGraphic(progress, t);
    case 'molecule':
      return moleculeGraphic(progress, t);
    case 'dna':
      return dnaGraphic(progress, t);
    case 'enzyme':
      return enzymeGraphic(progress, t);
    case 'cell':
      return cellGraphic(progress, t);
    case 'membrane':
      return membraneGraphic(progress, t);
    case 'taxonomy':
      return taxonomyGraphic(progress, t);
    case 'biodiversity':
      return biodiversityGraphic(progress, t);
    case 'ethics':
      return ethicsGraphic(progress, t);
    case 'comparison':
      return comparisonGraphic(progress, t);
    default:
      return timelineGraphic(progress, t);
  }
}

/* ------------------------------------------------------------------ */
/* Mini soru kartı                                                     */
/* ------------------------------------------------------------------ */

function quizCard(scene, progress, t) {
  const quiz = scene.quiz;
  if (!quiz) return '';
  let s = '';
  s += `<rect x="120" y="176" width="1040" height="372" rx="18" fill="#0f172a" fill-opacity="0.86" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1.5"/>`;
  const qLines = wrapText(quiz.question, 940, 26, true, 2);
  qLines.forEach((line, i) => {
    s += `<text x="640" y="${222 + i * 32}" text-anchor="middle" font-size="26" font-weight="700" fill="#ffffff">${esc(line)}</text>`;
  });
  const optionsTop = qLines.length > 1 ? 300 : 276;
  const revealed = progress > 0.62;
  const correct = quiz.correctIndex ?? 0;
  const options = quiz.options.slice(0, 4);
  options.forEach((opt, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 160 + col * 490;
    const y = optionsTop + row * 74;
    const isCorrect = revealed && i === correct;
    const dim = revealed && i !== correct;
    const pulseV = isCorrect ? pulse(t, 4) : 0;
    s += `<rect x="${x}" y="${y}" width="470" height="62" rx="12" fill="${isCorrect ? '#10b981' : '#ffffff'}" fill-opacity="${isCorrect ? (0.22 + 0.1 * pulseV).toFixed(2) : dim ? 0.03 : 0.06}" stroke="${isCorrect ? '#34d399' : '#ffffff'}" stroke-opacity="${isCorrect ? 1 : dim ? 0.08 : 0.16}" stroke-width="${isCorrect ? 2.6 : 1.4}"/>`;
    s += `<text x="${x + 22}" y="${y + 38}" font-size="19" font-weight="${isCorrect ? 700 : 500}" fill="${isCorrect ? '#a7f3d0' : dim ? '#64748b' : '#e2e8f0'}">${String.fromCharCode(65 + i)}) ${esc(opt)}</text>`;
  });
  const status = revealed
    ? `Doğru cevap: ${String.fromCharCode(65 + correct)}) ${quiz.options[correct] ?? ''}`
    : 'Cevabı düşün…';
  s += `<text x="160" y="470" font-size="16" font-weight="600" fill="${revealed ? '#6ee7b7' : '#cbd5e1'}">${esc(status)}</text>`;
  s += `<rect x="960" y="460" width="160" height="8" rx="4" fill="#ffffff" fill-opacity="0.1"/>`;
  s += `<rect x="960" y="460" width="${(160 * Math.min(1, progress / 0.62)).toFixed(1)}" height="8" rx="4" fill="#fbbf24"/>`;
  if (quiz.explanation) {
    const exLines = wrapText(quiz.explanation, 940, 15, false, 2);
    exLines.forEach((line, i) => {
      s += `<text x="640" y="${500 + i * 20}" text-anchor="middle" font-size="15" fill="#94a3b8" opacity="${revealed ? 1 : 0.35}">${esc(line)}</text>`;
    });
  }
  return s;
}

/* ------------------------------------------------------------------ */
/* Ana kare                                                            */
/* ------------------------------------------------------------------ */

export function renderFrameSvg({
  lesson,
  scene,
  sceneIndex,
  sceneCount,
  progress,
  t,
  localT,
  sceneDuration,
  width = 1280,
  height = 720,
}) {
  const palette = accentFor(lesson.accent);
  const p = clamp01(progress);
  const fadeIn = clamp01(localT / 0.35);
  const fadeOut = clamp01((sceneDuration - localT) / 0.25);
  const fade = Math.min(fadeIn, fadeOut);
  const slideY = (1 - easeOut(fadeIn)) * 14;

  const aur1x = 230 + 70 * Math.sin(t * 0.33);
  const aur1y = 150 + 45 * Math.cos(t * 0.27);
  const aur2x = 1050 + 60 * Math.sin(t * 0.29 + 1.4);
  const aur2y = 590 + 45 * Math.cos(t * 0.24 + 0.6);
  const scanY = ((t * 95) % 860) - 90;

  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1280 720" font-family="Segoe UI, Arial, sans-serif">`;
  s += `<defs>`;
  s += `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#061019"/><stop offset="58%" stop-color="#0b1622"/><stop offset="100%" stop-color="#060f18"/></linearGradient>`;
  s += `<radialGradient id="aur1"><stop offset="0%" stop-color="${palette.from}" stop-opacity="0.42"/><stop offset="100%" stop-color="${palette.from}" stop-opacity="0"/></radialGradient>`;
  s += `<radialGradient id="aur2"><stop offset="0%" stop-color="${palette.to}" stop-opacity="0.3"/><stop offset="100%" stop-color="${palette.to}" stop-opacity="0"/></radialGradient>`;
  s += `<linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${palette.from}"/><stop offset="100%" stop-color="${palette.to}"/></linearGradient>`;
  s += `<linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${palette.to}" stop-opacity="0"/><stop offset="50%" stop-color="${palette.to}" stop-opacity="0.1"/><stop offset="100%" stop-color="${palette.to}" stop-opacity="0"/></linearGradient>`;
  s += `<pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#e2e8f0" stroke-opacity="0.06" stroke-width="1"/></pattern>`;
  s += `</defs>`;

  // Arka plan
  s += `<rect width="1280" height="720" fill="url(#bg)"/>`;
  s += `<circle cx="${aur1x.toFixed(1)}" cy="${aur1y.toFixed(1)}" r="330" fill="url(#aur1)"/>`;
  s += `<circle cx="${aur2x.toFixed(1)}" cy="${aur2y.toFixed(1)}" r="360" fill="url(#aur2)"/>`;
  s += `<rect width="1280" height="720" fill="url(#grid)"/>`;
  s += `<rect x="0" y="${scanY.toFixed(1)}" width="1280" height="90" fill="url(#scanGrad)"/>`;

  // Parçacıklar
  for (let i = 0; i < 22; i += 1) {
    const left = 5 + ((i * 41) % 90);
    const top = 8 + ((i * 57) % 78);
    const size = 2 + (i % 3) * 2;
    const px = (left / 100) * 1280;
    const py = (top / 100) * 720 + Math.sin(t * 0.8 + i) * 10;
    const op = 0.12 + 0.28 * pulse(t, 1.1, i * 0.7);
    s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${size / 2}" fill="${palette.to}" fill-opacity="${op.toFixed(2)}"/>`;
  }

  // Köşe çerçeveleri
  s += `<path d="M24 54 V24 H54" fill="none" stroke="${palette.to}" stroke-opacity="0.55" stroke-width="2.5" stroke-linecap="round"/>`;
  s += `<path d="M1256 666 V696 H1226" fill="none" stroke="${palette.to}" stroke-opacity="0.55" stroke-width="2.5" stroke-linecap="round"/>`;

  // Üst bilgi
  const kindLabel = KIND_LABEL[scene.kind] ?? 'DERS';
  const badgeW = textWidth(kindLabel, 12, true) + 30;
  s += `<rect x="60" y="22" width="${badgeW.toFixed(1)}" height="28" rx="14" fill="${palette.from}" fill-opacity="0.28" stroke="${palette.to}" stroke-opacity="0.55" stroke-width="1.2"/>`;
  s += `<text x="${(60 + badgeW / 2).toFixed(1)}" y="41" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="1.2" fill="${palette.soft}">${esc(kindLabel)}</text>`;
  s += `<text x="${(60 + badgeW + 14).toFixed(1)}" y="41" font-size="14" fill="#94a3b8">${esc(lesson.title)}</text>`;
  s += `<text x="1220" y="20" text-anchor="end" font-size="10" letter-spacing="1.4" fill="#64748b">TYMM · 9. SINIF BİYOLOJİ</text>`;
  const dotGap = 5;
  const dotWidths = Array.from({ length: sceneCount }, (_, i) => (i === sceneIndex ? 18 : 7));
  const dotsTotal = dotWidths.reduce((a, b) => a + b, 0) + dotGap * Math.max(0, sceneCount - 1);
  let dotX = 1220 - dotsTotal;
  dotWidths.forEach((w, i) => {
    const op = i === sceneIndex ? 1 : i < sceneIndex ? 0.65 : 0.3;
    s += `<rect x="${dotX.toFixed(1)}" y="32" width="${w}" height="7" rx="3.5" fill="${palette.to}" fill-opacity="${op}"/>`;
    dotX += w + dotGap;
  });

  // İçerik (sahne geçişiyle birlikte)
  s += `<g opacity="${fade.toFixed(3)}" transform="translate(0 ${slideY.toFixed(1)})">`;

  const titleSize = fitSize(scene.title, 1160, 36, true, 26);
  s += `<text x="60" y="112" font-size="${titleSize}" font-weight="700" fill="#ffffff">${esc(scene.title)}</text>`;
  if (scene.takeaway) {
    const takeSize = fitSize(scene.takeaway, 1160, 18, false, 14);
    s += `<text x="60" y="148" font-size="${takeSize}" fill="#9fb3c8">${esc(scene.takeaway)}</text>`;
  }
  const lineW = 72 * easeOut(localT / 0.6);
  s += `<rect x="60" y="160" width="${lineW.toFixed(1)}" height="3" rx="1.5" fill="url(#accentGrad)"/>`;

  // Görsel / soru kartı
  if (scene.quiz) {
    s += quizCard(scene, p, t);
  } else {
    s += `<g transform="translate(179 172) scale(1.44)">${sceneGraphic(scene, p, t)}</g>`;
  }

  // Altyazı
  if (scene.caption) {
    const capLines = wrapText(scene.caption, 1080, 18, false, 2);
    s += `<rect x="60" y="556" width="1160" height="66" rx="12" fill="#0b1622" fill-opacity="0.82" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.2"/>`;
    if (capLines.length === 1) {
      s += `<text x="640" y="596" text-anchor="middle" font-size="18" fill="#e2e8f0">${esc(capLines[0])}</text>`;
    } else {
      s += `<text x="640" y="584" text-anchor="middle" font-size="18" fill="#e2e8f0">${esc(capLines[0])}</text>`;
      s += `<text x="640" y="608" text-anchor="middle" font-size="18" fill="#e2e8f0">${esc(capLines[1])}</text>`;
    }
  }

  // Kavram etiketleri
  if (!scene.quiz && Array.isArray(scene.terms) && scene.terms.length) {
    let chipX = 60;
    scene.terms.slice(0, 4).forEach((term, i) => {
      const w = textWidth(term, 13, false) + 24;
      if (chipX + w > 1220) return;
      const chipOp = clamp01((localT - 0.25 - i * 0.12) / 0.3);
      s += `<g opacity="${chipOp.toFixed(2)}">`;
      s += `<rect x="${chipX.toFixed(1)}" y="630" width="${w.toFixed(1)}" height="28" rx="8" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1"/>`;
      s += `<text x="${(chipX + 12).toFixed(1)}" y="649" font-size="13" fill="#cbd5e1">${esc(term)}</text>`;
      s += `</g>`;
      chipX += w + 10;
    });
  }

  // İlerleme çubuğu
  s += `<rect x="60" y="680" width="1160" height="6" rx="3" fill="#ffffff" fill-opacity="0.1"/>`;
  s += `<rect x="60" y="680" width="${(1160 * p).toFixed(1)}" height="6" rx="3" fill="url(#accentGrad)"/>`;
  s += `<text x="60" y="706" font-size="11" letter-spacing="1.2" fill="#64748b">BIOVERSE · 9. SINIF BİYOLOJİ</text>`;
  s += `<text x="1220" y="706" text-anchor="end" font-size="11" fill="#64748b">Sahne ${sceneIndex + 1} / ${sceneCount}</text>`;

  s += `</g>`;
  s += `</svg>`;
  return s;
}
