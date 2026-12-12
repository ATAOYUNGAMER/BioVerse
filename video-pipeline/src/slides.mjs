import sharp from 'sharp';

/**
 * Whiteboard-style SVG slide generator for 1920×1080 lesson videos.
 * Light paper background, ink typography, highlighted names/terms from the
 * narration, and a chapter strip - closer to a classroom explainer than a
 * neon tech deck. Every layout is deterministic for a given scene.
 */

const WIDTH = 1920;
const HEIGHT = 1080;
const MARGIN = 96;

const KIND_STYLE = {
  intro: { label: 'GİRİŞ', accent: '#0d9488', soft: '#ccfbf1' },
  concept: { label: 'KAVRAM', accent: '#0284c7', soft: '#e0f2fe' },
  comparison: { label: 'KARŞILAŞTIRMA', accent: '#b45309', soft: '#fef3c7' },
  example: { label: 'ÖRNEK SORU', accent: '#7c3aed', soft: '#ede9fe' },
  summary: { label: 'ÖZET', accent: '#be185d', soft: '#fce7f3' },
};

const FONT = "'Segoe UI', 'Arial', 'Helvetica Neue', sans-serif";
const MONO = "'Consolas', 'Courier New', monospace";

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** Greedy word wrap by character budget (SVG has no automatic wrapping). */
function wrapText(text, maxChars) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/** First one or two sentences of the narration, used as an on-slide kicker. */
function leadSentence(text, maxChars = 210) {
  const sentences = String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?…])\s+/)
    .filter(Boolean);
  let lead = '';
  for (const sentence of sentences.slice(0, 2)) {
    if ((lead + ' ' + sentence).trim().length > maxChars) break;
    lead = `${lead} ${sentence}`.trim();
  }
  if (!lead) lead = sentences[0] || '';
  return lead.length > maxChars ? `${lead.slice(0, maxChars - 1).trimEnd()}…` : lead;
}

function textBlock(lines, { x, y, lineHeight, size, fill = '#1f2937', weight = 400, italic = false, anchor }) {
  return lines
    .map(
      (line, i) =>
        `<text x="${x}" y="${y + i * lineHeight}" ${anchor ? `text-anchor="${anchor}"` : ''} font-family="${FONT}" font-size="${size}" font-weight="${weight}" ${italic ? 'font-style="italic"' : ''} fill="${escapeXml(fill)}">${escapeXml(line)}</text>`,
    )
    .join('\n');
}

const HIGHLIGHT_STOPWORDS = new Set([
  'Bir', 'Bu', 'Şu', 'Her', 'Bazı', 'Çoğu', 'İki', 'Üç', 'Dört', 'Beş', 'Altı', 'Yedi', 'Sekiz', 'Dokuz', 'On',
  'Ayrıca', 'Böylece', 'Ancak', 'Fakat', 'Yani', 'Örneğin', 'Sonuç', 'Özet', 'Bugün', 'Şimdi', 'Önce', 'Sonra',
  'Düşün', 'Cevap', 'Soru', 'Mini', 'Günlük', 'Hayat', 'Sık', 'Yanlış', 'Doğru', 'İpucu', 'Sınav', 'Çözümlü',
  'Örnek', 'Görsel', 'Anahtar', 'Kavram', 'Bağlantı', 'Merak', 'Uyandırma', 'Çekirdek', 'Bilgi', 'Model',
  'Tür', 'Türk', 'Türkçe', 'Bilim', 'Bilimsel', 'Biyoloji', 'Canlı', 'Canlılar', 'Hücre', 'Hücreler',
  'Dünya', 'Dünya’nın', 'Türkiye', 'Türkiye’de', 'Chrome', 'Edge',
]);

/**
 * Pulls person names and technical terms out of the narration so the slide
 * can show them while the voice talks about them (e.g. "Akşemseddin").
 */
export function extractHighlights(text) {
  const found = [];
  const sentences = String(text).split(/(?<=[.!?…])\s+/);
  for (const sentence of sentences) {
    const words = sentence.split(/\s+/);
    // Skip the capital that merely starts the sentence.
    for (const raw of words.slice(1)) {
      const token = raw.replace(/^[("'“”]+|[),.;:!?"'“”]+$/g, '');
      const base = token.split('’')[0].split("'")[0];
      if (base.length < 3) continue;
      if (/^[A-ZÇĞİÖŞÜ][A-ZÇĞİÖŞÜ0-9-]+$/.test(base) && base.length >= 2) {
        // Acronyms such as DNA, ATP, RNA, IUCN.
        if (!found.includes(base)) found.push(base);
      } else if (/^[A-ZÇĞİÖŞÜ][a-zçğıöşü]{2,}$/.test(base) && !HIGHLIGHT_STOPWORDS.has(base)) {
        if (!found.includes(base)) found.push(base);
      }
    }
  }
  return found.slice(0, 4);
}

function highlightChips(terms, { x, y, accent }) {
  if (terms.length === 0) return '';
  let cursor = x;
  const parts = terms.map((term) => {
    const width = term.length * 14 + 44;
    const chip = `<g>
      <rect x="${cursor}" y="${y}" width="${width}" height="44" rx="22" fill="#ffffff" stroke="${accent}" stroke-width="2" />
      <text x="${cursor + width / 2}" y="${y + 29}" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="700" fill="${accent}">${escapeXml(term)}</text>
    </g>`;
    cursor += width + 12;
    return chip;
  });
  return `<g>
    <text x="${x}" y="${y - 12}" font-family="${MONO}" font-size="15" letter-spacing="2" fill="#94a3b8">ŞU AN ANLATILAN</text>
    ${parts.join('\n')}
  </g>`;
}

function bulletCards(bullets, { x, y, width, accent }) {
  let cursor = y;
  return bullets
    .map((bullet, i) => {
      const lines = wrapText(bullet, Math.floor((width - 130) / 16));
      const height = 30 + lines.length * 36;
      const block = `<g>
    <rect x="${x}" y="${cursor}" width="${width}" height="${height}" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
    <circle cx="${x + 42}" cy="${cursor + height / 2}" r="20" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="2" />
    <text x="${x + 42}" y="${cursor + height / 2 + 8}" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="800" fill="${accent}">${i + 1}</text>
    ${textBlock(lines, { x: x + 86, y: cursor + 42, lineHeight: 34, size: 26, fill: '#1e293b' })}
  </g>`;
      cursor += height + 16;
      return block;
    })
    .join('\n');
}

function comparisonTable(table, { x, y, width, accent }) {
  const cols = table.headers.length;
  const colWidth = width / cols;
  const rowHeight = 64;
  const headerHeight = 58;
  const totalHeight = headerHeight + table.rows.length * rowHeight + 10;
  let out = `<rect x="${x}" y="${y}" width="${width}" height="${totalHeight}" rx="20" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />`;
  table.headers.forEach((header, c) => {
    out += `<rect x="${x + c * colWidth + 4}" y="${y + 4}" width="${colWidth - 8}" height="${headerHeight - 8}" rx="12" fill="${accent}" fill-opacity="0.12" />`;
    out += textBlock(wrapText(header, Math.floor(colWidth / 14)), {
      x: x + c * colWidth + 18,
      y: y + 36,
      lineHeight: 26,
      size: 22,
      weight: 700,
      fill: accent,
    });
  });
  table.rows.forEach((row, r) => {
    const rowY = y + headerHeight + r * rowHeight;
    if (r % 2 === 1) out += `<rect x="${x + 4}" y="${rowY}" width="${width - 8}" height="${rowHeight}" fill="#f8fafc" />`;
    row.forEach((cell, c) => {
      out += textBlock(wrapText(cell, Math.floor(colWidth / 11)), {
        x: x + c * colWidth + 18,
        y: rowY + 34,
        lineHeight: 24,
        size: 20,
        fill: c === 0 ? '#475569' : '#0f172a',
        weight: c === 0 ? 700 : 400,
      });
    });
  });
  return out;
}

function questionPanel(scene, { x, y, width, accent }) {
  let out = `<rect x="${x}" y="${y}" width="${width}" height="150" rx="20" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="2" />`;
  out += textBlock(wrapText(scene.question || '', Math.floor((width - 80) / 14)), {
    x: x + 34,
    y: y + 46,
    lineHeight: 34,
    size: 27,
    weight: 600,
    fill: '#1e293b',
  });
  let cursor = y + 182;
  (scene.answerSteps || []).forEach((step, i) => {
    const lines = wrapText(step, Math.floor((width - 140) / 12.5));
    const height = 30 + lines.length * 30;
    out += `<circle cx="${x + 30}" cy="${cursor + 24}" r="17" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2" />`;
    out += `<text x="${x + 30}" y="${cursor + 31}" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" fill="${accent}">${i + 1}</text>`;
    out += textBlock(lines, { x: x + 62, y: cursor + 30, lineHeight: 28, size: 22, fill: '#334155' });
    cursor += height + 10;
  });
  return out;
}

function diagramPanel(kind, { x, y, size, accent }) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  const frame = `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="24" fill="#ffffff" stroke="#e2e8f0" stroke-width="2" />
    <rect x="${x + 18}" y="${y + 18}" width="74" height="30" rx="15" fill="${accent}" fill-opacity="0.1" />
    <text x="${x + 55}" y="${y + 38}" text-anchor="middle" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${accent}">ŞEKİL</text>`;
  const caption = (text) =>
    `<text x="${cx}" y="${y + size - 26}" text-anchor="middle" font-family="${FONT}" font-size="19" fill="#64748b">${escapeXml(text)}</text>`;

  if (kind === 'membrane') {
    const heads = [];
    for (let i = 0; i < 14; i += 1) {
      const px = x + 42 + i * ((size - 84) / 13);
      heads.push(`<circle cx="${px.toFixed(1)}" cy="${y + 150}" r="11" fill="#0284c7" />
      <path d="M${px.toFixed(1)} ${y + 161} v26" stroke="#c2863f" stroke-width="5" stroke-linecap="round" />
      <circle cx="${px.toFixed(1)}" cy="${y + size - 150}" r="11" fill="#0284c7" />
      <path d="M${px.toFixed(1)} ${y + size - 161} v-26" stroke="#c2863f" stroke-width="5" stroke-linecap="round" />`);
    }
    return `${frame}
      <path d="M${x + size * 0.22} ${y + 187} v${size - 374} a70 70 0 0 0 140 0 v-${size - 374} a70 70 0 0 0 -140 0 Z" fill="#34d399" fill-opacity="0.18" stroke="#0d9488" stroke-width="4" />
      ${heads.join('\n')}
      ${caption('Fosfolipit çift tabaka + taşıyıcı protein')}`;
  }
  if (kind === 'osmosis') {
    return `${frame}
      <rect x="${x + 40}" y="${y + 74}" width="${size - 80}" height="${size - 190}" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" />
      <line x1="${cx}" y1="${y + 74}" x2="${cx}" y2="${y + size - 116}" stroke="#334155" stroke-width="4" stroke-dasharray="10 8" />
      ${Array.from({ length: 9 }, (_, i) => `<circle cx="${x + 70 + (i % 3) * 34}" cy="${y + 124 + Math.floor(i / 3) * 34}" r="8" fill="#c2863f" />`).join('')}
      ${Array.from({ length: 3 }, (_, i) => `<circle cx="${x + size - 100 + (i % 2) * 26}" cy="${y + 154 + i * 30}" r="8" fill="#c2863f" />`).join('')}
      <path d="M${cx - 30} ${y + size / 2} h-50 m14 -12 l-14 12 l14 12" stroke="#0d9488" stroke-width="5" fill="none" stroke-linecap="round" />
      <text x="${x + 85}" y="${y + size - 84}" font-family="${FONT}" font-size="19" fill="#64748b">Hipertonik</text>
      <text x="${x + size - 135}" y="${y + size - 84}" font-family="${FONT}" font-size="19" fill="#64748b">Hipotonik</text>
      ${caption('Su, az yoğun ortamdan çok yoğun ortama geçer')}`;
  }
  if (kind === 'dna') {
    return `${frame}
      <path d="M${x + 100} ${y + 100} C ${x + size - 100} ${y + 210}, ${x + 100} ${y + 260}, ${x + size - 100} ${y + 370}" fill="none" stroke="#0284c7" stroke-width="6" />
      <path d="M${x + size - 100} ${y + 100} C ${x + 100} ${y + 210}, ${x + size - 100} ${y + 260}, ${x + 100} ${y + 370}" fill="none" stroke="#0d9488" stroke-width="6" />
      ${Array.from({ length: 9 }, (_, i) => {
        const t = i / 8;
        const yy = y + 100 + t * 270;
        return `<line x1="${x + 100 + Math.sin(t * Math.PI * 2) * 90}" y1="${yy}" x2="${x + size - 100 + Math.sin(t * Math.PI * 2) * 90}" y2="${yy}" stroke="#c2863f" stroke-width="4" opacity="0.8" />`;
      }).join('')}
      ${caption('Çift sarmal · baz çiftleri')}`;
  }
  if (kind === 'graph') {
    return `${frame}
      <path d="M${x + 90} ${y + size - 110} H${x + size - 70} M${x + 90} ${y + size - 110} V${y + 100}" stroke="#94a3b8" stroke-width="4" fill="none" />
      <path d="M${x + 90} ${y + size - 140} C ${x + 180} ${y + 160}, ${x + 260} ${y + 140}, ${x + size - 110} ${y + 280}" fill="none" stroke="#0d9488" stroke-width="6" />
      <path d="M${x + 90} ${y + 190} L${x + size - 110} ${y + 280}" stroke="#c2863f" stroke-width="4" stroke-dasharray="8 8" fill="none" />
      <text x="${x + 105}" y="${y + 90}" font-family="${FONT}" font-size="19" fill="#64748b">Hız</text>
      <text x="${x + size - 130}" y="${y + size - 72}" font-family="${FONT}" font-size="19" fill="#64748b">Değişken</text>
      ${caption('Değişken arttıkça tepki hızı değişir')}`;
  }
  if (kind === 'enzyme') {
    return `${frame}
      <path d="M${x + 110} ${y + 330} a95 95 0 0 1 0 -180 a95 95 0 0 1 150 -40 a95 95 0 0 1 120 80 a95 95 0 0 1 -20 150 z" fill="#0d9488" fill-opacity="0.18" stroke="#0f766e" stroke-width="4" />
      <path d="M${x + 220} ${y + 180} q40 45 0 90" fill="none" stroke="#0f766e" stroke-width="5" />
      <ellipse cx="${cx + 40}" cy="${y + 180}" rx="36" ry="22" fill="#c2863f" fill-opacity="0.55" stroke="#b45309" stroke-width="3" />
      <ellipse cx="${cx + 40}" cy="${y + 300}" rx="28" ry="16" fill="#c2863f" fill-opacity="0.4" stroke="#b45309" stroke-width="3" />
      <text x="${x + 70}" y="${y + 400}" font-family="${FONT}" font-size="18" fill="#64748b">Enzim</text>
      <text x="${x + 300}" y="${y + 400}" font-family="${FONT}" font-size="18" fill="#64748b">Substrat → ürün</text>
      ${caption('Anahtar–kilit modeli · aktif bölge')}`;
  }
  if (kind === 'protein') {
    const beads = Array.from({ length: 12 }, (_, i) => {
      const ang = (i / 12) * Math.PI * 2.2;
      const r = 120 + Math.sin(i * 1.3) * 26;
      return `<circle cx="${(cx + Math.cos(ang) * r).toFixed(1)}" cy="${(y + 270 + Math.sin(ang) * r * 0.78).toFixed(1)}" r="16" fill="${i % 2 ? '#0d9488' : '#c2863f'}" fill-opacity="0.75" />`;
    }).join('');
    return `${frame}
      ${beads}
      <path d="M${x + 130} ${y + 150} C ${x + 260} ${y + 110}, ${x + 380} ${y + 220}, ${x + 420} ${y + 170}" fill="none" stroke="#94a3b8" stroke-width="4" stroke-dasharray="6 6" />
      ${caption('Amino asit zinciri → üç boyutlu katlanma')}`;
  }
  if (kind === 'taxonomy') {
    const rootY = y + 150;
    const leafY = y + 360;
    const xs = [x + 160, x + 300, x + 440];
    return `${frame}
      <circle cx="${cx}" cy="${rootY}" r="30" fill="#0d9488" fill-opacity="0.2" stroke="#0f766e" stroke-width="4" />
      <line x1="${cx}" y1="${rootY + 30}" x2="${cx}" y2="${y + 250}" stroke="#94a3b8" stroke-width="4" />
      <line x1="${xs[0]}" y1="${y + 250}" x2="${xs[2]}" y2="${y + 250}" stroke="#94a3b8" stroke-width="4" />
      ${xs.map((px) => `<line x1="${px}" y1="${y + 250}" x2="${px}" y2="${leafY - 22}" stroke="#94a3b8" stroke-width="4" />`).join('')}
      ${xs.map((px) => `<circle cx="${px}" cy="${leafY}" r="20" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="3" />`).join('')}
      ${caption('Ortak ata → dallanan soyağacı')}`;
  }
  if (kind === 'microscope') {
    return `${frame}
      <path d="M${x + 180} ${y + 120} h120 l30 120 v240 h-180 v-240 z" fill="#e2e8f0" stroke="#334155" stroke-width="4" />
      <rect x="${x + 210}" y="${y + 160}" width="60" height="190" rx="10" fill="#0284c7" fill-opacity="0.28" stroke="#0284c7" stroke-width="3" />
      <circle cx="${cx}" cy="${y + 420}" r="46" fill="#c2863f" fill-opacity="0.4" stroke="#b45309" stroke-width="3" />
      <path d="M${x + 120} ${y + 480} h240" stroke="#334155" stroke-width="7" stroke-linecap="round" />
      ${caption('Işık mikroskobu · büyütme ve odaklama')}`;
  }
  if (kind === 'leaf') {
    return `${frame}
      <circle cx="${x + size - 150}" cy="${y + 140}" r="46" fill="#eab308" fill-opacity="0.35" />
      ${Array.from({ length: 6 }, (_, i) => `<line x1="${x + size - 190 - i * 6}" y1="${y + 200 + i * 18}" x2="${x + size - 260 - i * 10}" y2="${y + 260 + i * 22}" stroke="#eab308" stroke-width="4" stroke-linecap="round" opacity="0.7" />`).join('')}
      <path d="M${cx} ${y + 430} C ${x + 130} ${y + 320}, ${x + 150} ${y + 180}, ${cx} ${y + 150} C ${x + size - 150} ${y + 180}, ${x + size - 130} ${y + 320}, ${cx} ${y + 430} Z" fill="#34d399" fill-opacity="0.3" stroke="#0f766e" stroke-width="4" />
      <path d="M${cx} ${y + 430} V${y + 160}" stroke="#0f766e" stroke-width="4" />
      ${caption('Işık enerjisi → kloroplastta kimyasal enerji')}`;
  }
  if (kind === 'molecule') {
    return `${frame}
      ${Array.from({ length: 6 }, (_, i) => {
        const ang = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const px = cx + Math.cos(ang) * 150;
        const py = y + 260 + Math.sin(ang) * 150;
        return `<line x1="${cx}" y1="${y + 260}" x2="${px}" y2="${py}" stroke="#94a3b8" stroke-width="5" />
        <circle cx="${px}" cy="${py}" r="26" fill="${i % 2 ? '#0d9488' : '#0284c7'}" fill-opacity="0.65" stroke="#475569" stroke-width="2" />`;
      }).join('')}
      <circle cx="${cx}" cy="${y + 260}" r="34" fill="#c2863f" fill-opacity="0.7" stroke="#475569" stroke-width="2" />
      ${caption('Molekül modeli · atomlar ve bağlar')}`;
  }
  if (kind === 'method') {
    const steps = ['Gözlem', 'Soru', 'Hipotez', 'Deney'];
    return `${frame}
      ${steps.map((s, i) => {
        const px = x + 70 + i * 120;
        return `<rect x="${px}" y="${y + 210}" width="96" height="96" rx="18" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="3" />
        <text x="${px + 48}" y="${y + 268}" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="700" fill="${accent}">${s}</text>
        ${i < steps.length - 1 ? `<path d="M${px + 100} ${y + 258} h16 m-6 -6 l6 6 l-6 6" stroke="#94a3b8" stroke-width="4" fill="none" />` : ''}`;
      }).join('')}
      ${caption('Bilimsel yöntem basamakları')}`;
  }
  if (kind === 'ecosystem') {
    return `${frame}
      <path d="M${cx} ${y + 150} L${x + 120} ${y + 400} H${x + size - 120} Z" fill="#34d399" fill-opacity="0.18" stroke="#0f766e" stroke-width="4" />
      <circle cx="${cx}" cy="${y + 250}" r="20" fill="#0d9488" fill-opacity="0.5" />
      <circle cx="${cx - 70}" cy="${y + 320}" r="16" fill="#0284c7" fill-opacity="0.5" />
      <circle cx="${cx + 70}" cy="${y + 320}" r="16" fill="#0284c7" fill-opacity="0.5" />
      <circle cx="${cx - 130}" cy="${y + 390}" r="14" fill="#c2863f" fill-opacity="0.6" />
      <circle cx="${cx}" cy="${y + 390}" r="14" fill="#c2863f" fill-opacity="0.6" />
      <circle cx="${cx + 130}" cy="${y + 390}" r="14" fill="#c2863f" fill-opacity="0.6" />
      ${caption('Besin piramidi · enerji akışı')}`;
  }
  if (kind === 'water') {
    return `${frame}
      <circle cx="${cx}" cy="${y + 250}" r="44" fill="#ef4444" fill-opacity="0.3" stroke="#b91c1c" stroke-width="3" />
      <circle cx="${cx - 100}" cy="${y + 320}" r="30" fill="#0284c7" fill-opacity="0.35" stroke="#0369a1" stroke-width="3" />
      <circle cx="${cx + 100}" cy="${y + 320}" r="30" fill="#0284c7" fill-opacity="0.35" stroke="#0369a1" stroke-width="3" />
      <line x1="${cx}" y1="${y + 250}" x2="${cx - 100}" y2="${y + 320}" stroke="#94a3b8" stroke-width="6" />
      <line x1="${cx}" y1="${y + 250}" x2="${cx + 100}" y2="${y + 320}" stroke="#94a3b8" stroke-width="6" />
      ${caption('Su molekülü · polar kovalent bağlar')}`;
  }
  return `${frame}
    <circle cx="${cx}" cy="${cy}" r="${size * 0.27}" fill="#34d399" fill-opacity="0.14" stroke="#0d9488" stroke-width="4" />
    <circle cx="${cx + 16}" cy="${cy - 12}" r="${size * 0.085}" fill="#0284c7" fill-opacity="0.4" stroke="#0284c7" stroke-width="3" />
    ${Array.from({ length: 5 }, (_, i) => `<ellipse cx="${cx - 70 + i * 28}" cy="${cy + 60 + (i % 2) * 16}" rx="16" ry="9" fill="#c2863f" fill-opacity="0.7" />`).join('')}
    ${caption('Hücre kesiti · organeller')}`;
}

const DIAGRAM_RULES = [
  { keys: ['osmoz', 'difüzyon'], kind: 'osmosis' },
  { keys: ['zar', 'geçiş', 'taşıma', 'por'], kind: 'membrane' },
  { keys: ['enzim', 'kataliz', 'aktivasyon'], kind: 'enzyme' },
  { keys: ['dna', 'rna', 'gen', 'replikasyon', 'kalıtım'], kind: 'dna' },
  { keys: ['protein', 'amino asit'], kind: 'protein' },
  { keys: ['fotosentez', 'kloroplast', 'yaprak'], kind: 'leaf' },
  { keys: ['taksonomi', 'sınıflandırma', 'domain', 'soyağacı'], kind: 'taxonomy' },
  { keys: ['mikroskop', 'hücre'], kind: 'microscope' },
  { keys: ['molekül', 'su', 'mineral', 'vitamin', 'karbonhidrat', 'yağ'], kind: 'molecule' },
  { keys: ['yöntem', 'deney', 'hipotez', 'bilimsel'], kind: 'method' },
  { keys: ['ekosistem', 'biyoçeşitlilik', 'popülasyon', 'besin'], kind: 'ecosystem' },
  { keys: ['grafik', 'hız', 'sıcaklık', 'ph'], kind: 'graph' },
];

/** Chooses a figure automatically so every slide carries a visual, not only the ones with an explicit diagram. */
export function pickDiagram(topic, scene, index) {
  if (scene.diagram) return scene.diagram;
  const haystack = `${topic.id} ${topic.title || ''} ${scene.title || ''} ${scene.narration || ''}`.toLocaleLowerCase('tr-TR');
  for (const rule of DIAGRAM_RULES) {
    if (rule.keys.some((key) => haystack.includes(key))) return rule.kind;
  }
  return index % 2 === 0 ? 'cell' : 'molecule';
}

/**
 * Text of the narration that the lead sentence did not already show. Used to
 * fill the left column on sparse slides instead of leaving a large empty area.
 */
function remainingNarration(narration, lead) {
  const norm = String(narration || '').replace(/\s+/g, ' ').trim();
  const trimmed = String(lead || '').replace(/…$/, '').trim();
  if (!trimmed || lead.endsWith('…') || !norm.startsWith(trimmed)) return '';
  return norm.slice(trimmed.length).replace(/^[\s,;:.!?-]+/, '').trim();
}

/** Soft "devamı" card that turns leftover narration into readable study notes. */
function detailCard(text, { x, y, width, accent, soft, maxLines }) {
  if (!text || maxLines < 2) return '';
  const all = wrapText(text, Math.floor(width / 13.4));
  if (all.length < 1) return '';
  const lines = all.slice(0, maxLines);
  if (all.length > maxLines) {
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/[\s,;:.]+$/, '')}…`;
  }
  const height = 52 + lines.length * 27 + 10;
  return `<g>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="16" fill="${soft}" stroke="${accent}" stroke-opacity="0.28" stroke-width="2" />
    <rect x="${x}" y="${y}" width="7" height="${height}" rx="4" fill="${accent}" fill-opacity="0.7" />
    <text x="${x + 30}" y="${y + 30}" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${accent}">ANLATIMDAN</text>
    ${textBlock(lines, { x: x + 30, y: y + 58, lineHeight: 27, size: 20, fill: '#334155' })}
  </g>`;
}

/**
 * Builds one slide as SVG.
 * @param {{ topic: import('./schema.mjs').Topic, scene: import('./schema.mjs').TopicScene, index: number, total: number }} input
 */
export function renderSlide({ topic, scene, index, total }) {
  const style = KIND_STYLE[scene.kind] || KIND_STYLE.concept;
  const progress = (index + 1) / total;
  const contentTop = 330;
  const hasTable = Boolean(scene.table);
  const hasQuestion = Boolean(scene.question);
  const diagramKind = hasTable ? null : pickDiagram(topic, scene, index);
  const hasDiagram = Boolean(diagramKind);
  const leftWidth = hasDiagram ? 1060 : WIDTH - MARGIN * 2;
  const highlights = extractHighlights(scene.narration);

  const titleLines = wrapText(scene.title, hasDiagram ? 30 : 44);
  const titleHeight = titleLines.length * 72;
  const subtitleLines = scene.subtitle ? wrapText(scene.subtitle, 95) : [];
  const subtitleBottom = 258 + titleHeight + 8 + Math.max(0, subtitleLines.length - 1) * 38;
  const chips = highlightChips(highlights, { x: MARGIN, y: subtitleBottom + 46, accent: style.accent });
  const lead = hasTable ? '' : leadSentence(scene.narration).trim();
  const leadWithoutSubtitle =
    lead && scene.subtitle
      ? lead.toLocaleLowerCase('tr-TR').endsWith(scene.subtitle.toLocaleLowerCase('tr-TR'))
        ? lead.slice(0, lead.length - scene.subtitle.length).trim()
        : lead
      : lead;
  const leadLines = leadWithoutSubtitle && leadWithoutSubtitle.length >= 45
    ? wrapText(leadWithoutSubtitle, hasDiagram ? 80 : 100)
    : [];
  const leadY = highlights.length > 0 ? subtitleBottom + 46 + 62 : subtitleBottom + 28;
  const leadHeight = leadLines.length ? leadLines.length * 30 + 12 : 0;
  const contentY = leadLines.length ? leadY + leadHeight + 26 : subtitleBottom + 44;

  let content = '';
  if (chips) content += chips;
  if (leadLines.length) {
    content += `<g>
      <rect x="${MARGIN}" y="${leadY - 6}" width="7" height="${leadHeight}" rx="4" fill="${style.accent}" fill-opacity="0.6" />
      ${textBlock(leadLines, { x: MARGIN + 26, y: leadY + 18, lineHeight: 30, size: 23, italic: true, fill: '#475569' })}
    </g>`;
  }
  if (scene.bullets?.length && !hasTable) {
    content += bulletCards(scene.bullets, {
      x: MARGIN,
      y: contentY,
      width: leftWidth,
      accent: style.accent,
    });
  }

  // On slides with few bullets a lot of the canvas would stay blank; fill it
  // with the part of the narration the lead sentence did not cover.
  const bulletCount = scene.bullets?.length && !hasTable ? scene.bullets.length : 0;
  if (!hasTable && !hasQuestion && bulletCount <= 2) {
    const rest = remainingNarration(scene.narration, lead);
    const noteTop = scene.note ? (hasDiagram ? HEIGHT - 216 : HEIGHT - 196) : HEIGHT - 130;
    const cardY = (bulletCount ? contentY + bulletCount * 96 : contentY) + 22;
    const available = noteTop - 18 - cardY;
    const maxLines = Math.floor((available - 62) / 27);
    if (rest.length >= 50 && maxLines >= 2) {
      content += detailCard(rest, {
        x: MARGIN,
        y: cardY,
        width: leftWidth,
        accent: style.accent,
        soft: style.soft,
        maxLines,
      });
    }
  }
  if (hasTable) {
    content += comparisonTable(scene.table, {
      x: MARGIN,
      y: contentTop + titleHeight + 60,
      width: hasDiagram ? leftWidth : WIDTH - MARGIN * 2,
      accent: style.accent,
    });
  }
  if (hasQuestion) {
    const y = scene.bullets?.length
      ? contentY + scene.bullets.length * 96
      : contentY;
    content += questionPanel(scene, { x: MARGIN, y, width: leftWidth, accent: style.accent });
  }
  if (hasDiagram) {
    content += diagramPanel(diagramKind, {
      x: WIDTH - MARGIN - 500,
      y: contentTop + 10,
      size: 500,
      accent: style.accent,
    });
  }

  const noteLines = scene.note ? wrapText(scene.note, hasDiagram ? 44 : 110) : [];
  const note = scene.note
    ? hasDiagram
      ? `<g>
          <rect x="${WIDTH - MARGIN - 500}" y="${HEIGHT - 216}" width="500" height="88" rx="14" fill="${style.soft}" stroke="${style.accent}" stroke-opacity="0.45" stroke-width="2" />
          <rect x="${WIDTH - MARGIN - 500}" y="${HEIGHT - 216}" width="8" height="88" rx="4" fill="${style.accent}" />
          <text x="${WIDTH - MARGIN - 474}" y="${HEIGHT - 188}" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${style.accent}">AKLINDA KALSIN</text>
          ${textBlock(noteLines, { x: WIDTH - MARGIN - 474, y: HEIGHT - 162, lineHeight: 24, size: 19, fill: '#334155' })}
        </g>`
      : `<g>
          <rect x="${MARGIN}" y="${HEIGHT - 196}" width="${WIDTH - MARGIN * 2}" height="54" rx="14" fill="${style.soft}" stroke="${style.accent}" stroke-opacity="0.45" stroke-width="2" />
          <text x="${MARGIN + 24}" y="${HEIGHT - 161}" font-family="${FONT}" font-size="22" fill="#334155">${escapeXml(scene.note)}</text>
        </g>`
    : '';

  const chapterDots = Array.from({ length: total }, (_, i) => {
    const cx = WIDTH - MARGIN - (total - 1 - i) * 26;
    const active = i === index;
    const done = i < index;
    return `<circle cx="${cx}" cy="86" r="${active ? 7 : 5}" fill="${active ? style.accent : done ? '#94a3b8' : '#cbd5e1'}" />`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <pattern id="paper" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0 H0 V48" fill="none" stroke="#e2e8f0" stroke-width="1" />
    </pattern>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${style.accent}" />
      <stop offset="1" stop-color="#0d9488" />
    </linearGradient>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.07" />
    </filter>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#fbf8f1" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#paper)" />
  <rect x="0" y="0" width="${WIDTH}" height="12" fill="${style.accent}" />

  <g>
    <rect x="${MARGIN}" y="58" width="46" height="46" rx="12" fill="#0f172a" />
    <text x="${MARGIN + 23}" y="90" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" fill="#ffffff">B</text>
    <text x="${MARGIN + 60}" y="78" font-family="${FONT}" font-size="26" font-weight="800" fill="#0f172a" letter-spacing="1">BIOVERSE</text>
    <text x="${MARGIN + 60}" y="100" font-family="${MONO}" font-size="15" fill="#64748b">9. SINIF BİYOLOJİ · ${escapeXml(topic.unit)}</text>
    ${chapterDots}
    <text x="${WIDTH - MARGIN}" y="116" text-anchor="end" font-family="${MONO}" font-size="16" fill="#94a3b8">${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</text>
  </g>

  <g>
    <rect x="${MARGIN}" y="146" width="${style.label.length * 15 + 48}" height="40" rx="20" fill="${style.soft}" stroke="${style.accent}" stroke-opacity="0.6" />
    <text x="${MARGIN + 24}" y="173" font-family="${FONT}" font-size="19" font-weight="700" fill="${style.accent}" letter-spacing="2">${style.label}</text>
  </g>

  ${textBlock(titleLines, { x: MARGIN, y: 258, lineHeight: 72, size: 60, weight: 800, fill: '#0f172a' })}
  ${scene.subtitle ? textBlock(wrapText(scene.subtitle, 95), { x: MARGIN, y: 258 + titleHeight + 8, lineHeight: 38, size: 27, fill: '#64748b' }) : ''}

  ${content}
  ${note}

  <g>
    <rect x="${MARGIN}" y="${HEIGHT - 92}" width="${WIDTH - MARGIN * 2}" height="8" rx="4" fill="#e2e8f0" />
    <rect x="${MARGIN}" y="${HEIGHT - 92}" width="${(WIDTH - MARGIN * 2) * progress}" height="8" rx="4" fill="url(#bar)" />
    <text x="${MARGIN}" y="${HEIGHT - 48}" font-family="${MONO}" font-size="17" fill="#94a3b8">${escapeXml(topic.outcomes.join(' · '))}</text>
    <text x="${WIDTH - MARGIN}" y="${HEIGHT - 48}" text-anchor="end" font-family="${MONO}" font-size="17" fill="#94a3b8">BIOVERSE · KONU ANLATIMI</text>
  </g>
</svg>`;
}

/**
 * Renders an SVG string to a PNG file with sharp.
 * @param {string} svg
 * @param {string} outFile
 */
export async function slideToPng(svg, outFile) {
  await sharp(Buffer.from(svg, 'utf8'), { density: 144 })
    .resize(WIDTH, HEIGHT)
    .png()
    .toFile(outFile);
  return outFile;
}
