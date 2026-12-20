/**
 * 9. sınıf konu videolarının sahne görselleri (1152 × 396 koordinat alanı).
 * Her görsel, anlatım kelime zaman çizelgesi (o.at) ve sahne ilerlemesiyle (p)
 * sürekli hareket eder; hiçbir öğe sabit kalmaz.
 */
import {
  clamp01,
  lerp,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  pulse,
  rgba,
  text,
  measure,
  wrapText,
  panel,
  fillRR,
  circle,
  line,
  flowArrow,
  checkMark,
  blobPath,
  linGrad,
  radGrad,
  hexPoint,
} from './lesson-kit.mjs';

const pop = (localT, time, dur = 0.45) => {
  const u = clamp01((localT - time) / dur);
  return { u, a: easeOutCubic(clamp01(u * 1.6)), k: easeOutBack(u) };
};

function pill(ctx, x, y, label, o = {}) {
  const { color = '#34d399', alpha = 1, size = 14, weight = 700, textColor = '#e2e8f0', fillAlpha = 0.14 } = o;
  if (alpha <= 0.004) return 0;
  const w = measure(ctx, label, size, weight) + 28;
  ctx.save();
  ctx.globalAlpha *= alpha;
  fillRR(ctx, x, y, w, size + 16, (size + 16) / 2, rgba(color, fillAlpha));
  ctx.strokeStyle = rgba(color, 0.5);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, size + 16, (size + 16) / 2) : ctx.rect(x, y, w, size + 16);
  ctx.stroke();
  text(ctx, label, x + 14, y + size + 3, { size, weight, color: textColor });
  ctx.restore();
  return w;
}

/* ------------------------------------------------------------------ */
/* 1. Zaman çizelgesi                                                  */
/* ------------------------------------------------------------------ */
export function timelineVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  const nodes = [
    { year: '15. yy', label: 'Akşemseddin' },
    { year: '1665', label: 'Hooke' },
    { year: '1674', label: 'Leeuwenhoek' },
    { year: '1864', label: 'Pasteur' },
    { year: '1953', label: 'Franklin' },
    { year: '2012', label: 'CRISPR' },
  ];
  text(ctx, 'BİLİM TARİHİNDE DÖNÜM NOKTALARI', 26, 34, { size: 14, weight: 700, color: rgba(pal.soft, 0.9) });
  line(ctx, 26, 44, 300, 44, pal.to, 1.5, { alpha: 0.35 });
  const times = nodes.map((n, i) => at(n.label, 0.55 + (i * dur * 0.6) / nodes.length));
  let active = -1;
  for (let i = 0; i < nodes.length; i += 1) if (localT >= times[i]) active = i;
  const axisY = 224;
  const x0 = 64;
  const x1 = 1088;
  line(ctx, x0, axisY, x1, axisY, 'rgba(148,163,184,0.28)', 5);
  // tembel akış çizgileri
  for (let i = 0; i < 16; i += 1) {
    const fx = x0 + ((i * 67 + t * 46) % (x1 - x0));
    line(ctx, fx, axisY, fx + 10, axisY, 'rgba(226,232,240,0.16)', 3);
  }
  const head = lerp(x0, x1, easeOutCubic(p));
  ctx.save();
  ctx.strokeStyle = linGrad(ctx, x0, 0, x1, 0, [
    [0, pal.from],
    [1, pal.to],
  ]);
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, axisY);
  ctx.lineTo(head, axisY);
  ctx.stroke();
  ctx.restore();
  circle(ctx, head, axisY, 16 + 6 * pulse(t, 3), { fill: rgba(pal.to, 0.2) });
  circle(ctx, head, axisY, 7, { fill: '#f8fafc', glow: pal.to, glowBlur: 18 });

  nodes.forEach((node, i) => {
    const x = x0 + 40 + i * 189;
    const tm = times[i];
    const { a, k } = pop(localT, tm, 0.42);
    const passed = localT >= tm;
    const isActive = i === active;
    if (passed) {
      ctx.save();
      ctx.globalAlpha *= a;
      if (isActive) {
        circle(ctx, x, axisY, 30 + 6 * pulse(t, 2.6), { fill: rgba(pal.to, 0.12) });
        circle(ctx, x, axisY, 22, {
          stroke: rgba(pal.to, 0.85),
          lw: 2.5,
          dash: [9, 7],
          dashOffset: -t * 24,
        });
      }
      circle(ctx, x, axisY, 11 * (0.6 + 0.4 * k), {
        fill: isActive ? pal.to : rgba(pal.from, 0.95),
        stroke: isActive ? '#ffffff' : rgba(pal.soft, 0.8),
        lw: 2,
        glow: isActive ? pal.to : null,
        glowBlur: 16,
      });
      text(ctx, node.year, x, axisY - 46 - (1 - k) * 14, {
        size: 22,
        weight: 700,
        color: isActive ? '#ffffff' : '#cbd5e1',
        align: 'center',
        alpha: a,
      });
      text(ctx, node.label, x, axisY + 46 + (1 - k) * 10, {
        size: 17,
        weight: isActive ? 700 : 500,
        color: isActive ? pal.soft : '#94a3b8',
        align: 'center',
        alpha: a,
      });
      // yıla bağlanan ince çizgi
      line(ctx, x, axisY - 30, x, axisY - 16, rgba(pal.to, 0.5), 2, { alpha: a });
      ctx.restore();
    }
  });

  if (active >= 0) {
    const node = nodes[active];
    const a = clamp01((localT - times[active]) / 0.4);
    const yy = 330 + Math.sin(t * 1.8) * 3;
    ctx.save();
    ctx.globalAlpha *= a;
    const label = `${node.year} · ${node.label}`;
    panel(ctx, 26, yy - 28, measure(ctx, label, 16, 600) + 96, 42, {
      r: 21,
      fill: 'rgba(12,24,40,0.82)',
      stroke: rgba(pal.to, 0.45),
    });
    circle(ctx, 50, yy - 7, 5 + 1.5 * pulse(t, 4), { fill: pal.to });
    text(ctx, label, 66, yy - 1, { size: 16, weight: 600, color: '#e2e8f0' });
    ctx.restore();
  }
  for (let i = 0; i < 5; i += 1) {
    const u = (t * 0.18 + i * 0.21) % 1;
    const sx = lerp(80, 1060, u);
    circle(ctx, sx, axisY + Math.sin(t * 1.4 + i * 2) * 28, 2.4, { fill: rgba(pal.soft, 0.35 * Math.sin(Math.PI * u)) });
  }
}

/* ------------------------------------------------------------------ */
/* 2. Bilimsel yöntem akışı                                            */
/* ------------------------------------------------------------------ */
export function methodVisual(ctx, o) {
  const { t, localT, dur, pal, at } = o;
  const steps = ['Gözlem', 'Problem', 'Hipotez', 'Tahmin', 'Kontrollü deney', 'Veri', 'Analiz', 'Sonuç'];
  const times = steps.map((s, i) => at(s, 0.35 + (i * dur * 0.62) / steps.length));
  let active = -1;
  for (let i = 0; i < steps.length; i += 1) if (localT >= times[i]) active = i;
  const chipW = 236;
  const chipH = 78;
  const pos = (i) => ({ x: 34 + (i % 4) * 276, y: 44 + Math.floor(i / 4) * 132 });
  // akış okları
  steps.forEach((_, i) => {
    if (i % 4 === 3) return;
    const a = pos(i);
    const b = pos(i + 1);
    const show = clamp01((localT - times[i]) / 0.4);
    const on = i < active;
    flowArrow(ctx, a.x + chipW + 6, a.y + chipH / 2, b.x - 8, b.y + chipH / 2, {
      color: on ? pal.to : 'rgba(148,163,184,0.5)',
      lw: 3,
      alpha: show,
      t,
      head: 9,
    });
  });
  // döngü oku (8 → 1)
  const loopA = clamp01((localT - times[7]) / 0.6);
  if (loopA > 0.01) {
    ctx.save();
    ctx.globalAlpha *= loopA;
    ctx.strokeStyle = rgba('#fbbf24', 0.75);
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -t * 36;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(34 + 3 * 276 + chipW - 30, 44 + 132 + chipH + 8);
    ctx.bezierCurveTo(900, 386, 420, 386, 150, 200 + chipH + 12);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fbbf24';
    const u = (t * 0.35) % 1;
    const px = lerp(1000, 150, u);
    const py = 360 + Math.sin(u * Math.PI) * 26 - 12;
    ctx.globalAlpha *= Math.sin(Math.PI * u);
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    text(ctx, 'Sonuç yeni bir soru doğurursa döngü yeniden başlar', 576, 384, {
      size: 15,
      weight: 500,
      color: rgba('#fbbf24', 0.85),
      align: 'center',
      alpha: loopA,
    });
  }
  steps.forEach((step, i) => {
    const { x, y } = pos(i);
    const { a, k } = pop(localT, times[i], 0.45);
    if (a <= 0.004) return;
    const isActive = i === active;
    const passed = i < active;
    const lift = isActive ? 1 + 0.04 * pulse(t, 3) : 1;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate(x + chipW / 2, y + chipH / 2);
    ctx.scale(k * lift, k * lift);
    ctx.translate(-chipW / 2, -chipH / 2);
    panel(ctx, 0, 0, chipW, chipH, {
      r: 16,
      fill: isActive ? rgba(pal.from, 0.45) : 'rgba(13,26,44,0.8)',
      stroke: isActive ? pal.to : passed ? rgba(pal.from, 0.75) : 'rgba(148,163,184,0.28)',
      lw: isActive ? 2.4 : 1.5,
      glow: isActive ? pal.to : null,
      glowBlur: 24,
    });
    circle(ctx, 30, chipH / 2, 17, {
      fill: isActive ? pal.to : passed ? rgba(pal.from, 0.8) : 'rgba(148,163,184,0.18)',
    });
    text(ctx, String(i + 1), 30, chipH / 2 + 6, {
      size: 17,
      weight: 700,
      color: isActive ? '#07202a' : '#e2e8f0',
      align: 'center',
    });
    const size = step.length > 12 ? 15 : 17;
    text(ctx, step, 56, chipH / 2 + 6, {
      size,
      weight: 600,
      color: isActive ? '#ffffff' : passed ? '#e2e8f0' : '#b6c4d6',
    });
    if (passed) checkMark(ctx, chipW - 24, 22, 15, pal.to, clamp01((localT - times[i]) / 0.5), 2.6);
    ctx.restore();
  });
}

/* ------------------------------------------------------------------ */
/* 3. Virüs ve konak hücre                                             */
/* ------------------------------------------------------------------ */
function miniVirus(ctx, x, y, s, t, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  for (let i = 0; i < 8; i += 1) {
    const p = hexPoint(0, 0, 20, i, 0);
    const q = hexPoint(0, 0, 30 + 2 * Math.sin(t * 3 + i), i, 0);
    line(ctx, p.x, p.y, q.x, q.y, '#f472b6', 3);
  }
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const pt = hexPoint(0, 0, 19, i, 0);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.closePath();
  ctx.fillStyle = rgba('#a78bfa', 0.4);
  ctx.fill();
  ctx.strokeStyle = '#c4b5fd';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

export function virusVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  // Sol bilgi sütunu
  text(ctx, 'VİRÜS', 30, 52, { size: 26, weight: 700, color: '#f472b6' });
  const facts = ['Hücresel yapı yok', 'Ribozom yok', 'Zorunlu parazit'];
  facts.forEach((f, i) => {
    const tm = at(['hücresel', 'ribozom', 'parazit'][i], 0.5 + i * 1.1);
    const { a, k } = pop(localT, tm, 0.4);
    const y = 96 + i * 42;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate((1 - k) * -18, 0);
    circle(ctx, 40, y - 6, 5 + 1.5 * pulse(t, 3, i), { fill: '#f472b6' });
    text(ctx, f, 58, y, { size: 18, weight: 500, color: '#dbe6f2' });
    ctx.restore();
  });

  // Konak hücre
  const hx = 900;
  const hy = 198;
  blobPath(ctx, hx, hy, 142, 132, t, 0.028, 0.4, 5);
  ctx.save();
  ctx.fillStyle = radGrad(ctx, hx, hy, 20, hx, hy, 150, [
    [0, rgba('#10b981', 0.16)],
    [1, rgba('#10b981', 0.04)],
  ]);
  ctx.fill();
  ctx.strokeStyle = rgba('#34d399', 0.75);
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
  circle(ctx, hx, hy, 154, {
    stroke: rgba('#34d399', 0.35),
    lw: 1.6,
    dash: [8, 9],
    dashOffset: t * 16,
  });
  // çekirdek + organeller
  circle(ctx, hx - 44, hy - 4, 38, { fill: rgba('#818cf8', 0.22), stroke: rgba('#a5b4fc', 0.8), lw: 2 });
  circle(ctx, hx - 44, hy - 4, 15 + 3 * pulse(t, 2.2), { fill: rgba('#a5b4fc', 0.7) });
  text(ctx, 'çekirdek', hx - 44, hy, { size: 11, weight: 600, color: '#e0e7ff', align: 'center' });
  for (let i = 0; i < 4; i += 1) {
    const a = t * 0.4 + (i * Math.PI) / 2;
    const ox = hx + 46 + Math.cos(a) * 34;
    const oy = hy + 34 + Math.sin(a) * 22;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(a);
    ctx.fillStyle = rgba(i % 2 ? '#fb923c' : '#38bdf8', 0.6);
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  text(ctx, 'KONAK HÜCRE', hx, 366, { size: 16, weight: 600, color: '#86efac', align: 'center' });
  text(ctx, 'ribozom sağlar', hx, 386, { size: 13, weight: 400, color: 'rgba(203,213,225,0.7)', align: 'center' });

  // Ana virüs
  const vx = 470;
  const vy = 190 + Math.sin(t * 1.5) * 6;
  const spikes = 14;
  for (let i = 0; i < spikes; i += 1) {
    const a = (i / spikes) * Math.PI * 2 + t * 0.25;
    const r1 = 82;
    const r2 = 112 + 6 * Math.sin(t * 2.4 + i * 0.6);
    line(ctx, vx + Math.cos(a) * r1, vy + Math.sin(a) * r1, vx + Math.cos(a) * r2, vy + Math.sin(a) * r2, '#f472b6', 5, {
      alpha: 0.75 + 0.25 * pulse(t, 2.2, i * 0.4),
    });
    circle(ctx, vx + Math.cos(a) * r2, vy + Math.sin(a) * r2, 4.5, { fill: '#fbcfe8' });
  }
  ctx.save();
  ctx.translate(vx, vy);
  ctx.rotate(Math.sin(t * 0.5) * 0.05);
  // kapsit
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const pt = hexPoint(0, 0, 80, i, 0);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.closePath();
  ctx.fillStyle = linGrad(ctx, -80, -80, 80, 80, [
    [0, rgba('#7c3aed', 0.55)],
    [1, rgba('#3b0764', 0.65)],
  ]);
  ctx.fill();
  ctx.strokeStyle = '#c4b5fd';
  ctx.lineWidth = 3;
  ctx.stroke();
  for (let i = 0; i < 6; i += 1) {
    const pt = hexPoint(0, 0, 80, i, 0);
    line(ctx, 0, 0, pt.x, pt.y, rgba('#c4b5fd', 0.28), 1.5);
  }
  circle(ctx, 0, 0, 46, { fill: rgba('#a78bfa', 0.16), stroke: rgba('#e9d5ff', 0.4), lw: 1.5 });
  // genetik materyal
  for (let strand = 0; strand < 2; strand += 1) {
    ctx.beginPath();
    for (let i = 0; i <= 24; i += 1) {
      const u = i / 24;
      const px = lerp(-34, 34, u);
      const py = Math.sin(u * Math.PI * 3 + t * 2.6 + strand * Math.PI) * 16;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = strand ? '#f0abfc' : '#e9d5ff';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ctx.restore();
  text(ctx, 'KAPSİT', vx, 62, { size: 14, weight: 700, color: rgba('#ddd6fe', 0.9), align: 'center' });
  line(ctx, vx, 70, vx, vy - 88, rgba('#ddd6fe', 0.4), 1.5);
  text(ctx, 'GENETİK MATERYAL', vx, 344, { size: 14, weight: 700, color: rgba('#f0abfc', 0.9), align: 'center' });
  line(ctx, vx, 300, vx, 326, rgba('#f0abfc', 0.4), 1.5);

  // Enfeksiyon oku
  const arrowA = clamp01((p - 0.12) / 0.12);
  const ax1 = vx + 126;
  const ax2 = 728;
  flowArrow(ctx, ax1, 194, ax2, 194, { color: '#facc15', lw: 4, alpha: arrowA, t, head: 12, speed: 40 });
  const infl = at('çoğal', dur * 0.5);
  const infA = clamp01((localT - infl) / 0.5);
  if (infA > 0.01) {
    ctx.save();
    ctx.globalAlpha *= infA;
    const copies = [
      { dx: -6, dy: 4, s: 0.62 },
      { dx: 44, dy: 34, s: 0.55 },
      { dx: 28, dy: -38, s: 0.5 },
    ];
    copies.forEach((c, i) => {
      const ang = t * 0.5 + i * 2.1;
      const bx = hx + c.dx + Math.cos(ang) * 14;
      const by = hy + c.dy + Math.sin(ang) * 12;
      const k = easeOutBack(clamp01((localT - infl - i * 0.22) / 0.45));
      if (k > 0.01) miniVirus(ctx, bx, by, c.s * k, t, ang);
    });
    ctx.restore();
    text(ctx, 'ÇOĞALMA', 640, 160, { size: 17, weight: 700, color: '#fde047', align: 'center', alpha: infA });
  }
}

/* ------------------------------------------------------------------ */
/* 4. Su ve mineraller                                                 */
/* ------------------------------------------------------------------ */
function waterMolecule(ctx, cx, cy, s, rot, alpha, t) {
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(cx, cy + Math.sin(t * 1.2) * 4);
  ctx.rotate(rot);
  ctx.scale(s, s);
  const h1 = { x: -42, y: 48 };
  const h2 = { x: 42, y: 48 };
  line(ctx, -16, 22, h1.x, h1.y, '#e2e8f0', 7);
  line(ctx, 16, 22, h2.x, h2.y, '#e2e8f0', 7);
  const g = radGrad(ctx, -10, -10, 4, 0, 0, 40, [
    [0, '#fca5a5'],
    [1, '#dc2626'],
  ]);
  circle(ctx, 0, 0, 36, { fill: g, glow: 'rgba(239,68,68,0.5)', glowBlur: 22 });
  text(ctx, 'O', 0, 7, { size: 24, weight: 700, color: '#ffffff', align: 'center' });
  text(ctx, 'δ−', 0, -18, { size: 11, weight: 700, color: 'rgba(255,255,255,0.85)', align: 'center' });
  for (const h of [h1, h2]) {
    const hg = radGrad(ctx, h.x - 5, h.y - 5, 2, h.x, h.y, 22, [
      [0, '#ffffff'],
      [1, '#cbd5e1'],
    ]);
    circle(ctx, h.x, h.y, 21, { fill: hg, stroke: '#94a3b8', lw: 2 });
    text(ctx, 'H', h.x, h.y + 6, { size: 17, weight: 700, color: '#0f172a', align: 'center' });
    text(ctx, 'δ+', h.x, h.y - 27, { size: 11, weight: 700, color: '#bae6fd', align: 'center' });
  }
  ctx.restore();
}

export function waterVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  pill(ctx, 26, 22, 'Polar molekül · 104,5°', { color: pal.to, alpha: 0.95, size: 14 });
  waterMolecule(ctx, 228, 176, 1.12, Math.sin(t * 0.8) * 0.1, 1, t);
  // ikinci molekül (hidrojen bağı partneri)
  const bondT = at('hidrojen', dur * 0.4);
  const bA = clamp01((localT - bondT) / 0.5);
  waterMolecule(ctx, 540, 296, 0.86, -0.25 + Math.sin(t * 0.7 + 1) * 0.08, 0.55 + 0.4 * bA, t);
  // hidrojen bağı akışı
  ctx.save();
  ctx.globalAlpha *= 0.35 + 0.65 * bA;
  const x1 = 276;
  const y1 = 240;
  const x2 = 512;
  const y2 = 268;
  ctx.strokeStyle = rgba('#38bdf8', 0.85);
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 9]);
  ctx.lineDashOffset = -t * 40;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, y1 + 26, x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  for (let i = 0; i < 3; i += 1) {
    const u = (t * 0.55 + i / 3) % 1;
    const qx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const qy = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (y1 + 26) + u * u * y2;
    circle(ctx, qx, qy, 5, { fill: '#7dd3fc', glow: '#38bdf8', glowBlur: 12 });
  }
  ctx.restore();
  text(ctx, 'Hidrojen bağı', (x1 + x2) / 2, 236, {
    size: 15,
    weight: 700,
    color: '#7dd3fc',
    align: 'center',
    alpha: 0.4 + 0.6 * bA,
  });
  // molekül çevresinde genişleyen halkalar
  for (let i = 0; i < 3; i += 1) {
    const u = (t * 0.5 + i / 3) % 1;
    circle(ctx, 228, 180, 60 + u * 64, { stroke: rgba('#38bdf8', (1 - u) * 0.4), lw: 2 });
  }
  text(ctx, 'Yüksek öz ısı · evrensel çözücü', 30, 372, { size: 15, weight: 500, color: 'rgba(203,213,225,0.78)' });

  // Mineraller paneli
  const rows = [
    { el: 'Fe', role: 'Hemoglobin', color: '#f87171' },
    { el: 'Mg', role: 'Klorofil', color: '#4ade80' },
    { el: 'Ca', role: 'Kemik ve diş', color: '#fbbf24' },
    { el: 'I', role: 'Tiroksin', color: '#a78bfa' },
  ];
  const px = 748;
  const py = 34;
  panel(ctx, px, py, 366, 328, { r: 20, fill: 'rgba(12,25,43,0.72)', stroke: 'rgba(148,163,184,0.22)' });
  text(ctx, 'MİNERALLER', px + 24, py + 34, { size: 16, weight: 700, color: rgba(pal.soft, 0.9) });
  line(ctx, px + 24, py + 44, px + 170, py + 44, pal.to, 1.5, { alpha: 0.35 });
  rows.forEach((row, i) => {
    const tm = at(row.role.split(' ')[0], 0.4 + i * 0.5 + (dur * 0.5 * i) / 4);
    const { a, k } = pop(localT, tm, 0.45);
    if (a <= 0.004) return;
    const y = py + 66 + i * 62;
    const active = Math.floor(p * 4) === i || (i === 3 && p > 0.85);
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate((1 - k) * 26, 0);
    panel(ctx, px + 18, y, 330, 50, {
      r: 14,
      fill: active ? rgba(row.color, 0.16) : 'rgba(255,255,255,0.035)',
      stroke: active ? rgba(row.color, 0.65) : 'rgba(148,163,184,0.18)',
      lw: active ? 2 : 1.2,
    });
    circle(ctx, px + 48, y + 25, 17, { fill: rgba(row.color, 0.9), glow: active ? row.color : null });
    text(ctx, row.el, px + 48, y + 31, { size: 16, weight: 700, color: '#08131f', align: 'center' });
    flowArrow(ctx, px + 74, y + 25, px + 134, y + 25, { color: rgba(row.color, 0.9), lw: 2.5, t, head: 8, dash: [7, 7] });
    text(ctx, row.role, px + 144, y + 31, { size: 18, weight: 600, color: '#eef4fb' });
    ctx.restore();
  });
}

/* ------------------------------------------------------------------ */
/* 5. Karbonhidrat – lipit                                             */
/* ------------------------------------------------------------------ */
function sugarRing(ctx, cx, cy, r, t, alpha, rot = 0, color = '#fbbf24') {
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const pt = hexPoint(0, 0, r, i, 0);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.closePath();
  ctx.fillStyle = rgba(color, 0.14);
  ctx.fill();
  ctx.strokeStyle = rgba(color, 0.9);
  ctx.lineWidth = 3;
  ctx.stroke();
  circle(ctx, 0, 0, r * 0.52, { stroke: rgba(color, 0.35), lw: 2 });
  for (let i = 0; i < 6; i += 1) {
    const pt = hexPoint(0, 0, r, i, 0);
    circle(ctx, pt.x, pt.y, 8 + 1.5 * pulse(t, 2.5, i), { fill: color, glow: rgba(color, 0.7), glowBlur: 10 });
    const out = hexPoint(0, 0, r + 20, i, 0);
    text(ctx, i === 5 ? 'O' : 'C', out.x, out.y + 5, { size: 12, weight: 700, color: '#cbd5e1', align: 'center' });
  }
  ctx.restore();
}

export function moleculeVisual(ctx, o) {
  const { t, localT, dur, pal, at } = o;
  const tA = at('monosakkarit', 0.35);
  const tB = at('disakkarit', dur * 0.46);
  const tBond = at('glikozidik', dur * 0.56);
  text(ctx, 'MONOSAKKARİT', 70, 42, { size: 15, weight: 700, color: rgba(pal.soft, 0.85), alpha: clamp01((localT - tA) / 0.4) });
  // ikinci halka yaklaşır
  const fly = easeInOutCubic(clamp01((localT - tA) / Math.max(0.5, tBond - tA)));
  const ringBx = lerp(620, 430, fly);
  // bağ oluşumu
  ctx.save();
  ctx.globalAlpha *= clamp01(localT / 0.4);
  sugarRing(ctx, 200, 196, 62, t, 1, t * 0.22, '#fbbf24');
  sugarRing(ctx, ringBx, 196, 62, t, clamp01((localT - tA) / 0.3), -t * 0.22, '#fb923c');
  ctx.restore();
  if (fly > 0.72) {
    const on = clamp01((localT - tBond) / 0.35);
    line(ctx, 262, 196, ringBx - 62, 196, rgba('#fde68a', 0.3 + 0.7 * on), 5, { dash: [8, 6], dashOffset: -t * 30, alpha: on });
    if (on > 0) {
      circle(ctx, (262 + ringBx - 62) / 2, 196, 16 + 26 * pulse(t, 4), { fill: rgba('#fde68a', 0.16 * (1 - pulse(t, 4))) });
      text(ctx, 'glikozidik bağ', (262 + ringBx - 62) / 2, 148, { size: 15, weight: 700, color: '#fde68a', align: 'center', alpha: on });
      circle(ctx, (262 + ringBx - 62) / 2, 196, 9, { fill: '#fef3c7', glow: '#fbbf24', glowBlur: 16 });
      // açığa çıkan su damlası
      const u = clamp01((localT - tBond - 0.1) / 1.1);
      if (u > 0 && u < 1) {
        ctx.save();
        ctx.globalAlpha *= Math.sin(Math.PI * u);
        circle(ctx, 312 + Math.sin(t * 3) * 8, 228 - u * 40, 12, { fill: rgba('#38bdf8', 0.85), stroke: '#bae6fd', lw: 1.5 });
        text(ctx, 'H₂O', 312 + Math.sin(t * 3) * 8, 232 - u * 40, { size: 10, weight: 700, color: '#082f49', align: 'center' });
        ctx.restore();
      }
    }
  }
  text(ctx, 'Monosakkarit → Disakkarit', 60, 330, { size: 20, weight: 700, color: '#e2e8f0', alpha: clamp01((localT - tA) / 0.5) });
  text(ctx, 'Glikoz + glikoz → maltoz', 60, 358, { size: 15, weight: 500, color: 'rgba(203,213,225,0.75)', alpha: clamp01((localT - tB) / 0.5) });

  // Trigliserit paneli
  const px = 700;
  const py = 30;
  const { a: pa } = pop(localT, at('trigliserit', dur * 0.5), 0.5);
  ctx.save();
  ctx.globalAlpha *= pa;
  panel(ctx, px, py, 412, 250, { r: 20, fill: 'rgba(12,25,43,0.72)', stroke: 'rgba(148,163,184,0.22)' });
  text(ctx, 'TRİGLİSERİT', px + 24, py + 34, { size: 16, weight: 700, color: rgba('#fdba74', 0.95) });
  line(ctx, px + 24, py + 44, px + 180, py + 44, '#fb923c', 1.5, { alpha: 0.35 });
  // gliserol omurgası
  const gx = px + 68;
  const gy = py + 80;
  line(ctx, gx, gy, gx, gy + 110, rgba('#22d3ee', 0.8), 5);
  for (let i = 0; i < 3; i += 1) {
    const y = gy + 14 + i * 42;
    circle(ctx, gx, y, 9, { fill: '#22d3ee', glow: 'rgba(34,211,238,0.6)' });
    ctx.beginPath();
    for (let k = 0; k <= 20; k += 1) {
      const u = k / 20;
      const fx = gx + 14 + u * 268;
      const fy = y + Math.sin(u * Math.PI * 3 + t * 2.2 + i * 1.4) * 9;
      if (k === 0) ctx.moveTo(fx, fy);
      else ctx.lineTo(fx, fy);
    }
    ctx.strokeStyle = rgba('#fdba74', 0.95);
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();
    circle(ctx, gx + 290, y + Math.sin(3 * Math.PI + t * 2.2 + i * 1.4) * 9, 6, { fill: '#fed7aa' });
    text(ctx, 'ester', gx + 42, y - 12, { size: 11, weight: 600, color: '#fde68a' });
  }
  text(ctx, 'Gliserol + 3 yağ asidi', px + 24, py + 236, { size: 16, weight: 600, color: '#e2e8f0' });
  ctx.restore();
  const { a: fa } = pop(localT, at('fosfolipit', dur * 0.72), 0.5);
  ctx.save();
  ctx.globalAlpha *= fa;
  panel(ctx, px, py + 264, 412, 60, { r: 16, fill: rgba(pal.from, 0.18), stroke: rgba(pal.to, 0.5) });
  // mini fosfolipit ikonu
  circle(ctx, px + 40, py + 294, 11, { fill: pal.to });
  line(ctx, px + 35, py + 305, px + 33, py + 318, rgba('#94a3b8', 0.9), 2.5);
  line(ctx, px + 45, py + 305, px + 47, py + 318, rgba('#94a3b8', 0.9), 2.5);
  text(ctx, 'Fosfolipit: amfipatik zar taşı', px + 68, py + 300, { size: 17, weight: 600, color: '#e6f6f4' });
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* 6. DNA – RNA – ATP                                                  */
/* ------------------------------------------------------------------ */
export function dnaVisual(ctx, o) {
  const { t, localT, dur, pal, at } = o;
  const x0 = 46;
  const x1 = 668;
  const cy = 200;
  const amp = 76;
  const phase = t * 1.05;
  const samples = 70;
  const yA = (x) => cy + Math.sin((x - x0) * 0.0185 + phase) * amp;
  const yB = (x) => cy - Math.sin((x - x0) * 0.0185 + phase) * amp;
  text(ctx, 'DNA ÇİFT SARMALI', 46, 34, { size: 15, weight: 700, color: rgba(pal.soft, 0.88) });
  line(ctx, 46, 44, 250, 44, pal.to, 1.5, { alpha: 0.35 });
  // baz çiftleri
  for (let i = 0; i < 28; i += 1) {
    const x = x0 + 12 + i * 22;
    const ya = yA(x);
    const yb = yB(x);
    const depth = Math.abs(Math.sin((x - x0) * 0.0185 + phase));
    line(ctx, x, ya, x, yb, rgba(i % 2 ? '#f472b6' : '#fbbf24', 0.3 + 0.55 * depth), 2 + 3 * depth);
    if (depth > 0.72) {
      text(ctx, i % 2 ? 'G' : 'A', x, (ya + yb) / 2 + 4, {
        size: 11,
        weight: 700,
        color: '#e2e8f0',
        align: 'center',
        alpha: (depth - 0.7) * 3,
      });
    }
  }
  // iplikler
  for (const [fn, color] of [
    [yA, '#38bdf8'],
    [yB, '#a78bfa'],
  ]) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let i = 0; i <= samples; i += 1) {
      const x = lerp(x0, x1, i / samples);
      if (i === 0) ctx.moveTo(x, fn(x));
      else ctx.lineTo(x, fn(x));
    }
    ctx.stroke();
    ctx.restore();
  }
  // iplik üzerinde hareket eden parlak nokta
  const gx = lerp(x0, x1, (t * 0.18) % 1);
  circle(ctx, gx, yA(gx), 8, { fill: '#e0f2fe', glow: '#38bdf8', glowBlur: 18 });
  // sarmal üstünde serbest baz parçacıkları
  for (let i = 0; i < 6; i += 1) {
    const u = (t * 0.14 + i / 6) % 1;
    const bx = lerp(x0, x1, u);
    circle(ctx, bx, yB(bx), 4, { fill: rgba('#c4b5fd', 0.8 * Math.sin(Math.PI * u)) });
  }
  // Sağ kartlar
  const cards = [
    { title: 'DNA', sub: 'Çift sarmal', lines: ['Deoksiriboz şekeri', 'Timin · A–T, G–C'], color: '#60a5fa', icon: 'double' },
    { title: 'RNA', sub: 'Tek zincir', lines: ['Riboz şekeri', 'Urasil · protein sentezi'], color: '#a78bfa', icon: 'single' },
  ];
  cards.forEach((card, i) => {
    const tm = at(card.title, 0.55 + i * 1.6 + (dur * 0.3 * i) / 2);
    const { a, k } = pop(localT, tm, 0.45);
    if (a <= 0.004) return;
    const x = 720;
    const y = 34 + i * 128;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate((1 - k) * 34, 0);
    panel(ctx, x, y, 392, 110, { r: 18, fill: 'rgba(12,25,43,0.75)', stroke: rgba(card.color, 0.45), lw: 1.6 });
    // mini ikon
    if (card.icon === 'double') {
      for (const col of [card.color, '#c4b5fd']) {
        ctx.beginPath();
        for (let s = 0; s <= 16; s += 1) {
          const u = s / 16;
          const px = x + 34 + u * 60;
          const py = y + 55 + Math.sin(u * Math.PI * 2 + t * 2 + (col === card.color ? 0 : Math.PI)) * 12;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    } else {
      ctx.beginPath();
      for (let s = 0; s <= 16; s += 1) {
        const u = s / 16;
        const px = x + 34 + u * 60;
        const py = y + 55 + Math.sin(u * Math.PI * 2 + t * 2) * 12;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = card.color;
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
    text(ctx, card.title, x + 118, y + 40, { size: 24, weight: 700, color: card.color });
    text(ctx, card.sub, x + 118 + measure(ctx, card.title, 24, 700) + 12, y + 39, { size: 14, weight: 600, color: 'rgba(203,213,225,0.75)' });
    card.lines.forEach((ln, li) => {
      text(ctx, ln, x + 118, y + 66 + li * 22, { size: 15, weight: 500, color: '#dbe6f2' });
    });
    ctx.restore();
  });
  // ATP şeridi
  const { a: atpA } = pop(localT, at('ATP', dur * 0.7), 0.5);
  ctx.save();
  ctx.globalAlpha *= atpA;
  panel(ctx, 720, 304, 392, 62, { r: 18, fill: rgba('#f59e0b', 0.14), stroke: rgba('#fbbf24', 0.5) });
  const burst = (t * 0.8) % 1;
  circle(ctx, 756, 335, 10 + burst * 16, { stroke: rgba('#fde047', 1 - burst), lw: 2.5, alpha: 1 - burst });
  circle(ctx, 756, 335, 10, { fill: '#fbbf24', glow: '#fde047', glowBlur: 14 });
  text(ctx, 'ATP → ADP + Pi + enerji', 782, 341, { size: 19, weight: 700, color: '#fef3c7' });
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* 7. Enzim                                                            */
/* ------------------------------------------------------------------ */
export function enzymeVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  const bindT = at('kompleks', dur * 0.4);
  const dockT = at('substrat', Math.min(dur * 0.25, bindT - 0.9));
  const splitT = Math.max(bindT + 0.9, at('ürün', dur * 0.66));
  // Enzim gövdesi
  const breathe = 1 + 0.025 * Math.sin(t * 2.1) + (localT > bindT && localT < bindT + 0.7 ? 0.04 * Math.sin((localT - bindT) * 12) : 0);
  ctx.save();
  ctx.translate(300, 206);
  ctx.scale(breathe, breathe);
  ctx.translate(-300, -206);
  ctx.beginPath();
  ctx.moveTo(130, 206);
  ctx.bezierCurveTo(130, 104, 236, 62, 322, 86);
  ctx.bezierCurveTo(368, 100, 356, 160, 336, 180);
  ctx.bezierCurveTo(320, 196, 320, 212, 336, 228);
  ctx.bezierCurveTo(356, 250, 366, 310, 322, 322);
  ctx.bezierCurveTo(232, 348, 130, 306, 130, 206);
  ctx.closePath();
  ctx.fillStyle = radGrad(ctx, 220, 150, 20, 260, 220, 220, [
    [0, rgba(pal.to, 0.34)],
    [1, rgba(pal.from, 0.16)],
  ]);
  ctx.fill();
  ctx.strokeStyle = pal.to;
  ctx.lineWidth = 3;
  ctx.shadowColor = pal.to;
  ctx.shadowBlur = 16;
  ctx.stroke();
  ctx.shadowBlur = 0;
  for (let i = 0; i < 5; i += 1) {
    const a = t * 0.5 + i * 1.3;
    circle(ctx, 240 + Math.cos(a) * 62, 200 + Math.sin(a) * 44, 3.5, { fill: rgba(pal.soft, 0.45) });
  }
  ctx.restore();
  text(ctx, 'ENZİM', 300, 360, { size: 18, weight: 700, color: pal.soft, align: 'center' });
  text(ctx, 'aktif bölge', 356, 178, { size: 13, weight: 600, color: 'rgba(226,232,240,0.65)', align: 'center' });
  // Substrat
  const dockU = easeInOutCubic(clamp01((localT - dockT) / Math.max(0.6, bindT - dockT)));
  const sx = lerp(660, 372, dockU);
  const bound = localT >= bindT;
  const splitU = easeOutCubic(clamp01((localT - splitT) / 1.1));
  const sy = 206 + Math.sin(t * 2.2) * 5 * (1 - dockU);
  if (!bound || localT < splitT) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(Math.sin(t * 1.6) * (1 - dockU) * 0.16);
    ctx.fillStyle = 'rgba(250,204,21,0.9)';
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = 'rgba(250,204,21,0.8)';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(-24, -24, 48, 48, 14) : ctx.rect(-24, -24, 48, 48);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    text(ctx, 'Substrat', sx, sy - 38, { size: 15, weight: 700, color: '#fde047', align: 'center' });
  }
  if (bound && localT < splitT + 0.4) {
    const u = clamp01((localT - bindT) / 0.6);
    circle(ctx, 364, 206, 26 + 30 * u, { stroke: rgba('#fde047', 1 - u), lw: 3, alpha: 1 - u });
    text(ctx, 'Enzim–substrat kompleksi', 300, 88, { size: 15, weight: 700, color: '#fde047', align: 'center', alpha: clamp01(u * 2) });
  }
  if (splitU > 0.01) {
    const parts = [
      { dx: 1, dy: -1, color: '#a3e635' },
      { dx: 1, dy: 1, color: '#4ade80' },
    ];
    parts.forEach((part, i) => {
      const px = 364 + splitU * 230 * part.dx + Math.sin(t * 2 + i) * 6;
      const py = 206 + splitU * 84 * part.dy + Math.cos(t * 2 + i) * 6;
      ctx.save();
      ctx.globalAlpha *= clamp01(splitU * 2);
      ctx.translate(px, py);
      ctx.rotate(splitU * 2 * (i ? 1 : -1));
      fillRR(ctx, -19, -19, 38, 38, 10, part.color);
      ctx.restore();
    });
    text(ctx, 'Ürünler açığa çıkar', 520, 320, { size: 16, weight: 700, color: '#a3e635', align: 'center', alpha: clamp01(splitU * 1.5) });
  }
  // Enerji grafiği
  const gx0 = 700;
  const gx1 = 1090;
  const gy0 = 284;
  const gyTop = 58;
  panel(ctx, 672, 24, 450, 330, { r: 20, fill: 'rgba(12,25,43,0.66)', stroke: 'rgba(148,163,184,0.2)' });
  line(ctx, gx0, gy0, gx1, gy0, 'rgba(148,163,184,0.45)', 2);
  line(ctx, gx0, gy0, gx0, gyTop, 'rgba(148,163,184,0.45)', 2);
  text(ctx, 'Serbest enerji', gx0 - 8, gyTop - 2, { size: 13, weight: 600, color: 'rgba(203,213,225,0.7)' });
  text(ctx, 'Tepki koordinatı', gx1, gy0 + 24, { size: 13, weight: 600, color: 'rgba(203,213,225,0.7)', align: 'right' });
  const curveNo = (u) => {
    const x = lerp(gx0 + 20, gx1 - 20, u);
    const y = gy0 - 36 - Math.exp(-Math.pow((u - 0.5) / 0.16, 2)) * 146;
    return { x, y };
  };
  const curveYes = (u) => {
    const x = lerp(gx0 + 20, gx1 - 20, u);
    const y = gy0 - 36 - Math.exp(-Math.pow((u - 0.5) / 0.16, 2)) * 68;
    return { x, y };
  };
  ctx.save();
  ctx.strokeStyle = 'rgba(148,163,184,0.6)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 7]);
  ctx.beginPath();
  for (let i = 0; i <= 40; i += 1) {
    const pt = curveNo(i / 40);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();
  ctx.restore();
  text(ctx, 'enzimsiz', curveNo(0.5).x + 6, curveNo(0.5).y - 14, { size: 14, weight: 600, color: 'rgba(148,163,184,0.85)', align: 'center' });
  const draw = easeOutCubic(clamp01(p * 1.25));
  ctx.save();
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.shadowColor = '#34d399';
  ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i <= Math.floor(40 * draw); i += 1) {
    const pt = curveYes(i / 40);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();
  ctx.restore();
  const tip = curveYes(draw);
  circle(ctx, tip.x, tip.y, 12 + 4 * pulse(t, 4), { fill: rgba('#34d399', 0.22) });
  circle(ctx, tip.x, tip.y, 6, { fill: '#a7f3d0', glow: '#34d399', glowBlur: 16 });
  text(ctx, 'enzimli', curveYes(0.5).x + 92, curveYes(0.5).y - 16, { size: 15, weight: 700, color: '#6ee7b7' });
  // aktivasyon enerjisi farkı
  const diffA = clamp01((localT - bindT) / 0.5);
  if (diffA > 0.01) {
    const cx = curveYes(0.5).x;
    ctx.save();
    ctx.globalAlpha *= diffA;
    line(ctx, cx, curveYes(0.5).y, cx, curveNo(0.5).y, rgba('#fbbf24', 0.85), 2, { dash: [5, 5], dashOffset: -t * 24 });
    text(ctx, 'kazanılan enerji', cx + 12, (curveYes(0.5).y + curveNo(0.5).y) / 2, { size: 13, weight: 600, color: '#fbbf24' });
    ctx.restore();
  }
  text(ctx, 'Aktivasyon enerjisi düşer', 897, 334, { size: 16, weight: 700, color: '#fef3c7', align: 'center' });
}

/* ------------------------------------------------------------------ */
/* 8. Hücre                                                            */
/* ------------------------------------------------------------------ */
export function cellVisual(ctx, o) {
  const { t, localT, dur, pal, at } = o;
  const cx = 386;
  const cy = 198;
  ctx.save();
  blobPath(ctx, cx, cy, 292, 162, t, 0.025, 0, 5);
  ctx.fillStyle = radGrad(ctx, cx - 60, cy - 40, 30, cx, cy, 300, [
    [0, rgba(pal.to, 0.16)],
    [1, rgba(pal.from, 0.07)],
  ]);
  ctx.fill();
  ctx.strokeStyle = rgba(pal.to, 0.9);
  ctx.lineWidth = 3.5;
  ctx.shadowColor = pal.to;
  ctx.shadowBlur = 14;
  ctx.stroke();
  ctx.restore();
  blobPath(ctx, cx, cy, 306, 174, t, 0.02, 1.2, 5);
  ctx.save();
  ctx.strokeStyle = rgba(pal.soft, 0.3);
  ctx.lineWidth = 1.6;
  ctx.setLineDash([8, 10]);
  ctx.lineDashOffset = -t * 14;
  ctx.stroke();
  ctx.restore();

  // çekirdek
  const nx = cx - 46 + Math.sin(t * 0.9) * 4;
  const ny = cy + Math.cos(t * 0.8) * 3;
  circle(ctx, nx, ny, 64, { fill: rgba('#818cf8', 0.22), stroke: rgba('#a5b4fc', 0.85), lw: 2.5 });
  circle(ctx, nx, ny, 70, { stroke: rgba('#a5b4fc', 0.4), lw: 1.5, dash: [6, 8], dashOffset: t * 18 });
  circle(ctx, nx + 8, ny - 6, 18 + 3 * pulse(t, 2.1), { fill: rgba('#c7d2fe', 0.75), glow: '#818cf8' });
  text(ctx, 'ÇEKİRDEK', nx, ny + 40, { size: 12, weight: 700, color: '#e0e7ff', align: 'center' });

  // mitokondri
  const mito = (mx, my, rot, size) => {
    ctx.save();
    ctx.translate(mx + Math.sin(t * 1.1) * 5, my + Math.cos(t * 0.9) * 4);
    ctx.rotate(rot + Math.sin(t * 0.7) * 0.06);
    ctx.beginPath();
    ctx.ellipse(0, 0, 48 * size, 21 * size, 0, 0, Math.PI * 2);
    ctx.fillStyle = rgba('#fb923c', 0.34);
    ctx.fill();
    ctx.strokeStyle = rgba('#fdba74', 0.9);
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i <= 16; i += 1) {
      const u = i / 16;
      const px = lerp(-38 * size, 38 * size, u);
      const py = Math.sin(u * Math.PI * 4 + t * 2.4) * 10 * size;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = rgba('#fed7aa', 0.8);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  };
  mito(cx + 158, cy - 62, -0.35, 1);
  mito(cx - 172, cy + 62, 0.4, 0.8);

  // kloroplast
  for (const [dx, dy, rot, s] of [
    [190, 64, 0.25, 1],
    [-86, -102, -0.4, 0.8],
  ]) {
    ctx.save();
    ctx.translate(cx + dx + Math.sin(t + dx) * 4, cy + dy + Math.cos(t + dy) * 3);
    ctx.rotate(rot + Math.sin(t * 0.6) * 0.05);
    ctx.beginPath();
    ctx.ellipse(0, 0, 50 * s, 24 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = rgba('#22c55e', 0.3);
    ctx.fill();
    ctx.strokeStyle = rgba('#4ade80', 0.9);
    ctx.lineWidth = 2.2;
    ctx.stroke();
    for (let i = 0; i < 3; i += 1) {
      const gx = -24 * s + i * 22 * s;
      for (let k = 0; k < 3; k += 1) {
        fillRR(ctx, gx, -10 * s + k * 8 * s, 14 * s, 5 * s, 2, rgba('#86efac', 0.8));
      }
    }
    ctx.restore();
  }

  // golgi
  ctx.save();
  ctx.translate(cx + 86 + Math.sin(t * 0.8) * 4, cy + 96 + Math.cos(t * 1.1) * 3);
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.arc(0, 14 + i * 8, 46 - i * 8, Math.PI * 1.12, Math.PI * 1.88);
    ctx.strokeStyle = rgba('#38bdf8', 0.9 - i * 0.14);
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  ctx.restore();

  // ER + ribozom akışı
  ctx.save();
  ctx.strokeStyle = rgba('#22d3ee', 0.55);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 128, cy - 100);
  ctx.bezierCurveTo(cx + 10, cy - 150, cx + 130, cy - 146, cx + 210, cy - 112);
  ctx.stroke();
  ctx.restore();
  for (let i = 0; i < 7; i += 1) {
    const u = (t * 0.12 + i / 7) % 1;
    const px = lerp(cx - 128, cx + 210, u);
    const py = cy - 100 - Math.sin(u * Math.PI) * 48;
    circle(ctx, px, py, 4.5, { fill: '#67e8f9', glow: '#22d3ee', glowBlur: 10, alpha: 0.5 + 0.5 * Math.sin(Math.PI * u) });
  }

  // lizozom / koful
  const lyx = cx - 210 + Math.sin(t * 1.4) * 8;
  const lyy = cy - 34 + Math.cos(t * 1.2) * 6;
  circle(ctx, lyx, lyy, 16 + 2 * pulse(t, 2.4), { fill: rgba('#f472b6', 0.45), stroke: '#f9a8d4', lw: 2 });
  circle(ctx, cx + 44, cy - 62 + Math.sin(t * 1.5) * 5, 12, { fill: rgba('#a3e635', 0.3), stroke: rgba('#bef264', 0.7), lw: 1.6 });

  // Sağ açıklama listesi
  const items = [
    { name: 'Çekirdek', role: 'Kalıtımı yönetir', color: '#818cf8' },
    { name: 'Mitokondri', role: 'ATP üretir', color: '#fb923c' },
    { name: 'Kloroplast', role: 'Fotosentez yapar', color: '#4ade80' },
    { name: 'Ribozom', role: 'Protein sentezler', color: '#22d3ee' },
    { name: 'Golgi', role: 'Paketler ve salgılar', color: '#38bdf8' },
  ];
  items.forEach((item, i) => {
    const tm = at(item.name, 0.45 + (i * dur * 0.55) / items.length);
    const { a, k } = pop(localT, tm, 0.42);
    if (a <= 0.004) return;
    const y = 44 + i * 62;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate((1 - k) * 28, 0);
    panel(ctx, 760, y, 362, 50, { r: 14, fill: 'rgba(12,25,43,0.72)', stroke: rgba(item.color, 0.35), lw: 1.3 });
    circle(ctx, 788, y + 25, 9 + 2 * pulse(t, 2.6, i), { fill: item.color, glow: item.color, glowBlur: 12 });
    text(ctx, item.name, 810, y + 22, { size: 17, weight: 700, color: '#eef4fb' });
    text(ctx, item.role, 810, y + 40, { size: 13, weight: 500, color: 'rgba(203,213,225,0.75)' });
    ctx.restore();
  });
  text(ctx, 'Yapı, işlevi belirler.', 30, 380, { size: 16, weight: 600, color: rgba(pal.soft, 0.9) });
}

/* ------------------------------------------------------------------ */
/* 9. Hücre zarı                                                       */
/* ------------------------------------------------------------------ */
export function membraneVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  const left = 36;
  const right = 1116;
  const drift = (t * 20) % 48;
  const topY = 128;
  const botY = 246;
  const tailLen = 42;
  const proteinX = 566;
  const proteinHalf = 56;
  const drawLipid = (x, top) => {
    const hy = top ? topY : botY;
    const dir = top ? 1 : -1;
    const dy = Math.sin(t * 1.5 + x * 0.03) * 2.5;
    const g = radGrad(ctx, x - 4, hy - 4 + dy, 1, x, hy + dy, 14, [
      [0, '#bae6fd'],
      [1, '#0284c7'],
    ]);
    circle(ctx, x, hy + dy, 13, { fill: g, stroke: rgba('#7dd3fc', 0.55), lw: 1.2 });
    for (const off of [-5, 5]) {
      ctx.beginPath();
      ctx.moveTo(x + off, hy + dir * 11 + dy);
      ctx.quadraticCurveTo(x + off + Math.sin(t * 2 + x * 0.08) * 5, hy + dir * (11 + tailLen / 2) + dy, x + off, hy + dir * (11 + tailLen) + dy);
      ctx.strokeStyle = rgba('#94a3b8', 0.85);
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  };
  const lipids = [];
  for (let x = left; x <= right; x += 48) lipids.push(x + drift - 24);
  // zar içi yumuşak ışık
  fillRR(ctx, 20, topY - 16, 1112, 130, 46, rgba(pal.from, 0.06));
  for (const x of lipids) {
    if (Math.abs(x - proteinX) < proteinHalf + 14) continue;
    drawLipid(x, true);
    drawLipid(x, false);
  }
  // taşıyıcı protein
  const activeT = at('aktif', dur * 0.6);
  const confOpen = 0.5 + 0.5 * Math.sin((localT - activeT) * 4.2) * clamp01((localT - activeT) / 0.4);
  ctx.save();
  ctx.translate(proteinX, (topY + botY) / 2);
  const g = linGrad(ctx, -proteinHalf, -80, proteinHalf, 80, [
    [0, rgba('#10b981', 0.85)],
    [1, rgba('#065f46', 0.9)],
  ]);
  fillRR(ctx, -proteinHalf - 6, -82, proteinHalf + 6, 164, 22, g);
  fillRR(ctx, 6, -82, proteinHalf + 4, 164, 22, g);
  ctx.strokeStyle = rgba('#6ee7b7', 0.85);
  ctx.lineWidth = 2.2;
  rr(ctx, -proteinHalf - 6, -82, proteinHalf + 6, 164, 22);
  ctx.stroke();
  rr(ctx, 6, -82, proteinHalf + 4, 164, 22);
  ctx.stroke();
  // kanal ağzı açıklığı
  fillRR(ctx, -8 - confOpen * 8, -74, 16 + confOpen * 16, 148, 8, 'rgba(6,42,36,0.85)');
  ctx.restore();
  // iyon hareketleri
  const ionPos = (time, reverse) => {
    const u = clamp01(time);
    const yy = reverse ? lerp(338, 48, easeInOutCubic(u)) : lerp(42, 342, easeInOutCubic(u));
    const inChannel = Math.exp(-Math.pow((yy - 187) / 60, 2));
    const xx = lerp(220, proteinX, inChannel) + Math.sin(t * 2 + yy * 0.04) * 6 * (1 - inChannel);
    return { x: xx, y: yy };
  };
  for (let i = 0; i < 3; i += 1) {
    const cycle = (localT * 0.42 + i / 3) % 1;
    const pt = ionPos(cycle, false);
    circle(ctx, pt.x, pt.y, 8, { fill: '#fbbf24', glow: 'rgba(251,191,36,0.7)', glowBlur: 12, alpha: 0.85 });
  }
  if (localT > activeT) {
    const activePt = ionPos(clamp01((localT - activeT) / 2.4), true);
    circle(ctx, activePt.x, activePt.y, 10, { fill: '#a3e635', glow: '#a3e635', glowBlur: 16 });
    circle(ctx, proteinX + 78, 196, 12 + 5 * pulse(t, 5), {
      fill: rgba('#facc15', 0.25),
      stroke: rgba('#facc15', 0.9),
      lw: 2.2,
    });
    text(ctx, 'ATP', proteinX + 78, 201, { size: 12, weight: 700, color: '#fde047', align: 'center' });
    text(ctx, 'aktif taşıma', proteinX, 84, { size: 15, weight: 700, color: '#a3e635', align: 'center' });
  }
  // Etiketler
  text(ctx, 'HÜCRE DIŞI', 36, 62, { size: 14, weight: 700, color: 'rgba(125,211,252,0.9)' });
  text(ctx, 'SİTOPLAZMA', 36, 356, { size: 14, weight: 700, color: rgba(pal.soft, 0.9) });
  line(ctx, 166, 56, 330, 56, rgba('#38bdf8', 0.35), 1.5, { dash: [6, 6], dashOffset: -t * 16 });
  line(ctx, 170, 350, 330, 350, rgba(pal.to, 0.35), 1.5, { dash: [6, 6], dashOffset: t * 16 });
  const notes = ['Fosfolipit çift tabaka', 'Taşıyıcı protein', 'Kolesterol: akışkanlık'];
  notes.forEach((note, i) => {
    const y = 46 + i * 34;
    circle(ctx, 792, y - 5, 4.5, { fill: [pal.to, '#10b981', '#fbbf24'][i] });
    text(ctx, note, 808, y, { size: 15, weight: 500, color: 'rgba(226,232,240,0.82)' });
  });
  const passiveMsg = 'Pasif taşıma: ATP harcanmaz';
  const activeMsg = 'Aktif taşıma: ATP harcanır';
  const sw = clamp01((localT - activeT) / 0.45);
  ctx.save();
  ctx.globalAlpha *= 1 - sw;
  text(ctx, passiveMsg, 760, 366, { size: 17, weight: 700, color: '#7dd3fc', align: 'center' });
  ctx.restore();
  ctx.save();
  ctx.globalAlpha *= sw;
  text(ctx, activeMsg, 760, 366, { size: 17, weight: 700, color: '#a3e635', align: 'center' });
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* 10. Taksonomi                                                       */
/* ------------------------------------------------------------------ */
export function taxonomyVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  const root = { x: 400, y: 342 };
  const domains = [
    { name: 'Bacteria', sub: 'Peptidoglikan duvar', color: '#38bdf8', x: 180, y: 116, mx: 250 },
    { name: 'Archaea', sub: 'Eter lipit', color: '#fbbf24', x: 410, y: 92, mx: 400 },
    { name: 'Eukarya', sub: 'Zarlı organel', color: '#4ade80', x: 640, y: 120, mx: 540 },
  ];
  const times = domains.map((d, i) => at(d.name, 0.4 + i * 1.4 + (dur * 0.3 * i) / 3));
  let active = -1;
  for (let i = 0; i < 3; i += 1) if (localT >= times[i]) active = i;
  text(ctx, 'ORTAK ATA · rRNA KANITI', 34, 36, { size: 14, weight: 700, color: rgba(pal.soft, 0.85) });
  // kök motif
  circle(ctx, root.x, root.y, 26, { fill: rgba('#94a3b8', 0.22), stroke: rgba('#cbd5e1', 0.6), lw: 2 });
  circle(ctx, root.x, root.y, 34, { stroke: rgba('#94a3b8', 0.45), lw: 2, dash: [7, 7], dashOffset: t * 22 });
  circle(ctx, root.x, root.y, 10 + 3 * pulse(t, 2.4), { fill: '#cbd5e1' });
  text(ctx, 'ortak ata', root.x, root.y + 54, { size: 13, weight: 600, color: 'rgba(203,213,225,0.75)', align: 'center' });
  domains.forEach((d, i) => {
    const tm = times[i];
    const draw = easeOutCubic(clamp01((localT - tm + 0.2) / 0.7));
    if (draw <= 0.01) return;
    const cx1 = d.mx;
    const cy1 = 240;
    const ex = d.x;
    const ey = d.y + 46;
    // eğri dal
    ctx.save();
    ctx.strokeStyle = rgba(d.color, 0.9);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.setLineDash([300, 300]);
    ctx.lineDashOffset = 300 * (1 - draw);
    ctx.beginPath();
    ctx.moveTo(root.x, root.y);
    ctx.bezierCurveTo(root.x, cy1, ex, cy1 + 20, ex, ey);
    ctx.stroke();
    ctx.restore();
    // dal üzerinde akan nokta
    if (draw > 0.5) {
      const u = (t * 0.5 + i * 0.3) % 1;
      const qx = (1 - u) * (1 - u) * (1 - u) * root.x + 3 * (1 - u) * (1 - u) * u * root.x + 3 * (1 - u) * u * u * ex + u * u * u * ex;
      const qy = (1 - u) * (1 - u) * (1 - u) * root.y + 3 * (1 - u) * (1 - u) * u * cy1 + 3 * (1 - u) * u * u * (cy1 + 20) + u * u * u * ey;
      circle(ctx, qx, qy, 4, { fill: d.color, glow: d.color, glowBlur: 10 });
    }
    const { a, k } = pop(localT, tm, 0.46);
    if (a <= 0.004) return;
    const isActive = i === active;
    const w = 216;
    const h = 76;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate(d.x, d.y);
    ctx.scale(k * (isActive ? 1 + 0.04 * pulse(t, 3) : 1), k * (isActive ? 1 + 0.04 * pulse(t, 3) : 1));
    panel(ctx, -w / 2, -h / 2, w, h, {
      r: 18,
      fill: rgba(d.color, isActive ? 0.24 : 0.12),
      stroke: d.color,
      lw: isActive ? 2.6 : 1.8,
      glow: isActive ? d.color : null,
      glowBlur: 22,
    });
    text(ctx, d.name, 0, -4, { size: 24, weight: 700, color: '#ffffff', align: 'center' });
    text(ctx, d.sub, 0, 20, { size: 14, weight: 500, color: 'rgba(226,232,240,0.82)', align: 'center' });
    ctx.restore();
  });

  // Sınıflandırma merdiveni
  const levels = ['Tür', 'Cins', 'Familya', 'Takım', 'Sınıf', 'Şube', 'Âlem'];
  const lx = 842;
  panel(ctx, lx - 26, 22, 326, 350, { r: 20, fill: 'rgba(12,25,43,0.66)', stroke: 'rgba(148,163,184,0.2)' });
  text(ctx, 'SINIFLANDIRMA', lx, 54, { size: 15, weight: 700, color: rgba(pal.soft, 0.9) });
  levels.forEach((lvl, i) => {
    const tm = 0.25 + i * 0.42 + (dur * 0.42 * i) / levels.length;
    const { a, k } = pop(localT, tm, 0.4);
    if (a <= 0.004) return;
    const y = 72 + i * 40;
    const activeLvl = Math.min(levels.length - 1, Math.floor(p * levels.length * 1.05));
    const isActive = i === activeLvl;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate((1 - k) * 30, 0);
    const color = `hsl(${188 + i * 22} 80% 62%)`;
    fillRR(ctx, lx + i * 6, y, 250 - i * 6, 32, 10, rgba(isActive ? '#ffffff' : '#ffffff', isActive ? 0.14 : 0.055));
    ctx.strokeStyle = isActive ? color : 'rgba(148,163,184,0.28)';
    ctx.lineWidth = isActive ? 2 : 1.2;
    rr(ctx, lx + i * 6, y, 250 - i * 6, 32, 10);
    ctx.stroke();
    text(ctx, String(i + 1).padStart(2, '0'), lx + 14 + i * 6, y + 21, { size: 12, weight: 700, color });
    text(ctx, lvl, lx + 40 + i * 6, y + 22, { size: 17, weight: 600, color: isActive ? '#ffffff' : '#dbe6f2' });
    ctx.restore();
  });
  text(ctx, 'Tür → Cins → Familya → Takım → Sınıf → Şube → Âlem', lx + 1, 362, {
    size: 12.5,
    weight: 600,
    color: 'rgba(203,213,225,0.72)',
    align: 'center',
  });
}

/* ------------------------------------------------------------------ */
/* 11. Biyoçeşitlilik                                                  */
/* ------------------------------------------------------------------ */
export function biodiversityVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  const mapPoly = [
    [72, 186], [110, 152], [156, 160], [196, 130], [268, 120], [340, 100], [416, 116], [494, 106], [566, 122], [594, 162],
    [556, 202], [516, 192], [478, 218], [430, 206], [392, 238], [342, 228], [312, 264], [262, 252], [232, 288], [182, 272], [160, 242], [118, 226], [98, 206],
  ];
  const reveal = easeOutCubic(clamp01((localT - 0.1) / 1.4));
  ctx.save();
  ctx.beginPath();
  ctx.rect(46, 60, 620 * Math.max(0.02, reveal), 300);
  ctx.clip();
  ctx.beginPath();
  mapPoly.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y + Math.sin(t * 0.8) * 2);
    else ctx.lineTo(x, y + Math.sin(t * 0.8 + i * 0.4) * 2);
  });
  ctx.closePath();
  ctx.fillStyle = linGrad(ctx, 80, 100, 580, 290, [
    [0, rgba('#16a34a', 0.26)],
    [1, rgba('#4ade80', 0.12)],
  ]);
  ctx.fill();
  ctx.strokeStyle = rgba('#4ade80', 0.9);
  ctx.lineWidth = 3;
  ctx.shadowColor = '#4ade80';
  ctx.shadowBlur = 14;
  ctx.stroke();
  ctx.shadowBlur = 0;
  // flora bölgeleri
  for (let i = 0; i < 3; i += 1) {
    const fx = 190 + i * 150;
    const fy = 180 - i * 16;
    const r = 54 + 8 * pulse(t, 1.4, i * 1.7);
    circle(ctx, fx, fy, r, { fill: rgba('#a3e635', 0.07 + 0.04 * pulse(t, 1.6, i)) });
    circle(ctx, fx, fy, r, { stroke: rgba('#a3e635', 0.25), lw: 1.5, dash: [6, 8], dashOffset: t * (i % 2 ? 14 : -14) });
  }
  ctx.restore();
  text(ctx, '3 flora bölgesi · yüksek endemizm', 52, 48, { size: 15, weight: 700, color: rgba(pal.soft, 0.9) });

  const pins = [
    { x: 176, y: 196, name: 'Kazdağı göknarı', tag: 'Endemik', color: '#a3e635' },
    { x: 262, y: 162, name: 'Ankara çiğdemi', tag: 'Endemik', color: '#34d399' },
    { x: 356, y: 140, name: 'Anadolu sığlası', tag: 'Nadir', color: '#fbbf24' },
    { x: 462, y: 158, name: 'Kelaynak', tag: 'Koruma altında', color: '#38bdf8' },
    { x: 530, y: 146, name: 'Van kedisi', tag: 'Yerel ırk', color: '#f472b6' },
  ];
  pins.forEach((pin, i) => {
    const tm = at(pin.name.split(' ')[0], 0.55 + i * 0.9 + (dur * 0.3 * i) / pins.length);
    const { a, k } = pop(localT, tm, 0.5);
    if (a <= 0.004) return;
    ctx.save();
    ctx.globalAlpha *= a;
    const py = pin.y - (1 - k) * 34;
    const ripple = (t * 0.7 + i * 0.2) % 1;
    circle(ctx, pin.x, py, 8 + ripple * 26, { stroke: rgba(pin.color, (1 - ripple) * 0.7), lw: 2.5 });
    circle(ctx, pin.x, py, 11, { fill: pin.color, stroke: '#ffffff', lw: 2, glow: pin.color, glowBlur: 14 });
    circle(ctx, pin.x, py, 3.5, { fill: '#0b1624' });
    ctx.restore();
  });

  // Sağ tür kartları
  pins.forEach((pin, i) => {
    const tm = at(pin.name.split(' ')[0], 0.55 + i * 0.9 + (dur * 0.3 * i) / pins.length);
    const { a, k } = pop(localT, tm, 0.45);
    if (a <= 0.004) return;
    const y = 30 + i * 60;
    const active = Math.floor(p * 5.2) === i;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate((1 - k) * 30, 0);
    panel(ctx, 706, y, 418, 50, {
      r: 14,
      fill: active ? rgba(pin.color, 0.14) : 'rgba(12,25,43,0.72)',
      stroke: active ? rgba(pin.color, 0.65) : 'rgba(148,163,184,0.22)',
      lw: active ? 2 : 1.2,
    });
    circle(ctx, 734, y + 25, 8 + 2 * pulse(t, 2.4, i), { fill: pin.color, glow: pin.color, glowBlur: 10 });
    text(ctx, pin.name, 756, y + 23, { size: 17, weight: 700, color: '#eef4fb' });
    const tw = measure(ctx, pin.tag, 12, 600) + 16;
    fillRR(ctx, 706 + 418 - tw - 14, y + 15, tw, 20, 10, rgba(pin.color, 0.2));
    text(ctx, pin.tag, 706 + 418 - tw / 2 - 14, y + 29, { size: 12, weight: 600, color: pin.color, align: 'center' });
    ctx.restore();
  });
  const y = 350;
  const a1 = clamp01((localT - at('situ', dur * 0.55)) / 0.5);
  const a2 = clamp01((localT - at('ex', dur * 0.7)) / 0.5);
  panel(ctx, 706, y, 198, 38, { r: 19, fill: rgba('#34d399', 0.14), stroke: rgba('#34d399', 0.5), alpha: 0.3 + 0.7 * a1 });
  text(ctx, 'In situ · yerinde', 805, y + 25, { size: 14, weight: 600, color: '#d1fae5', align: 'center', alpha: 0.3 + 0.7 * a1 });
  panel(ctx, 922, y, 202, 38, { r: 19, fill: rgba('#38bdf8', 0.14), stroke: rgba('#38bdf8', 0.5), alpha: 0.3 + 0.7 * a2 });
  text(ctx, 'Ex situ · tohum bankası', 1023, y + 25, { size: 14, weight: 600, color: '#e0f2fe', align: 'center', alpha: 0.3 + 0.7 * a2 });
}

/* ------------------------------------------------------------------ */
/* 12. Bilim etiği                                                     */
/* ------------------------------------------------------------------ */
export function ethicsVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  const cx = 286;
  const cy = 186;
  // kalkan
  const mx = zY(cx, cy, 1.02);
  ctx.save();
  ctx.translate(cx, cy);
  // dış halkalar
  circle(ctx, 0, 0, 148 + 6 * pulse(t, 1.6), { stroke: rgba('#818cf8', 0.25), lw: 2, dash: [10, 12], dashOffset: t * 16 });
  circle(ctx, 0, 0, 168, { stroke: rgba('#818cf8', 0.14), lw: 1.5, dash: [4, 14], dashOffset: -t * 22 });
  for (let i = 0; i < 8; i += 1) {
    const a = t * 0.5 + (i / 8) * Math.PI * 2;
    circle(ctx, Math.cos(a) * 148, Math.sin(a) * 148, 3.5, { fill: rgba('#a5b4fc', 0.7) });
  }
  const shield = () => {
    ctx.beginPath();
    ctx.moveTo(0, -112);
    ctx.lineTo(92, -74);
    ctx.lineTo(92, 8);
    ctx.bezierCurveTo(92, 72, 42, 112, 0, 132);
    ctx.bezierCurveTo(-42, 112, -92, 72, -92, 8);
    ctx.lineTo(-92, -74);
    ctx.closePath();
  };
  const drawP = easeOutCubic(clamp01((localT - 0.15) / 0.9));
  shield();
  ctx.fillStyle = linGrad(ctx, -92, -112, 92, 132, [
    [0, rgba('#6366f1', 0.5)],
    [1, rgba('#312e81', 0.6)],
  ]);
  ctx.fill();
  ctx.save();
  shield();
  ctx.clip();
  // parlama süpürmesi
  const sx = lerp(-140, 140, (t * 0.35) % 1);
  ctx.fillStyle = linGrad(ctx, sx - 40, 0, sx + 40, 0, [
    [0, 'rgba(255,255,255,0)'],
    [0.5, 'rgba(255,255,255,0.16)'],
    [1, 'rgba(255,255,255,0)'],
  ]);
  ctx.fillRect(-120, -130, 240, 280);
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = '#a5b4fc';
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.setLineDash([520, 520]);
  ctx.lineDashOffset = 520 * (1 - drawP);
  shield();
  ctx.shadowColor = '#818cf8';
  ctx.shadowBlur = 18;
  ctx.stroke();
  ctx.restore();
  const checkT = at('dürüstlük', dur * 0.26);
  checkMark(ctx, 0, 8, 94, '#e0e7ff', clamp01((localT - checkT) / 0.55), 10);
  text(ctx, 'BİLİMSEL GÜVEN', 0, 170, { size: 16, weight: 700, color: rgba('#c7d2fe', 0.9), align: 'center' });
  ctx.restore();

  // ilkeler
  const principles = ['Dürüstlük', 'Atıf ve kaynak', 'Veri bütünlüğü', 'Bilgilendirilmiş onam', 'Hayvan refahı', 'Çıkar beyanı'];
  let active = -1;
  const times = principles.map((pr, i) => at(pr.split(' ')[0], 0.4 + i * 1.25 + (dur * 0.32 * i) / principles.length));
  for (let i = 0; i < principles.length; i += 1) if (localT >= times[i]) active = i;
  principles.forEach((label, i) => {
    const { a, k } = pop(localT, times[i], 0.42);
    if (a <= 0.004) return;
    const x = 596;
    const y = 34 + i * 54;
    const isActive = i === active;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate((1 - k) * 34, 0);
    panel(ctx, x, y, 530, 44, {
      r: 14,
      fill: isActive ? rgba('#6366f1', 0.24) : 'rgba(12,25,43,0.72)',
      stroke: isActive ? rgba('#a5b4fc', 0.8) : 'rgba(148,163,184,0.22)',
      lw: isActive ? 2.2 : 1.2,
      glow: isActive ? '#818cf8' : null,
      glowBlur: 18,
    });
    circle(ctx, x + 26, y + 22, 12, { fill: isActive ? '#818cf8' : 'rgba(148,163,184,0.25)' });
    text(ctx, String(i + 1), x + 26, y + 27, { size: 14, weight: 700, color: isActive ? '#0b1020' : '#e2e8f0', align: 'center' });
    text(ctx, label, x + 50, y + 28, { size: 18, weight: 600, color: isActive ? '#ffffff' : '#dbe6f2' });
    checkMark(ctx, x + 500, y + 22, 18, '#a5e3ff', clamp01((localT - times[i] - 0.15) / 0.45), 3);
    ctx.restore();
  });
}

function zY(cx, cy) {
  return { cx, cy };
}

/* ------------------------------------------------------------------ */
/* 13. Üç üst âlem karşılaştırması                                     */
/* ------------------------------------------------------------------ */
export function comparisonVisual(ctx, o) {
  const { t, localT, p, dur, pal, at } = o;
  const cols = [
    { name: 'Bacteria', color: '#38bdf8', lines: ['Peptidoglikan duvar', 'Ester lipit', 'Zar içi organel yok'], glyph: 'rod' },
    { name: 'Archaea', color: '#fbbf24', lines: ['S-tabaka örtü', 'Eter lipit', 'Zar içi organel yok'], glyph: 'arch' },
    { name: 'Eukarya', color: '#4ade80', lines: ['Çekirdek zarı', 'Zarlı organeller', '80S ribozom'], glyph: 'euk' },
  ];
  const times = cols.map((c, i) => at(c.name, 0.45 + i * 1.6 + (dur * 0.3 * i) / 3));
  let active = -1;
  for (let i = 0; i < 3; i += 1) if (localT >= times[i]) active = i;
  cols.forEach((col, i) => {
    const { a, k } = pop(localT, times[i], 0.5);
    const x = 40 + i * 372;
    const y = 36;
    const w = 332;
    const h = 300;
    const isActive = i === active;
    if (a <= 0.004) return;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate(x + w / 2, y + h / 2);
    const scale = k * (isActive ? 1 + 0.02 * pulse(t, 2.6) : 1);
    ctx.scale(scale, scale);
    ctx.translate(-w / 2, -h / 2 - (1 - k) * 16);
    panel(ctx, 0, 0, w, h, {
      r: 22,
      fill: isActive ? rgba(col.color, 0.16) : 'rgba(12,25,43,0.75)',
      stroke: isActive ? col.color : rgba(col.color, 0.4),
      lw: isActive ? 2.6 : 1.5,
      glow: isActive ? col.color : null,
      glowBlur: 24,
    });
    // glif
    const gx = 62;
    const gy = 62;
    if (col.glyph === 'rod') {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(-0.25 + Math.sin(t * 1.2) * 0.08);
      fillRR(ctx, -34, -16, 68, 32, 16, rgba(col.color, 0.35));
      ctx.strokeStyle = col.color;
      ctx.lineWidth = 2.5;
      rr(ctx, -34, -16, 68, 32, 16);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(34, 0);
      ctx.bezierCurveTo(52, -14 + Math.sin(t * 4) * 8, 56, 14 + Math.cos(t * 4) * 8, 70, 0);
      ctx.strokeStyle = rgba(col.color, 0.8);
      ctx.lineWidth = 2.5;
      ctx.stroke();
      for (let d = 0; d < 3; d += 1) circle(ctx, -14 + d * 14, Math.sin(t * 2 + d) * 4, 3, { fill: col.color });
      ctx.restore();
    } else if (col.glyph === 'arch') {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(0.2 + Math.sin(t * 1.1) * 0.08);
      for (let d = 0; d < 6; d += 1) {
        const px = -30 + d * 12;
        line(ctx, px, -17, px, -25, rgba(col.color, 0.7), 2.5);
        line(ctx, px, 17, px, 25, rgba(col.color, 0.7), 2.5);
      }
      fillRR(ctx, -34, -17, 68, 34, 8, rgba(col.color, 0.32));
      ctx.strokeStyle = col.color;
      ctx.lineWidth = 2.5;
      rr(ctx, -34, -17, 68, 34, 8);
      ctx.stroke();
      for (let d = 0; d < 3; d += 1) circle(ctx, -14 + d * 14, Math.cos(t * 2 + d) * 3, 3, { fill: col.color });
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(gx, gy);
      circle(ctx, 0, 0, 34, { fill: rgba(col.color, 0.16), stroke: col.color, lw: 2.5 });
      circle(ctx, -4, -2, 13, { fill: rgba('#a78bfa', 0.6), stroke: '#c4b5fd', lw: 1.5 });
      for (let d = 0; d < 4; d += 1) {
        const ang = t * 0.9 + d * 1.57;
        circle(ctx, Math.cos(ang) * 21, Math.sin(ang) * 21 + 6, 3.5, { fill: d % 2 ? '#fb923c' : '#4ade80' });
      }
      ctx.restore();
    }
    text(ctx, col.name, 104, 56, { size: 25, weight: 700, color: '#ffffff' });
    line(ctx, 24, 104, w - 24, 104, rgba(col.color, 0.4), 1.5);
    col.lines.forEach((ln, li) => {
      const lineT = times[i] + 0.28 + li * 0.2;
      const lu = clamp01((localT - lineT) / 0.35);
      if (lu <= 0.004) return;
      const ly = 140 + li * 44;
      ctx.save();
      ctx.globalAlpha *= lu;
      ctx.translate((1 - easeOutCubic(lu)) * 14, 0);
      circle(ctx, 34, ly - 6, 4.5, { fill: col.color });
      text(ctx, ln, 50, ly, { size: 17, weight: 500, color: '#dbe6f2' });
      ctx.restore();
    });
    if (isActive) {
      const sweep = (t * 0.4) % 1;
      fillRR(ctx, 24 + sweep * (w - 48 - 46), h - 24, 46, 4, 2, rgba(col.color, 0.55 * Math.sin(Math.PI * sweep)));
    }
    ctx.restore();
  });
  text(ctx, 'Üç üst âlem: hücre planı ve moleküler imzalar', 576, 376, {
    size: 16,
    weight: 600,
    color: 'rgba(203,213,225,0.78)',
    align: 'center',
  });
}

export const VISUALS = {
  timeline: timelineVisual,
  method: methodVisual,
  virus: virusVisual,
  water: waterVisual,
  molecule: moleculeVisual,
  dna: dnaVisual,
  enzyme: enzymeVisual,
  cell: cellVisual,
  membrane: membraneVisual,
  taxonomy: taxonomyVisual,
  biodiversity: biodiversityVisual,
  ethics: ethicsVisual,
  comparison: comparisonVisual,
};
