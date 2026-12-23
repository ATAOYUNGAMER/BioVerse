import React, { useId } from 'react';
import type { BiologySectionId } from '../types/bioverse';

interface SectionLogoProps {
  section: BiologySectionId;
  className?: string;
}

interface LogoStyle {
  from: string;
  to: string;
  ring: string;
}

/**
 * Her ana bölümün kendi amblemi: ayrı renk, ayrı çizgi simge.
 * Renkler bölümün sayfa tonuyla uyumludur.
 */
const STYLES: Record<string, LogoStyle> = {
  organisms: { from: '#2563eb', to: '#06b6d4', ring: '#bfdbfe' },
  viruses: { from: '#e11d48', to: '#fb7185', ring: '#fecdd3' },
  'human-biology': { from: '#f43f5e', to: '#fb923c', ring: '#fecdd3' },
  'cell-molecular': { from: '#059669', to: '#2dd4bf', ring: '#a7f3d0' },
  genetics: { from: '#7c3aed', to: '#e879f9', ring: '#e9d5ff' },
  ecology: { from: '#16a34a', to: '#a3e635', ring: '#bbf7d0' },
  biochemistry: { from: '#4f46e5', to: '#a855f7', ring: '#c7d2fe' },
  evolution: { from: '#7c3aed', to: '#38bdf8', ring: '#ddd6fe' },
  grade9: { from: '#1d4ed8', to: '#6366f1', ring: '#c7d2fe' },
  scientists: { from: '#0e7490', to: '#22d3ee', ring: '#a5f3fc' },
  'everyday-biology': { from: '#0ea5e9', to: '#14b8a6', ring: '#bae6fd' },
  'plant-care': { from: '#15803d', to: '#84cc16', ring: '#bbf7d0' },
  labs: { from: '#0369a1', to: '#38bdf8', ring: '#bae6fd' },
  discover: { from: '#4338ca', to: '#0ea5e9', ring: '#c7d2fe' },
  'biyo-ai': { from: '#34d399', to: '#047857', ring: '#a7f3d0' },
};

const FALLBACK: LogoStyle = { from: '#334155', to: '#0f172a', ring: '#cbd5e1' };

/** Beyaz çizgi amblemler. Her biri 64×64 tuvalde ortalanmıştır. */
const EMBLEMS: Record<string, React.ReactNode> = {
  // Canlılar: gövde, antenler ve bacakları olan böcek silueti.
  organisms: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="32" cy="38" rx="11" ry="13" fill="#ffffff" fillOpacity="0.2" />
      <path d="M32 25v26" />
      <circle cx="32" cy="20" r="5" fill="#ffffff" fillOpacity="0.9" stroke="none" />
      <path d="M28 16 24 11M36 16l4-5" />
      <path d="M21 31 14 27M21 38H12M21 45l-7 4M43 31l7-4M43 38h9M43 45l7 4" />
    </g>
  ),
  // Virüsler: yüzey dikenleri olan çok yüzlü kapsit.
  viruses: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 14 46 22v18L32 48 18 40V22z" fill="#ffffff" fillOpacity="0.18" />
      <path d="M32 14v34M18 22l28 18M46 22 18 40" strokeOpacity="0.75" />
      <path d="M32 14v-6M46 22l5-3M46 40l5 3M32 48v6M18 40l-5 3M18 22l-5-3" />
      <circle cx="32" cy="31" r="4" fill="#ffffff" stroke="none" />
    </g>
  ),
  // İnsan biyolojisi: insan silueti ve kalp.
  'human-biology': (
    <g fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="15" r="5.5" fill="#ffffff" fillOpacity="0.85" stroke="none" />
      <path d="M32 22v18M22 29l10-4 10 4M24 51l8-11 8 11" />
      <path
        d="M45 26c2.6-2.4 6-1 6 1.8 0 2.6-3.4 5.2-6 7.2-2.6-2-6-4.6-6-7.2 0-2.8 3.4-4.2 6-1.8z"
        fill="#ffffff"
        fillOpacity="0.9"
        stroke="none"
      />
    </g>
  ),
  // Hücre ve moleküler: çekirdekli hücre ve organeller.
  'cell-molecular': (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="18" fill="#ffffff" fillOpacity="0.14" />
      <circle cx="32" cy="32" r="6.5" fill="#ffffff" fillOpacity="0.85" stroke="none" />
      <ellipse cx="21" cy="24" rx="4" ry="2.4" transform="rotate(-25 21 24)" />
      <ellipse cx="43" cy="41" rx="4" ry="2.4" transform="rotate(20 43 41)" />
      <circle cx="43" cy="23" r="2.2" fill="#ffffff" stroke="none" />
      <circle cx="22" cy="41" r="2.2" fill="#ffffff" stroke="none" />
    </g>
  ),
  // Genetik: çift sarmal ve baz çiftleri.
  genetics: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round">
      <path d="M25 11c10 8 10 34 0 42M39 11c-10 8-10 34 0 42" />
      <path d="M26 20h12M23.5 32h17M26 44h12" strokeOpacity="0.85" />
    </g>
  ),
  // Ekoloji: güneş, yaprak ve su damlası.
  ecology: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="26" r="7" fill="#ffffff" fillOpacity="0.85" stroke="none" />
      <path d="M32 12v-4M32 44v-4M18 26h-4M50 26h-4M22 16l-3-3M42 16l3-3" />
      <path
        d="M20 46c1-9 7-13 16-13-1 9-7 13-16 13z"
        fill="#ffffff"
        fillOpacity="0.9"
        stroke="none"
      />
      <path d="M43 40c2 2.4 4 4.6 4 6.6a4 4 0 0 1-8 0c0-2 2-4.2 4-6.6z" fill="#ffffff" fillOpacity="0.75" stroke="none" />
    </g>
  ),
  // Biyokimya: halka yapı ve bağlar.
  biochemistry: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 14 44 21v14l-12 7-12-7V21z" fill="#ffffff" fillOpacity="0.15" />
      <circle cx="32" cy="14" r="3.2" fill="#ffffff" stroke="none" />
      <circle cx="44" cy="21" r="3.2" fill="#ffffff" stroke="none" />
      <circle cx="44" cy="35" r="3.2" fill="#ffffff" stroke="none" />
      <circle cx="20" cy="21" r="3.2" fill="#ffffff" stroke="none" />
      <circle cx="20" cy="35" r="3.2" fill="#ffffff" stroke="none" />
      <path d="M32 42v8M24 44h16" strokeOpacity="0.8" />
    </g>
  ),
  // Evrim: dallanan soy ağacı.
  evolution: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 50V30l12-8 12 8v20" />
      <path d="M20 38h24M32 22V12" />
      <circle cx="20" cy="50" r="3.2" fill="#ffffff" stroke="none" />
      <circle cx="44" cy="50" r="3.2" fill="#ffffff" stroke="none" />
      <circle cx="32" cy="12" r="3.2" fill="#ffffff" stroke="none" />
    </g>
  ),
  // 9. sınıf: açık kitap ve yaprak.
  grade9: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 22c-3-3-8-4-14-4v26c6 0 11 1 14 4 3-3 8-4 14-4V18c-6 0-11 1-14 4z" fill="#ffffff" fillOpacity="0.16" />
      <path d="M32 22v26" />
      <path d="M24 28h5M24 34h5M35 28h5M35 34h5" strokeOpacity="0.8" />
    </g>
  ),
  // Bilim insanları: mikroskop.
  scientists: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M27 12h7v12h-7z" fill="#ffffff" fillOpacity="0.35" />
      <path d="M26 24c0 8 6 14 14 14" />
      <path d="M44 40 38 34" />
      <path d="M22 50h22" />
      <path d="M33 38l-3 12" />
      <circle cx="41" cy="29" r="4" fill="#ffffff" fillOpacity="0.85" stroke="none" />
    </g>
  ),
  // Günlük biyoloji: nabız çizgili kalp.
  'everyday-biology': (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M32 46S15 36 15 26.5C15 22 18.5 19 22.5 19c3.6 0 7.4 2.6 9.5 6 2.1-3.4 5.9-6 9.5-6C45.5 19 49 22 49 26.5 49 36 32 46 32 46z"
        fill="#ffffff"
        fillOpacity="0.18"
      />
      <path d="M18 32h7l3-6 5 12 3-6h10" />
    </g>
  ),
  // Bitki bakımı: saksı, filiz ve su damlası.
  'plant-care': (
    <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 42h16l-2.5 12h-11z" fill="#ffffff" fillOpacity="0.25" />
      <path d="M32 42V24" />
      <path d="M32 30c-7 0-11-4-11-10 7 0 11 4 11 10z" fill="#ffffff" fillOpacity="0.9" stroke="none" />
      <path d="M32 26c6 0 9.5-3.5 9.5-9-6 0-9.5 3.5-9.5 9z" fill="#ffffff" fillOpacity="0.7" stroke="none" />
      <path d="M45 14c1.8 2.2 3.6 4.2 3.6 6a3.6 3.6 0 0 1-7.2 0c0-1.8 1.8-3.8 3.6-6z" fill="#ffffff" stroke="none" />
    </g>
  ),
  // Laboratuvar: balon joje ve kabarcıklar.
  labs: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M27 13h10v9l9 21a5 5 0 0 1-4.6 7H22.6A5 5 0 0 1 18 43l9-21z" fill="#ffffff" fillOpacity="0.16" />
      <path d="M22 38h20" />
      <circle cx="28" cy="44" r="2.2" fill="#ffffff" stroke="none" />
      <circle cx="36" cy="46" r="1.6" fill="#ffffff" stroke="none" />
    </g>
  ),
  // Keşfet: pusula gülü.
  discover: (
    <g fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="18" fill="#ffffff" fillOpacity="0.14" />
      <path d="M32 18v5M32 41v5M18 32h5M41 32h5" />
      <path d="M39 25 35 35l-10 4 4-10z" fill="#ffffff" fillOpacity="0.85" stroke="none" />
    </g>
  ),
  // Biyo AI: yaprak.
  'biyo-ai': (
    <g>
      <path d="M18 44c-1-16 9-27 28-28 1 17-9 29-25 29-1.8 0-3-0.4-3-1z" fill="#ffffff" fillOpacity="0.92" />
      <path d="M20.5 42.5c7.5-9.5 14.5-15 23-20" fill="none" stroke="#047857" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M27 35c0-3 1-5.5 2.5-7.5M31.5 30.5c3 0 5.5 1 7.5 2.5" fill="none" stroke="#047857" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />
    </g>
  ),
};

/** Bölüm amblemi: renkli yuvarlak zemin üzerinde beyaz çizgi simge. */
export const SectionLogo: React.FC<SectionLogoProps> = ({ section, className = 'w-12 h-12' }) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bgId = `section-logo-bg-${uid}`;
  const style = STYLES[section] ?? FALLBACK;
  const emblem = EMBLEMS[section] ?? EMBLEMS.organisms;

  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label={section} focusable="false">
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={style.from} />
          <stop offset="100%" stopColor={style.to} />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill={`url(#${bgId})`} />
      <circle cx="32" cy="32" r="29" fill="none" stroke={style.ring} strokeOpacity="0.55" strokeWidth="2" />
      {emblem}
    </svg>
  );
};
