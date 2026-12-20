/**
 * Canvas 2D çizim yardımcıları (video-pipeline).
 * Tüm sahneler @napi-rs/canvas üzerinde doğrudan vektör çizimi yapar.
 */

export const FONT = '"Segoe UI", "Arial", sans-serif';

export const COLORS = {
  white: '#f8fafc',
  ink: '#e2e8f0',
  muted: '#94a3b8',
  dim: '#64748b',
  panel: '#0b1626',
  teal: '#2dd4bf',
  cyan: '#38bdf8',
  sky: '#7dd3fc',
  indigo: '#818cf8',
  violet: '#a78bfa',
  pink: '#f472b6',
  amber: '#fbbf24',
  yellow: '#fde047',
  lime: '#a3e635',
  emerald: '#34d399',
  green: '#4ade80',
  orange: '#fb923c',
  red: '#f87171',
};

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const lerp = (a, b, u) => a + (b - a) * u;
export const easeOutCubic = (u) => 1 - Math.pow(1 - clamp01(u), 3);
export const easeInOutCubic = (u) => {
  const x = clamp01(u);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutQuint = (u) => 1 - Math.pow(1 - clamp01(u), 5);
export const backOut = (u) => {
  const x = clamp01(u);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const pulse = (t, speed = 1, phase = 0) => 0.5 + 0.5 * Math.sin(t * speed + phase);

export function parseHex(hex) {
  let h = String(hex).replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function rgba(hex, a = 1) {
  const [r, g, b] = parseHex(hex);
  return `rgba(${r},${g},${b},${a})`;
}

export function mix(hexA, hexB, u) {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  const k = clamp01(u);
  return `rgb(${Math.round(lerp(a[0], b[0], k))},${Math.round(lerp(a[1], b[1], k))},${Math.round(lerp(a[2], b[2], k))})`;
}

export function setFont(ctx, size, weight = 400, italic = false) {
  ctx.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${FONT}`;
}

export function measure(ctx, str, size, weight = 400, ls = 0) {
  ctx.save();
  setFont(ctx, size, weight);
  if (ls && 'letterSpacing' in ctx) ctx.letterSpacing = `${ls}px`;
  const w = ctx.measureText(String(str)).width;
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.restore();
  return w;
}

/**
 * Metin çiz (saved/restored). Tüm parametreler isteğe bağlı.
 */
export function text(ctx, str, x, y, o = {}) {
  const s = String(str ?? '');
  if (!s) return;
  const {
    size = 16,
    weight = 400,
    fill = COLORS.ink,
    align = 'left',
    baseline = 'alphabetic',
    alpha = 1,
    ls = 0,
    stroke = null,
    strokeWidth = 5,
    shadow = null,
    shadowBlur = 16,
    shadowY = 0,
    italic = false,
    maxWidth = null,
  } = o;
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  setFont(ctx, size, weight, italic);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if (ls && 'letterSpacing' in ctx) ctx.letterSpacing = `${ls}px`;
  if (shadow) {
    ctx.shadowColor = shadow;
    ctx.shadowBlur = shadowBlur;
    ctx.shadowOffsetY = shadowY;
  }
  if (stroke) {
    ctx.lineJoin = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = strokeWidth;
    ctx.strokeText(s, x, y, maxWidth ?? undefined);
  }
  ctx.fillStyle = fill;
  ctx.fillText(s, x, y, maxWidth ?? undefined);
  if (ls && 'letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.restore();
}

export function wrapText(ctx, str, maxWidth, size, weight = 400, maxLines = 2) {
  const words = String(str ?? '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  ctx.save();
  setFont(ctx, size, weight);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) current = candidate;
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
    while (last.length > 1 && measure(ctx, `${last}…`, size, weight) > maxWidth) last = last.slice(0, -1);
    kept[maxLines - 1] = `${last.trim()}…`;
    return kept;
  }
  return lines;
}

export function fitSize(ctx, str, maxWidth, size, weight = 400, min = 16) {
  let s = size;
  while (s > min && measure(ctx, str, s, weight) > maxWidth) s -= 1;
  return s;
}

export function rrPath(ctx, x, y, w, h, r = 16) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function fillRR(ctx, x, y, w, h, r, fill) {
  ctx.save();
  rrPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

export function strokeRR(ctx, x, y, w, h, r, stroke, lineWidth = 2, alpha = 1) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  rrPath(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.restore();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2, o = {}) {
  const { dash = null, dashOffset = 0, alpha = 1, cap = 'round' } = o;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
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

export function circle(ctx, x, y, r, o = {}) {
  const { fill = null, stroke = null, lineWidth = 2, alpha = 1, shadow = null, shadowBlur = 16, dash = null, dashOffset = 0 } = o;
  if (r <= 0 || alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (shadow) {
    ctx.shadowColor = shadow;
    ctx.shadowBlur = shadowBlur;
  }
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    if (dash) {
      ctx.setLineDash(dash);
      ctx.lineDashOffset = dashOffset;
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

export function glow(ctx, color, blur, fn) {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
  fn();
  ctx.restore();
}

export function linearGradient(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  return g;
}

export function radialGradient(ctx, x0, y0, r0, x1, y1, r1, stops) {
  const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  return g;
}

export function quadPoint(p0, p1, p2, u) {
  const a = (1 - u) * (1 - u);
  const b = 2 * (1 - u) * u;
  const c = u * u;
  return { x: a * p0.x + b * p1.x + c * p2.x, y: a * p0.y + b * p1.y + c * p2.y };
}

/** Yönlü, akan kesikli ok. */
export function flowArrow(ctx, x1, y1, x2, y2, o = {}) {
  const { color = COLORS.cyan, width = 3, alpha = 1, t = 0, head = 10, dash = [9, 9], speed = 26 } = o;
  if (alpha <= 0.004) return;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ex = x2 - Math.cos(ang) * head * 0.9;
  const ey = y2 - Math.sin(ang) * head * 0.9;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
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
  ctx.lineTo(x2 - Math.cos(ang - 0.48) * head, y2 - Math.sin(ang - 0.48) * head);
  ctx.lineTo(x2 - Math.cos(ang + 0.48) * head, y2 - Math.sin(ang + 0.48) * head);
  ctx.closePath();
  ctx.fill();
  // hareketli parlak nokta
  const u = (t * 0.7) % 1;
  ctx.globalAlpha *= 0.9 * Math.sin(Math.PI * u);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(lerp(x1, ex, u), lerp(y1, ey, u), Math.max(2, width * 0.9), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Kart arka planı + kenarlık + isteğe bağlı vurgu. */
export function panel(ctx, x, y, w, h, o = {}) {
  const {
    rx = 18,
    fill = 'rgba(15,26,45,0.78)',
    stroke = 'rgba(148,163,184,0.24)',
    lineWidth = 1.8,
    alpha = 1,
    shadow = null,
    shadowBlur = 24,
  } = o;
  if (alpha <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (shadow) {
    ctx.shadowColor = shadow;
    ctx.shadowBlur = shadowBlur;
  }
  rrPath(ctx, x, y, w, h, rx);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.restore();
}

/** Küçük onay işareti (çizilme animasyonlu). */
export function checkMark(ctx, x, y, size, color, u = 1, lineWidth = null) {
  if (u <= 0.01) return;
  const e = easeOutCubic(u);
  const w = lineWidth ?? Math.max(2.5, size * 0.17);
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
