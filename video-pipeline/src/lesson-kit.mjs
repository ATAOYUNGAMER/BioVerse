/**
 * Ortak Canvas 2D çizim yardımcıları (tarayıcı + @napi-rs/canvas).
 * Hem sitedeki oynatıcı hem MP4 üretim hattı aynı çizim kodunu kullanır.
 */

export const FONT = '"Segoe UI", "Inter", "Trebuchet MS", Arial, sans-serif';

export const PALETTES = {
  aqua: { from: '#0d9488', to: '#34d399', soft: '#99f6e4' },
  cyan: { from: '#0284c7', to: '#38bdf8', soft: '#bae6fd' },
  violet: { from: '#6d28d9', to: '#a78bfa', soft: '#ddd6fe' },
  lime: { from: '#4d7c0f', to: '#a3e635', soft: '#ecfccb' },
  amber: { from: '#b45309', to: '#fbbf24', soft: '#fef3c7' },
  rose: { from: '#be123c', to: '#fb7185', soft: '#ffe4e6' },
};

export function paletteFor(accent) {
  return PALETTES[accent] ?? PALETTES.aqua;
}

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const lerp = (a, b, u) => a + (b - a) * u;
export const easeOutCubic = (u) => 1 - Math.pow(1 - clamp01(u), 3);
export const easeInOutCubic = (u) => {
  const x = clamp01(u);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutBack = (u) => {
  const x = clamp01(u);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const pulse = (t, speed = 1, phase = 0) => 0.5 + 0.5 * Math.sin(t * speed + phase);

function parseHex(hex) {
  let h = String(hex).replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function rgba(hex, a = 1) {
  const [r, g, b] = parseHex(hex);
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
}

export function mix(hexA, hexB, u) {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  const k = clamp01(u);
  return `rgb(${Math.round(lerp(a[0], b[0], k))},${Math.round(lerp(a[1], b[1], k))},${Math.round(lerp(a[2], b[2], k))})`;
}

export function setFont(ctx, size, weight = 400) {
  ctx.font = `${weight} ${size}px ${FONT}`;
}

export function measure(ctx, s, size, weight = 400) {
  ctx.save();
  setFont(ctx, size, weight);
  const w = ctx.measureText(String(s ?? '')).width;
  ctx.restore();
  return w;
}

export function clipText(ctx, s, maxW) {
  const str = String(s ?? '');
  ctx.save();
  let out = str;
  if (ctx.measureText(out).width > maxW) {
    while (out.length > 1 && ctx.measureText(`${out}…`).width > maxW) out = out.slice(0, -1);
    out = `${out.trim()}…`;
  }
  ctx.restore();
  return out;
}

export function text(ctx, str, x, y, o = {}) {
  const s = String(str ?? '');
  if (!s) return;
  const {
    size = 18,
    weight = 400,
    color = '#e2e8f0',
    alpha = 1,
    align = 'left',
    baseline = 'alphabetic',
    shadow = null,
    shadowBlur = 16,
    stroke = null,
    strokeWidth = 4,
    maxWidth = null,
  } = o;
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  setFont(ctx, size, weight);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if (shadow && alpha > 0.02) {
    ctx.shadowColor = shadow;
    ctx.shadowBlur = shadowBlur;
  }
  if (stroke) {
    ctx.lineJoin = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = strokeWidth;
    ctx.strokeText(s, x, y, maxWidth ?? undefined);
  }
  ctx.fillStyle = color;
  ctx.fillText(s, x, y, maxWidth ?? undefined);
  ctx.restore();
}

export function wrapText(ctx, str, maxW, size, weight = 400, maxLines = 2) {
  const words = String(str ?? '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  ctx.save();
  setFont(ctx, size, weight);
  const lines = [];
  let current = '';
  for (const word of words) {
    const cand = current ? `${current} ${word}` : word;
    if (ctx.measureText(cand).width <= maxW || !current) current = cand;
    else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  ctx.restore();
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (last.length > 1 && measure(ctx, `${last}…`, size, weight) > maxW) last = last.slice(0, -1);
    kept[maxLines - 1] = `${last.trim()}…`;
    return kept;
  }
  return lines;
}

export function fitText(ctx, str, maxW, size, weight = 400, min = 12) {
  let s = size;
  while (s > min && measure(ctx, str, s, weight) > maxW) s -= 1;
  return s;
}

export function rr(ctx, x, y, w, h, r = 12) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, o = {}) {
  const {
    r = 16,
    fill = 'rgba(15,28,48,0.72)',
    stroke = 'rgba(148,163,184,0.25)',
    lw = 1.5,
    alpha = 1,
    glow = null,
    glowBlur = 22,
  } = o;
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (glow) {
    ctx.shadowColor = glow;
    ctx.shadowBlur = glowBlur;
  }
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

export function fillRR(ctx, x, y, w, h, r, fill, alpha = 1) {
  if (alpha <= 0.004 || w <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

export function circle(ctx, x, y, r, o = {}) {
  const { fill = null, stroke = null, lw = 2, alpha = 1, glow = null, glowBlur = 16, dash = null, dashOffset = 0 } = o;
  if (r <= 0 || alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (glow) {
    ctx.shadowColor = glow;
    ctx.shadowBlur = glowBlur;
  }
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    if (dash) {
      ctx.setLineDash(dash);
      ctx.lineDashOffset = dashOffset;
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

export function line(ctx, x1, y1, x2, y2, color, lw = 2, o = {}) {
  const { alpha = 1, dash = null, dashOffset = 0, cap = 'round' } = o;
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = cap;
  if (dash) {
    ctx.setLineDash(dash);
    ctx.lineDashOffset = dashOffset;
  }
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function linGrad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  return g;
}

export function radGrad(ctx, x0, y0, r0, x1, y1, r1, stops) {
  const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  return g;
}

/** Yönlü, akan kesikli ok. */
export function flowArrow(ctx, x1, y1, x2, y2, o = {}) {
  const { color = '#38bdf8', lw = 3, alpha = 1, t = 0, head = 10, dash = [9, 9], speed = 28 } = o;
  if (alpha <= 0.004) return;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ex = x2 - Math.cos(ang) * head * 0.9;
  const ey = y2 - Math.sin(ang) * head * 0.9;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.setLineDash(dash);
  ctx.lineDashOffset = -t * speed;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(ex, ey);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - 0.46) * head, y2 - Math.sin(ang - 0.46) * head);
  ctx.lineTo(x2 - Math.cos(ang + 0.46) * head, y2 - Math.sin(ang + 0.46) * head);
  ctx.closePath();
  ctx.fill();
  const u = (t * 0.75) % 1;
  const px = lerp(x1, ex, u);
  const py = lerp(y1, ey, u);
  ctx.globalAlpha *= 0.75 * Math.sin(Math.PI * u);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(px, py, Math.max(1.8, lw * 0.75), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function checkMark(ctx, x, y, size, color, u = 1, lw = null) {
  if (u <= 0.01) return;
  const e = easeOutCubic(u);
  const w = lw ?? Math.max(2.2, size * 0.17);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const p1 = { x: x - size * 0.45, y: y + size * 0.02 };
  const p2 = { x: x - size * 0.08, y: y + size * 0.38 };
  const p3 = { x: x + size * 0.48, y: y - size * 0.36 };
  const l1 = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  const l2 = Math.hypot(p3.x - p2.x, p3.y - p2.y);
  const total = l1 + l2;
  ctx.setLineDash([total, total]);
  ctx.lineDashOffset = total * (1 - e);
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.stroke();
  ctx.restore();
}

/** Düzenli dalgalanan organik kapalı eğri yolu. */
export function blobPath(ctx, cx, cy, rx, ry, t, amp = 0.03, phase = 0, lobes = 5) {
  const steps = 72;
  ctx.beginPath();
  for (let i = 0; i <= steps; i += 1) {
    const th = (i / steps) * Math.PI * 2;
    const k = 1 + amp * Math.sin(lobes * th + t * 1.1 + phase) + amp * 0.6 * Math.sin((lobes - 2) * th - t * 0.8);
    const x = cx + Math.cos(th) * rx * k;
    const y = cy + Math.sin(th) * ry * k;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

/** Ölçekli, dönük çizim bloğu: fn(ctx) çağrısı verilen merkez etrafında döner. */
export function withTransform(ctx, x, y, rotation, scale, alpha, fn) {
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  if (rotation) ctx.rotate(rotation);
  if (scale !== 1) ctx.scale(scale, scale);
  fn();
  ctx.restore();
}

export function hexPoint(cx, cy, r, index = 0, rotation = 0) {
  const a = rotation + (index / 6) * Math.PI * 2 - Math.PI / 2;
  return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
}
