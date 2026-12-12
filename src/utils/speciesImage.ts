import { getMappedImage, type MediaEntityKind } from '../data/mediaImageMap';
import type { OrganismCategory } from '../types/bioverse';

type PlateKind = OrganismCategory | 'virus' | 'molecule' | 'system';

interface PlatePalette {
  base: string;
  glow: string;
  accent: string;
}

const PALETTES: Record<PlateKind, PlatePalette> = {
  bacteria: { base: '#042f2e', glow: '#0d9488', accent: '#5eead4' },
  archaea: { base: '#3b0764', glow: '#9333ea', accent: '#e9d5ff' },
  animal: { base: '#4c0519', glow: '#e11d48', accent: '#fecdd3' },
  plant: { base: '#052e16', glow: '#16a34a', accent: '#bbf7d0' },
  fungus: { base: '#451a03', glow: '#d97706', accent: '#fde68a' },
  protist: { base: '#082f49', glow: '#0284c7', accent: '#bae6fd' },
  virus: { base: '#2e1065', glow: '#7c3aed', accent: '#ddd6fe' },
  molecule: { base: '#0f172a', glow: '#4f46e5', accent: '#c7d2fe' },
  system: { base: '#7f1d1d', glow: '#dc2626', accent: '#fecaca' },
};

/** FNV-1a: stable across browsers so a given taxon always gets the same plate. */
function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function motifFor(kind: PlateKind, seed: number, accent: string): string {
  const variant = seed % 3;
  switch (kind) {
    case 'bacteria':
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <rect x="265" y="165" width="270" height="90" rx="45" />
        <path d="M300 210 H500" stroke-dasharray="12 16" />
        <path d="M265 190 Q205 150 170 195 M535 190 Q595 150 630 195" />
        <path d="M265 230 Q205 270 170 225 M535 230 Q595 270 630 225" opacity="0.55" />
        <circle cx="400" cy="210" r="${18 + variant * 4}" opacity="0.5" />
      </g>`;
    case 'archaea':
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <rect x="300" y="120" width="200" height="180" rx="20" />
        <path d="M300 180 H500 M300 240 H500 M366 120 V300 M434 120 V300" opacity="0.5" />
        <circle cx="400" cy="210" r="${22 + variant * 4}" opacity="0.4" />
      </g>`;
    case 'plant':
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <path d="M400 320 C400 220 330 140 250 110 C270 210 320 285 400 320 Z" />
        <path d="M400 320 C400 220 470 140 550 110 C530 210 480 285 400 320 Z" />
        <path d="M400 320 V120" stroke-dasharray="8 12" />
        <path d="M400 190 L320 155 M400 190 L480 155 M400 250 L335 220 M400 250 L465 220" opacity="0.45" />
      </g>`;
    case 'fungus':
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <path d="M250 200 Q400 ${105 + variant * 8} 550 200 Q400 250 250 200 Z" />
        <path d="M372 205 Q368 280 340 320 H460 Q432 280 428 205" />
        <circle cx="340" cy="182" r="11" /><circle cx="460" cy="182" r="11" />
        <circle cx="400" cy="166" r="9" />
      </g>`;
    case 'protist':
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <ellipse cx="400" cy="210" rx="${102 + variant * 4}" ry="72" />
        <circle cx="400" cy="210" r="24" />
        ${Array.from({ length: 16 }, (_, i) => {
          const angle = (i * Math.PI) / 8;
          const x1 = 400 + Math.cos(angle) * 108;
          const y1 = 210 + Math.sin(angle) * 75;
          const x2 = 400 + Math.cos(angle) * 128;
          const y2 = 210 + Math.sin(angle) * 95;
          return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" />`;
        }).join('')}
      </g>`;
    case 'virus':
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <polygon points="400,105 500,165 500,255 400,315 300,255 300,165" />
        <polygon points="400,105 440,160 400,210 360,160" opacity="0.6" />
        ${Array.from({ length: 12 }, (_, i) => {
          const angle = (i * Math.PI) / 6;
          const x1 = 400 + Math.cos(angle) * 78;
          const y1 = 210 + Math.sin(angle) * 78;
          const x2 = 400 + Math.cos(angle) * 98;
          const y2 = 210 + Math.sin(angle) * 98;
          return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" />`;
        }).join('')}
      </g>`;
    case 'molecule':
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <polygon points="400,130 470,170 470,250 400,290 330,250 330,170" />
        <polygon points="400,130 470,170 400,210 330,170" opacity="0.5" />
        <circle cx="400" cy="210" r="14" fill="${accent}" fill-opacity="0.35" />
        <path d="M470 170 H555 M330 170 H245" stroke-dasharray="6 10" />
      </g>`;
    case 'system':
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <circle cx="400" cy="150" r="42" />
        <path d="M400 192 V300 M400 220 L320 270 M400 220 L480 270 M400 300 L355 370 M400 300 L445 370" />
      </g>`;
    case 'animal':
    default:
      return `<g fill="none" stroke="${accent}" stroke-width="3" opacity="0.75">
        <path d="M400 120 C470 120 520 170 520 240 C520 290 470 315 400 315 C330 315 280 290 280 240 C280 170 330 120 400 120 Z" />
        <path d="M310 150 Q280 105 300 90 Q330 95 345 130 M490 150 Q520 105 500 90 Q470 95 455 130" />
        <circle cx="355" cy="205" r="12" fill="${accent}" fill-opacity="0.5" />
        <circle cx="445" cy="205" r="12" fill="${accent}" fill-opacity="0.5" />
        <path d="M365 265 Q400 285 435 265" />
      </g>`;
  }
}

/** Deterministic, taxon-specific illustration used when no Wikimedia photo exists. */
export function buildSpecimenPlate(
  kind: PlateKind,
  id: string,
  label: string,
  accentColor?: string,
): string {
  const seed = hashString(id);
  const palette = PALETTES[kind];
  const accent = accentColor || palette.accent;
  const rings = 3 + (seed % 3);
  const ringShapes = Array.from({ length: rings }, (_, i) => {
    const r = 65 + i * 52 + ((seed >> i) % 11);
    return `<circle cx="400" cy="215" r="${r}" fill="none" stroke="${palette.glow}" stroke-opacity="0.13" stroke-width="2" />`;
  }).join('');
  const dotOffset = 165 + (seed % 45);
  const symmetricDots = `
  <circle cx="${400 - dotOffset}" cy="215" r="6" fill="${palette.glow}" fill-opacity="0.25" />
  <circle cx="${400 + dotOffset}" cy="215" r="6" fill="${palette.glow}" fill-opacity="0.25" />
  <circle cx="400" cy="${215 - dotOffset / 2}" r="6" fill="${palette.glow}" fill-opacity="0.25" />
  <circle cx="400" cy="${215 + dotOffset / 2}" r="6" fill="${palette.glow}" fill-opacity="0.25" />`;

  // Mirrored accent pairs keep every plate symmetric while making each taxon visually distinct.
  const accentPairs = 2 + (seed % 4);
  const accentSpread = 130 + (seed % 5) * 20;
  const accentRadius = 5 + (seed % 3) * 3;
  const accentLayer = Array.from({ length: accentPairs }, (_, i) => {
    const y = 150 + i * (130 / Math.max(1, accentPairs - 1));
    const x = accentSpread + (i % 2) * 16;
    return `<circle cx="${400 - x}" cy="${y.toFixed(0)}" r="${accentRadius}" fill="${accent}" fill-opacity="0.16" />
    <circle cx="${400 + x}" cy="${y.toFixed(0)}" r="${accentRadius}" fill="${accent}" fill-opacity="0.16" />`;
  }).join('');
  const motifScale = 0.88 + (seed % 5) * 0.045;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
  <defs>
    <radialGradient id="bg" cx="0.5" cy="0.46" r="0.72">
      <stop offset="0" stop-color="${palette.glow}" stop-opacity="0.42" />
      <stop offset="1" stop-color="${palette.base}" />
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000000" stop-opacity="0" />
      <stop offset="1" stop-color="#000000" stop-opacity="0.78" />
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#bg)" />
  ${ringShapes}
  ${symmetricDots}
  <g transform="translate(400 215) scale(${motifScale.toFixed(3)}) translate(-400 -215)">
    ${motifFor(kind, seed, accent)}
    ${accentLayer}
  </g>
  <rect y="330" width="800" height="120" fill="url(#fade)" />
  <text x="40" y="392" fill="#ffffff" font-family="Georgia, serif" font-size="30" font-style="italic">${escapeXml(label)}</text>
  <text x="40" y="420" fill="${accent}" font-family="monospace" font-size="14" letter-spacing="3">BIOVERSE · SPECIMEN PLATE</text>
</svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Resolves an organism image: curated Wikimedia photo first, unique plate otherwise. */
export function resolveOrganismImage(input: {
  id: string;
  scientificName: string;
  category: OrganismCategory;
  accentColor?: string;
}): string {
  return (
    getMappedImage('organism', input.id) ??
    buildSpecimenPlate(input.category, input.id, input.scientificName, input.accentColor)
  );
}

/** Resolves images for viruses, molecules and body systems. */
export function resolveEntityImage(
  kind: Exclude<MediaEntityKind, 'organism'>,
  input: { id: string; label: string; accentColor?: string },
): string {
  return (
    getMappedImage(kind, input.id) ??
    buildSpecimenPlate(kind, input.id, input.label, input.accentColor)
  );
}
