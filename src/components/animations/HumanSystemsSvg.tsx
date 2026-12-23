import React from 'react';
import type { AnimationType, HumanAnatomyLayerId } from '../../types/bioverse';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';

export type CirculationLoopMode = 'all' | 'pulmonary' | 'systemic';

interface SvgProps {
  type: AnimationType;
  phase: number; // 0..1 continuous loop
  showAnnotations: boolean;
  selectedOrganId?: string | null;
  onSelectOrgan?: (organId: string) => void;
  lang: string;
  circulationLoop?: CirculationLoopMode;
  isDark?: boolean;
}

/* -------------------------------------------------------------------------- */
/*  Motion curves & shading helpers                                            */
/*  Only SVG gradients are used for depth; no blur filters (keeps GPU cost low).*/
/* -------------------------------------------------------------------------- */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** Cardiac cycle: fast ventricular ejection, dicrotic recoil, then a slow passive fill. */
const cardiacCycle = (phase: number) => {
  const p = ((phase % 1) + 1) % 1;
  const ejection = Math.exp(-Math.pow((p - 0.09) / 0.055, 2));
  const recoil = 0.34 * Math.exp(-Math.pow((p - 0.24) / 0.05, 2));
  const atrialKick = 0.2 * Math.exp(-Math.pow((p - 0.86) / 0.055, 2));
  return clamp01(ejection + recoil + atrialKick);
};

/** Respiratory cycle: quicker active inspiration (~40%) and slower passive expiration. */
const respiratoryCycle = (phase: number) => {
  const p = ((phase % 1) + 1) % 1;
  return p < 0.4 ? easeInOut(p / 0.4) : 1 - easeInOut((p - 0.4) / 0.6);
};

/** Point along a polyline; the eased spacing lets cells linger in capillary beds. */
const polylinePoint = (pts: Array<[number, number]>, u: number) => {
  const segCount = pts.length - 1;
  const scaled = (((u % 1) + 1) % 1) * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const local = easeInOut(scaled - idx);
  return {
    x: pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * local,
    y: pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * local,
  };
};

/** Shared anatomical gradients: volume shading for organs, glow for impulses. */
const AnatomyDefs: React.FC<{ isDark?: boolean }> = ({ isDark = true }) => (
  <defs>
    {/* Body volume */}
    <linearGradient id="hsBodyDark" x1="16%" y1="2%" x2="88%" y2="100%">
      <stop offset="0%" stopColor="#475569" stopOpacity="0.72" />
      <stop offset="45%" stopColor="#1e293b" stopOpacity="0.58" />
      <stop offset="100%" stopColor="#0f172a" stopOpacity="0.8" />
    </linearGradient>
    <linearGradient id="hsBodyLight" x1="16%" y1="2%" x2="88%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
      <stop offset="55%" stopColor="#e2e8f0" stopOpacity="0.9" />
      <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.95" />
    </linearGradient>
    <radialGradient id="hsBodySheen" cx="34%" cy="20%" r="66%">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="hsSurgicalLight" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={isDark ? '#e2e8f0' : '#ffffff'} stopOpacity={isDark ? 0.1 : 0.75} />
      <stop offset="100%" stopColor={isDark ? '#e2e8f0' : '#ffffff'} stopOpacity="0" />
    </radialGradient>
    <radialGradient id="hsCavity" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stopColor="#0f172a" stopOpacity={isDark ? 0.55 : 0.26} />
      <stop offset="70%" stopColor="#0f172a" stopOpacity={isDark ? 0.18 : 0.08} />
      <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="hsVignette" cx="50%" cy="48%" r="72%">
      <stop offset="55%" stopColor="#000000" stopOpacity="0" />
      <stop offset="100%" stopColor="#000000" stopOpacity={isDark ? 0.45 : 0.08} />
    </radialGradient>

    {/* Signal glows */}
    <radialGradient id="hsGlowGold" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
      <stop offset="45%" stopColor="#facc15" stopOpacity="0.45" />
      <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="hsGlowRed" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#fecaca" stopOpacity="0.85" />
      <stop offset="50%" stopColor="#ef4444" stopOpacity="0.35" />
      <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="hsGlowBlue" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.85" />
      <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.32" />
      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="hsGlowViolet" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.9" />
      <stop offset="50%" stopColor="#a855f7" stopOpacity="0.32" />
      <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="hsGlowTeal" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ccfbf1" stopOpacity="0.9" />
      <stop offset="50%" stopColor="#14b8a6" stopOpacity="0.32" />
      <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
    </radialGradient>

    {/* Blood */}
    <radialGradient id="hsRbcRed" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stopColor="#fecaca" />
      <stop offset="55%" stopColor="#ef4444" />
      <stop offset="100%" stopColor="#b91c1c" />
    </radialGradient>
    <radialGradient id="hsRbcBlue" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stopColor="#dbeafe" />
      <stop offset="55%" stopColor="#3b82f6" />
      <stop offset="100%" stopColor="#1d4ed8" />
    </radialGradient>

    {/* Organs */}
    <radialGradient id="hsHeartLeft" cx="32%" cy="24%" r="80%">
      <stop offset="0%" stopColor="#fca5a5" />
      <stop offset="45%" stopColor="#ef4444" />
      <stop offset="100%" stopColor="#991b1b" />
    </radialGradient>
    <radialGradient id="hsHeartRight" cx="32%" cy="24%" r="80%">
      <stop offset="0%" stopColor="#bfdbfe" />
      <stop offset="45%" stopColor="#2563eb" />
      <stop offset="100%" stopColor="#1e3a8a" />
    </radialGradient>
    <linearGradient id="hsLungTissue" x1="22%" y1="0%" x2="86%" y2="100%">
      <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
      <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.72" />
      <stop offset="100%" stopColor="#0369a1" stopOpacity="0.8" />
    </linearGradient>
    <linearGradient id="hsLiverTissue" x1="20%" y1="0%" x2="86%" y2="100%">
      <stop offset="0%" stopColor="#fca5a5" />
      <stop offset="35%" stopColor="#b91c1c" />
      <stop offset="100%" stopColor="#7f1d1d" />
    </linearGradient>
    <linearGradient id="hsStomachTissue" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stopColor="#fde68a" />
      <stop offset="40%" stopColor="#f59e0b" />
      <stop offset="100%" stopColor="#b45309" />
    </linearGradient>
    <linearGradient id="hsIntestineTissue" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stopColor="#fef08a" />
      <stop offset="45%" stopColor="#eab308" />
      <stop offset="100%" stopColor="#a16207" />
    </linearGradient>
    <linearGradient id="hsColonTissue" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stopColor="#c2410c" />
      <stop offset="100%" stopColor="#7c2d12" />
    </linearGradient>
    <radialGradient id="hsBrainTissue" cx="34%" cy="26%" r="78%">
      <stop offset="0%" stopColor="#ddd6fe" />
      <stop offset="45%" stopColor="#8b5cf6" />
      <stop offset="100%" stopColor="#5b21b6" />
    </radialGradient>
    <radialGradient id="hsKidneyTissue" cx="34%" cy="26%" r="78%">
      <stop offset="0%" stopColor="#fda4af" />
      <stop offset="50%" stopColor="#be123c" />
      <stop offset="100%" stopColor="#881337" />
    </radialGradient>
    <radialGradient id="hsMuscleTissue" cx="30%" cy="22%" r="82%">
      <stop offset="0%" stopColor="#fda4af" />
      <stop offset="50%" stopColor="#e11d48" />
      <stop offset="100%" stopColor="#9f1239" />
    </radialGradient>
    <linearGradient id="hsBoneTissue" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stopColor="#f8fafc" />
      <stop offset="100%" stopColor="#94a3b8" />
    </linearGradient>
    <radialGradient id="hsMarrowTissue" cx="36%" cy="26%" r="76%">
      <stop offset="0%" stopColor="#fecaca" />
      <stop offset="50%" stopColor="#dc2626" />
      <stop offset="100%" stopColor="#7f1d1d" />
    </radialGradient>
    <radialGradient id="hsThyroidTissue" cx="36%" cy="26%" r="76%">
      <stop offset="0%" stopColor="#fde68a" />
      <stop offset="55%" stopColor="#f59e0b" />
      <stop offset="100%" stopColor="#b45309" />
    </radialGradient>
    <radialGradient id="hsPancreasTissue" cx="36%" cy="26%" r="76%">
      <stop offset="0%" stopColor="#99f6e4" />
      <stop offset="55%" stopColor="#14b8a6" />
      <stop offset="100%" stopColor="#0f766e" />
    </radialGradient>
    <radialGradient id="hsUterusTissue" cx="36%" cy="24%" r="78%">
      <stop offset="0%" stopColor="#f9a8d4" />
      <stop offset="50%" stopColor="#ec4899" />
      <stop offset="100%" stopColor="#9d174d" />
    </radialGradient>
    <radialGradient id="hsMacroTissue" cx="32%" cy="24%" r="80%">
      <stop offset="0%" stopColor="#a7f3d0" />
      <stop offset="55%" stopColor="#10b981" />
      <stop offset="100%" stopColor="#065f46" />
    </radialGradient>
    <radialGradient id="hsNodeTissue" cx="34%" cy="26%" r="78%">
      <stop offset="0%" stopColor="#6ee7b7" />
      <stop offset="60%" stopColor="#059669" />
      <stop offset="100%" stopColor="#064e3b" />
    </radialGradient>
    <linearGradient id="hsSkinEpidermis" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fde68a" />
      <stop offset="100%" stopColor="#d97706" />
    </linearGradient>
    <linearGradient id="hsSkinDermis" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fb7185" />
      <stop offset="100%" stopColor="#9f1239" />
    </linearGradient>
    <radialGradient id="hsSpecular" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/**
 * Proportional anterior human silhouette centered around x=195 (or x=280 when full width)
 * Clean medical-atlas vector geometry with graded skin volume and thoracic landmarks.
 */
const HumanBodySilhouette: React.FC<{ cx?: number; showRibs?: boolean; isDark?: boolean }> = ({
  cx = 195,
  showRibs = true,
  isDark = true,
}) => {
  const tx = cx - 195;
  const bodyPath = `M 195 22
           C 214 22, 224 37, 223 56
           C 222 71, 212 82, 209 88
           L 211 98
           C 235 104, 266 112, 276 130
           L 292 222
           C 295 234, 283 239, 276 226
           L 260 156
           L 253 216
           C 254 242, 258 264, 256 286
           L 250 398
           L 214 398
           L 204 294
           L 195 290
           L 186 294
           L 176 398
           L 140 398
           L 134 286
           C 132 264, 136 242, 137 216
           L 130 156
           L 114 226
           C 107 239, 95 234, 98 222
           L 114 130
           C 124 112, 155 104, 179 98
           L 181 88
           C 178 82, 168 71, 167 56
           C 166 37, 176 22, 195 22 Z`;
  const bodyStroke = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(100, 116, 139, 0.55)';
  const guideStroke = isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(100, 116, 139, 0.2)';

  return (
    <g transform={`translate(${tx}, 0)`}>
      {/* Head, Neck, Shoulders, Arms, Torso, Pelvis, Upper Legs */}
      <path d={bodyPath} fill={isDark ? 'url(#hsBodyDark)' : 'url(#hsBodyLight)'} stroke={bodyStroke} strokeWidth="1.5" />
      {/* Volume highlight from the upper-left surgical light */}
      <path d={bodyPath} fill="url(#hsBodySheen)" stroke="none" pointerEvents="none" />
      {/* Thoracic and abdominal cavities shaded with soft falloff, not hard ovals */}
      <ellipse cx="195" cy="170" rx="62" ry="72" fill="url(#hsCavity)" pointerEvents="none" />
      <ellipse cx="195" cy="262" rx="42" ry="46" fill="url(#hsCavity)" pointerEvents="none" opacity="0.8" />

      {/* Subtle anatomical median line & ribcage landmarks */}
      {showRibs && (
        <g stroke={guideStroke} strokeWidth="1.1" fill="none" strokeLinecap="round">
          <line x1="195" y1="96" x2="195" y2="275" strokeDasharray="3 4" />
          <path d="M 150 116 Q 195 108 240 116" />
          <path d="M 146 132 Q 195 124 244 132" />
          <path d="M 145 149 Q 195 141 245 149" />
          <path d="M 148 166 Q 195 158 242 166" />
          <path d="M 155 183 Q 195 176 235 183" />
          <path d="M 148 118 Q 140 108 152 100" />
          <path d="M 242 118 Q 250 108 238 100" />
        </g>
      )}
    </g>
  );
};

export const HumanSystemsSvg: React.FC<SvgProps> = ({
  type,
  phase,
  showAnnotations,
  selectedOrganId,
  onSelectOrgan,
  lang,
  circulationLoop = 'all',
  isDark = true,
}) => {
  useTranslationStoreSnapshot();
  // Realistic cardiac timing: sharp ejection then a longer passive fill.
  const beat = cardiacCycle(phase);
  const pulse = 1 + beat * 0.065;
  const wave = Math.sin(phase * Math.PI * 2);

  const canvasBg = isDark ? '#070d19' : '#f8fafc';
  const gridStroke = isDark ? 'rgba(51, 65, 85, 0.25)' : 'rgba(148, 163, 184, 0.18)';
  const panelBg = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.94)';
  const panelBorder = isDark ? 'rgba(51, 65, 85, 0.9)' : 'rgba(203, 213, 225, 0.95)';
  const titleText = isDark ? '#e2e8f0' : '#0f172a';
  const mutedText = isDark ? '#94a3b8' : '#475569';

  const isSel = (id: string) => selectedOrganId === id;
  const organStroke = (id: string, defaultColor = isDark ? '#cbd5e1' : '#475569') =>
    isSel(id) ? '#f59e0b' : defaultColor;
  const organStrokeW = (id: string) => (isSel(id) ? 3 : 1.4);

  const clickableProps = (id: string, label?: string) => ({
    onClick: () => onSelectOrgan?.(id),
    className: 'cursor-pointer transition-opacity hover:opacity-95 focus:outline-none',
    role: 'button',
    tabIndex: 0,
    'aria-label': label || id,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelectOrgan?.(id);
      }
    },
  });

  const renderGridBg = () => (
    <>
      <AnatomyDefs isDark={isDark} />
      <rect width="600" height="420" rx="14" fill={canvasBg} />
      <g stroke={gridStroke} strokeWidth="0.75" opacity="0.75">
        {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
          <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="420" />
        ))}
        {[60, 120, 180, 240, 300, 360].map((y) => (
          <line key={`hy-${y}`} x1="0" y1={y} x2="600" y2={y} />
        ))}
      </g>
      {/* Surgical illumination behind the body + corner falloff */}
      <ellipse cx="195" cy="205" rx="190" ry="215" fill="url(#hsSurgicalLight)" pointerEvents="none" />
      <rect width="600" height="420" rx="14" fill="url(#hsVignette)" pointerEvents="none" />
    </>
  );

  switch (type) {
    case 'circulation': {
      const showPulm = circulationLoop === 'all' || circulationLoop === 'pulmonary';
      const showSys = circulationLoop === 'all' || circulationLoop === 'systemic';
      const pulmOpacity = showPulm ? 1 : 0.22;
      const sysOpacity = showSys ? 1 : 0.22;

      // Sample points along realistic anatomical routes for moving blood corpuscles
      const pathPoint = polylinePoint;

      const pulmonaryVenousRoute: Array<[number, number]> = [
        [184, 166],
        [192, 134],
        [152, 128],
        [148, 146],
      ];
      const pulmonaryOxygenatedRoute: Array<[number, number]> = [
        [242, 146],
        [235, 134],
        [208, 154],
      ];
      const systemicArterialRoute: Array<[number, number]> = [
        [206, 162],
        [204, 124],
        [196, 124],
        [198, 224],
        [218, 286],
        [226, 368],
      ];
      const systemicHeadRoute: Array<[number, number]> = [
        [200, 126],
        [202, 84],
        [200, 48],
      ];
      const systemicVenousReturnRoute: Array<[number, number]> = [
        [164, 368],
        [174, 286],
        [182, 220],
        [182, 152],
      ];

      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}

          {/* Anatomical Anterior Body at cx = 195 */}
          <HumanBodySilhouette cx={195} showRibs isDark={isDark} />

          {/* Brain Capillary Bed (Head) */}
          <g opacity={sysOpacity}>
            <ellipse cx="195" cy="46" rx="18" ry="12" fill="rgba(220, 38, 38, 0.18)" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 2" />
            <path d="M 200 124 L 201 58" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeDasharray="7 5" strokeDashoffset={-phase * 48} />
            <path d="M 189 58 L 188 128" fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="7 5" strokeDashoffset={-phase * 48} />
          </g>

          {/* Lungs & Pulmonary Capillary Beds (clickable -> lungs-capillaries) */}
          <g {...clickableProps('lungs-capillaries', 'Akciğer Alveol Kılcalları')} opacity={pulmOpacity}>
            {/* Anatomical Right Lung (viewer's left) */}
            <path
              d="M 176 116 C 148 116, 137 144, 141 182 C 144 196, 166 196, 174 180 Z"
              fill="url(#hsLungTissue)"
              stroke={organStroke('lungs-capillaries', '#7dd3fc')}
              strokeWidth={organStrokeW('lungs-capillaries')}
            />
            {/* Right lung oblique fissure */}
            <path d="M 143 150 Q 158 162 173 176" fill="none" stroke="#075985" strokeWidth="0.9" opacity="0.55" />
            {/* Anatomical Left Lung (viewer's right) with cardiac notch */}
            <path
              d="M 216 116 C 244 116, 253 144, 247 180 C 244 194, 224 196, 216 180 C 212 166, 216 132, 216 116 Z"
              fill="url(#hsLungTissue)"
              stroke={organStroke('lungs-capillaries', '#fda4af')}
              strokeWidth={organStrokeW('lungs-capillaries')}
            />
            {/* Left lung oblique fissure */}
            <path d="M 249 148 Q 234 162 219 174" fill="none" stroke="#075985" strokeWidth="0.9" opacity="0.55" />
            {/* Alveolar capillary mesh */}
            <path d="M 148 140 Q 158 150 148 164 M 156 138 Q 166 154 156 172" fill="none" stroke="#38bdf8" strokeWidth="1.4" opacity="0.8" />
            <path d="M 242 140 Q 232 150 242 164 M 234 138 Q 224 154 234 172" fill="none" stroke="#f43f5e" strokeWidth="1.4" opacity="0.8" />

            {/* Pulmonary Artery Trunk (Right Ventricle -> Both Lungs, venous blue) */}
            <path
              d="M 186 156 L 188 134 C 188 128, 165 128, 152 138"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="8 5"
              strokeDashoffset={-phase * 52}
            />
            <path
              d="M 188 134 C 198 129, 224 129, 238 140"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="8 5"
              strokeDashoffset={-phase * 52}
            />
            {/* Pulmonary Veins (Lungs -> Left Atrium, oxygenated red) */}
            <path
              d="M 240 152 L 210 154"
              fill="none"
              stroke="#ef4444"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="8 5"
              strokeDashoffset={-phase * 52}
            />
            <path
              d="M 156 158 Q 178 156 204 154"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="7 5"
              strokeDashoffset={-phase * 52}
            />
          </g>

          {/* Systemic Arterial & Venous Vessels */}
          <g opacity={sysOpacity}>
            {/* Superior & Inferior Vena Cava (Blue Venous Return) */}
            <path
              d="M 181 96 L 181 146"
              fill="none"
              stroke="#2563eb"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="8 5"
              strokeDashoffset={-phase * 52}
            />
            <path
              d="M 164 380 L 174 282 L 182 222 L 182 174"
              fill="none"
              stroke="#2563eb"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="8 5"
              strokeDashoffset={-phase * 52}
            />
            {/* Brachial veins */}
            <path d="M 110 218 L 136 132 L 181 128" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="6 4" strokeDashoffset={-phase * 40} />
            <path d="M 280 218 L 254 132 L 181 128" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeDasharray="6 4" strokeDashoffset={-phase * 40} />

            {/* Aortic Arch + Descending Thoracic/Abdominal Aorta + Iliac/Femoral Arteries (Oxygenated Red) */}
            <path
              d="M 203 152 C 204 120, 194 114, 197 148 L 198 258 L 222 292 L 228 380"
              fill="none"
              stroke="#dc2626"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="9 5"
              strokeDashoffset={-phase * 56}
            />
            {/* Left iliac arterial branch */}
            <path
              d="M 198 258 L 176 292 L 170 380"
              fill="none"
              stroke="#dc2626"
              strokeWidth="3.5"
              strokeDasharray="8 5"
              strokeDashoffset={-phase * 52}
            />
            {/* Subclavian & Brachial Arteries */}
            <path d="M 198 124 L 134 126 L 116 218" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="6 4" strokeDashoffset={-phase * 42} />
            <path d="M 202 124 L 256 126 L 274 218" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeDasharray="6 4" strokeDashoffset={-phase * 42} />
            {/* Visceral & Renal Arteries */}
            <path d="M 198 214 L 172 214 M 198 214 L 224 214" fill="none" stroke="#ef4444" strokeWidth="2.4" />
          </g>

          {/* Systemic Capillary Beds (clickable -> systemic-capillaries) */}
          <g {...clickableProps('systemic-capillaries', 'Sistemik Kılcal Damar Ağı')} opacity={sysOpacity}>
            {/* Visceral/Renal/Hepatic + Lower Limb Capillary Network */}
            <rect
              x="148"
              y="222"
              width="94"
              height="48"
              rx="10"
              fill={isDark ? 'rgba(99, 102, 241, 0.16)' : 'rgba(99, 102, 241, 0.12)'}
              stroke={organStroke('systemic-capillaries', '#818cf8')}
              strokeWidth={organStrokeW('systemic-capillaries')}
            />
            {[232, 242, 252, 260].map((y, idx) => (
              <path
                key={y}
                d={`M 162 ${y} Q 195 ${y + (idx % 2 === 0 ? 5 : -5)} 228 ${y}`}
                fill="none"
                stroke={idx % 2 === 0 ? '#f87171' : '#60a5fa'}
                strokeWidth="1.6"
              />
            ))}
            {/* Lower limb capillary transfer loop */}
            <path d="M 164 380 Q 195 394 228 380" fill="none" stroke="url(#capGrad)" strokeWidth="3.5" />
          </g>

          <defs>
            <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>

          {/* Anatomical 4-Chambered Heart Split into Clickable Right Heart & Left Heart */}
          <g transform={`translate(195, 162) scale(${pulse}) translate(-195, -162)`}>
            {/* Pericardial halo, brightest at peak systole */}
            <ellipse cx="195" cy="165" rx={32 + beat * 3} ry={28 + beat * 3} fill="url(#hsGlowRed)" opacity={0.16 + beat * 0.24} pointerEvents="none" />

            {/* Right Heart (Venous Blue - Atrium & Ventricle) */}
            <g {...clickableProps('heart-right', L(lang, 'Sağ Kalp (Sağ Kulakçık & Karıncık)', 'Right Heart (Right Atrium & Ventricle)'))} opacity={pulmOpacity || sysOpacity}>
              <path
                d="M 195 144 C 180 142, 173 154, 176 168 C 179 178, 188 184, 196 187 L 195 144 Z"
                fill="url(#hsHeartRight)"
                stroke={organStroke('heart-right', '#93c5fd')}
                strokeWidth={organStrokeW('heart-right')}
              />
              {/* Tricuspid valve plane */}
              <line x1="177" y1="160" x2="195" y2="161" stroke="#dbeafe" strokeWidth="1.2" opacity="0.85" />
              {/* Specular sheen keeps the chamber reading as a volume */}
              <ellipse cx="184" cy="158" rx="7" ry="4.5" fill="url(#hsSpecular)" transform="rotate(-18 184 158)" pointerEvents="none" />
            </g>

            {/* Left Heart (Oxygenated Red - Atrium & Thick Ventricle) */}
            <g {...clickableProps('heart-left', L(lang, 'Sol Kalp (Sol Kulakçık & Karıncık)', 'Left Heart (Left Atrium & Ventricle)'))} opacity={pulmOpacity || sysOpacity}>
              <path
                d="M 195 144 C 210 142, 217 154, 214 168 C 211 179, 204 185, 196 187 L 195 144 Z"
                fill="url(#hsHeartLeft)"
                stroke={organStroke('heart-left', '#fca5a5')}
                strokeWidth={organStrokeW('heart-left')}
              />
              {/* Mitral valve plane */}
              <line x1="195" y1="161" x2="213" y2="160" stroke="#fee2e2" strokeWidth="1.2" opacity="0.85" />
              <ellipse cx="207" cy="157" rx="6" ry="4" fill="url(#hsSpecular)" transform="rotate(16 207 157)" pointerEvents="none" />
            </g>
          </g>

          {/* Animated Erythrocytes Moving Along True Anatomical Routes */}
          {showPulm &&
            [0, 0.5].map((off) => {
              const pVen = pathPoint(pulmonaryVenousRoute, phase + off);
              const pOxy = pathPoint(pulmonaryOxygenatedRoute, phase + off);
              return (
                <React.Fragment key={`pulm-rbc-${off}`}>
                  <circle cx={pVen.x} cy={pVen.y} r="9" fill="url(#hsGlowBlue)" opacity="0.5" pointerEvents="none" />
                  <circle cx={pVen.x} cy={pVen.y} r="4.2" fill="url(#hsRbcBlue)" stroke="#dbeafe" strokeWidth="0.9" />
                  <circle cx={pOxy.x} cy={pOxy.y} r="9" fill="url(#hsGlowRed)" opacity="0.5" pointerEvents="none" />
                  <circle cx={pOxy.x} cy={pOxy.y} r="4.2" fill="url(#hsRbcRed)" stroke="#fee2e2" strokeWidth="0.9" />
                </React.Fragment>
              );
            })}

          {showSys &&
            [0, 0.33, 0.66].map((off) => {
              const pArt = pathPoint(systemicArterialRoute, phase + off);
              const pRet = pathPoint(systemicVenousReturnRoute, phase + off);
              const pHd = pathPoint(systemicHeadRoute, phase + off);
              return (
                <React.Fragment key={`sys-rbc-${off}`}>
                  <circle cx={pArt.x} cy={pArt.y} r="9.5" fill="url(#hsGlowRed)" opacity="0.45" pointerEvents="none" />
                  <circle cx={pArt.x} cy={pArt.y} r="4.4" fill="url(#hsRbcRed)" stroke="#fee2e2" strokeWidth="0.9" />
                  <circle cx={pRet.x} cy={pRet.y} r="9.5" fill="url(#hsGlowBlue)" opacity="0.45" pointerEvents="none" />
                  <circle cx={pRet.x} cy={pRet.y} r="4.4" fill="url(#hsRbcBlue)" stroke="#dbeafe" strokeWidth="0.9" />
                  <circle cx={pHd.x} cy={pHd.y} r="3.4" fill="url(#hsRbcRed)" stroke="#fee2e2" strokeWidth="0.8" />
                </React.Fragment>
              );
            })}

          {/* Right Side Clinical Physiology Panel */}
          <g transform="translate(330, 26)">
            <rect width="248" height="368" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="26" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Çift Dolaşım Anatomi Atlası', 'Double Circulation Atlas')}
            </text>
            <text x="16" y="42" fill={mutedText} className="text-[10px]">
              {L(lang, 'Organlara tıklayarak inceleyin', 'Click any organ to inspect')}
            </text>

            {/* Pulmonary Circuit Card */}
            <g opacity={pulmOpacity} transform="translate(14, 58)">
              <rect
                width="220"
                height="96"
                rx="10"
                fill={isDark ? 'rgba(14, 165, 233, 0.08)' : 'rgba(224, 242, 254, 0.6)'}
                stroke={circulationLoop === 'pulmonary' ? '#38bdf8' : panelBorder}
                strokeWidth="1.2"
              />
              <text x="12" y="20" fill="#0284c7" className="text-[11px] font-bold">
                {L(lang, '1. Küçük Kan Dolaşımı', '1. Pulmonary Circuit')}
              </text>
              <text x="12" y="38" fill={titleText} className="text-[10px] font-medium">
                {L(lang, 'Sağ Karıncık → Akciğer Atardamarı', 'Right Ventricle → Pulmonary Artery')}
              </text>
              <text x="12" y="54" fill={titleText} className="text-[10px] font-medium">
                {L(lang, '→ Alveol Kılcalları (CO₂↓ / O₂↑)', '→ Alveoli (CO₂ off / O₂ bound)')}
              </text>
              <text x="12" y="70" fill={titleText} className="text-[10px] font-medium">
                {L(lang, '→ Akciğer Toplardamarı → Sol Kulakçık', '→ Pulmonary Veins → Left Atrium')}
              </text>
              <text x="12" y="86" fill={mutedText} className="text-[9.5px] font-mono">
                25/8 mmHg · SpO₂ ~98%
              </text>
            </g>

            {/* Systemic Circuit Card */}
            <g opacity={sysOpacity} transform="translate(14, 168)">
              <rect
                width="220"
                height="104"
                rx="10"
                fill={isDark ? 'rgba(239, 68, 68, 0.08)' : 'rgba(254, 226, 226, 0.5)'}
                stroke={circulationLoop === 'systemic' ? '#ef4444' : panelBorder}
                strokeWidth="1.2"
              />
              <text x="12" y="20" fill="#dc2626" className="text-[11px] font-bold">
                {L(lang, '2. Büyük Kan Dolaşımı', '2. Systemic Circuit')}
              </text>
              <text x="12" y="38" fill={titleText} className="text-[10px] font-medium">
                {L(lang, 'Sol Karıncık → Aort Kavsi & İnen Aort', 'Left Ventricle → Aortic Arch & Trunk')}
              </text>
              <text x="12" y="54" fill={titleText} className="text-[10px] font-medium">
                {L(lang, '→ Organ & Doku Kılcalları (O₂→Hücre)', '→ Systemic Capillaries (O₂→Cells)')}
              </text>
              <text x="12" y="70" fill={titleText} className="text-[10px] font-medium">
                {L(lang, '→ Üst/Alt Ana Toplardamar → Sağ Kulakçık', '→ Vena Cava → Right Atrium')}
              </text>
              <text x="12" y="88" fill={mutedText} className="text-[9.5px] font-mono">
                120/80 mmHg · ~5.2 L/dk
              </text>
            </g>

            {/* Legend */}
            <g transform="translate(14, 288)">
              <circle cx="10" cy="14" r="5" fill="#ef4444" />
              <text x="22" y="17" fill={titleText} className="text-[10px]">
                {L(lang, 'Oksijenli Arteriyel Kan (O₂ Zengin)', 'Oxygenated Arterial Blood')}
              </text>
              <circle cx="10" cy="36" r="5" fill="#3b82f6" />
              <text x="22" y="39" fill={titleText} className="text-[10px]">
                {L(lang, 'Oksijensiz Venöz Kan (CO₂ Zengin)', 'Deoxygenated Venous Blood')}
              </text>
              <circle cx="10" cy="58" r="5" fill="#a855f7" />
              <text x="22" y="61" fill={titleText} className="text-[10px]">
                {L(lang, 'Kılcal Damar Gaz / Besin Değişimi', 'Capillary Gas & Nutrient Exchange')}
              </text>
            </g>
          </g>

          {/* Optional Callout Labels on Anatomy */}
          {showAnnotations && (
            <g className="text-[10px] font-semibold">
              <text x="112" y="138" textAnchor="end" fill="#38bdf8">
                {L(lang, 'Sağ Akciğer', 'R. Lung')}
              </text>
              <text x="278" y="138" textAnchor="start" fill="#fb7185">
                {L(lang, 'Sol Akciğer', 'L. Lung')}
              </text>
              <text x="122" y="176" textAnchor="end" fill="#60a5fa">
                {L(lang, 'Sağ Kalp', 'R. Heart')}
              </text>
              <text x="268" y="176" textAnchor="start" fill="#f87171">
                {L(lang, 'Sol Kalp / Aort', 'L. Heart / Aorta')}
              </text>
              <text x="255" y="250" textAnchor="start" fill="#a5b4fc">
                {L(lang, 'Sistemik Kılcallar', 'Systemic Beds')}
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'respiration': {
      // Active inspiration is faster than passive expiration, like real breathing.
      const breath = respiratoryCycle(phase);
      const expand = 0.93 + breath * 0.105;
      const diaphragmY = 198 - breath * 13;
      const airY = 58 + breath * 66;
      const airFade = 0.35 + breath * 0.65;

      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs isDark={isDark} />

          {/* Nasal/Pharyngeal airway + Trachea & Bronchial Tree */}
          <g {...clickableProps('trachea', 'Trake ve Bronşlar')}>
            <path
              d="M 195 54 L 195 130 M 195 128 L 166 150 M 195 128 L 224 150"
              fill="none"
              stroke={organStroke('trachea', '#06b6d4')}
              strokeWidth="10"
              strokeLinecap="round"
            />
            {[74, 84, 94, 104, 114].map((y) => (
              <line key={y} x1="189" y1={y} x2="201" y2={y} stroke="#cffafe" strokeWidth="1.6" />
            ))}
          </g>

          {/* Expanding Lungs: right 3 lobes, left 2 lobes, graded pleural shading */}
          <g
            {...clickableProps('lungs-capillaries', L(lang, 'Akciğerler', 'Lungs'))}
            transform={`translate(195, 158) scale(${expand}) translate(-195, -158)`}
          >
            <path
              d="M 184 114 C 148 114, 133 152, 143 190 C 153 203, 180 199, 186 184 Z"
              fill="url(#hsLungTissue)"
              stroke={organStroke('lungs-capillaries', '#7dd3fc')}
              strokeWidth={organStrokeW('lungs-capillaries')}
            />
            <path
              d="M 206 114 C 242 114, 257 152, 247 190 C 237 203, 210 199, 204 184 Z"
              fill="url(#hsLungTissue)"
              stroke={organStroke('lungs-capillaries', '#fda4af')}
              strokeWidth={organStrokeW('lungs-capillaries')}
            />
            {/* Lobar fissures */}
            <g stroke="#075985" strokeWidth="0.85" opacity="0.5" fill="none">
              <path d="M 143 146 Q 165 160 185 158" />
              <path d="M 146 172 Q 166 182 182 178" />
              <path d="M 247 146 Q 225 160 205 158" />
            </g>
            {/* Bronchial branches inside the lobes */}
            <g stroke="#0ea5e9" strokeWidth="1.5" fill="none" opacity="0.8" strokeLinecap="round">
              <path d="M 186 128 L 168 142 M 168 142 L 156 152 M 168 142 L 162 166" />
              <path d="M 204 128 L 222 142 M 222 142 L 234 152 M 222 142 L 228 166" />
            </g>
          </g>

          {/* Diaphragm Dome: muscular sheet, darker at the tendinous centre */}
          <g {...clickableProps('diaphragm', 'Diyafram Kası')}>
            <path
              d={`M 138 ${diaphragmY + 8} Q 195 ${diaphragmY - 16} 252 ${diaphragmY + 8}`}
              fill="none"
              stroke="#9f1239"
              strokeWidth="11"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d={`M 140 ${diaphragmY + 6} Q 195 ${diaphragmY - 14} 250 ${diaphragmY + 6}`}
              fill="none"
              stroke={organStroke('diaphragm', '#fb7185')}
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>

          {/* Air stream particles (fade as the lungs fill) */}
          <circle cx="195" cy={airY} r="8" fill="url(#hsGlowBlue)" opacity={airFade * 0.6} pointerEvents="none" />
          <circle cx="195" cy={airY} r="3.6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" opacity={airFade} />
          <circle cx="195" cy={Math.max(60, airY - 16)} r="2.6" fill="#bae6fd" opacity={airFade * 0.75} />

          {/* Alveolar Micro-Exchange Inset Panel */}
          <g {...clickableProps('alveoli', 'Alveoller')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('alveoli') ? '#f59e0b' : panelBorder} strokeWidth={isSel('alveoli') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Alveol Gaz Değişim Laboratuvarı', 'Alveolar Gas Exchange')}
            </text>
            <circle cx="124" cy="148" r="66" fill="url(#hsLungTissue)" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="124" cy="148" r="52" fill="none" stroke="#7dd3fc" strokeWidth="1" opacity="0.5" strokeDasharray="4 4" />
            <text x="124" y="112" textAnchor="middle" fill="#38bdf8" className="text-[11px] font-semibold">
              {L(lang, 'Alveol Boşluğu', 'Alveolar Lumen')}
            </text>
            {/* Capillary wrapping alveolus */}
            <path d="M 40 228 Q 124 252 208 228" fill="none" stroke="url(#capGrad)" strokeWidth="14" strokeLinecap="round" />
            {/* O2 diffusing downward & CO2 diffusing upward */}
            <circle cx="104" cy={148 + ((phase * 76) % 76)} r="9" fill="url(#hsGlowBlue)" opacity="0.6" pointerEvents="none" />
            <circle cx="104" cy={148 + ((phase * 76) % 76)} r="4.5" fill="url(#hsRbcBlue)" stroke="#dbeafe" strokeWidth="0.8" />
            <circle cx="144" cy={224 - ((phase * 76) % 76)} r="9" fill="url(#hsGlowRed)" opacity="0.55" pointerEvents="none" />
            <circle cx="144" cy={224 - ((phase * 76) % 76)} r="4.5" fill="url(#hsRbcRed)" stroke="#fee2e2" strokeWidth="0.8" />
            <text x="90" y="182" fill="#38bdf8" className="text-[10px] font-mono">O₂ ↓</text>
            <text x="154" y="182" fill="#fb7185" className="text-[10px] font-mono">CO₂ ↑</text>

            <g transform="translate(16, 272)">
              <text x="0" y="14" fill={titleText} className="text-[10.5px] font-semibold">
                {L(lang, 'Solunum Zarı: ~0.5 µm difüzyon bariyeri', 'Blood-Air Barrier: ~0.5 µm')}
              </text>
              <text x="0" y="34" fill={mutedText} className="text-[10px]">
                {L(lang, 'Tip II Pnömosit: Sürfaktan salgılayarak çökmeyi önler', 'Type II Pneumocyte secretes surfactant')}
              </text>
              <text x="0" y="54" fill={mutedText} className="text-[10px] font-mono">
                ~75 m² · 12–16 / dk
              </text>
            </g>
          </g>

          {showAnnotations && (
            <g className="text-[10px] font-semibold">
              <text x="120" y="96" textAnchor="end" fill="#06b6d4">{L(lang, 'Trake', 'Trachea')}</text>
              <text x="120" y="206" textAnchor="end" fill="#f43f5e">{L(lang, 'Diyafram', 'Diaphragm')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'digestion': {
      // Bolus physics: fast swallow, slow gastric churn, then peristaltic advance.
      const bolusT = ((phase % 1) + 1) % 1;
      const swallow = clamp01(bolusT / 0.22);
      const gastric = clamp01((bolusT - 0.22) / 0.28);
      const intestinal = clamp01((bolusT - 0.5) / 0.5);
      const bx =
        bolusT < 0.22
          ? 195 + Math.sin(bolusT * 42) * 1.6
          : bolusT < 0.5
            ? 198 + Math.sin(gastric * Math.PI * 3.2) * 12
            : 196 + Math.sin(intestinal * Math.PI * 3.4) * 21;
      const by = 66 + easeInOut(swallow) * 112 + easeInOut(gastric) * 54 + easeInOut(intestinal) * 46;

      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Oral cavity & Esophagus */}
          <g strokeLinecap="round" fill="none">
            <path d="M 195 62 L 195 178" stroke="#78350f" strokeWidth="9" opacity="0.6" />
            <path d="M 195 62 L 195 178" stroke="#d97706" strokeWidth="5.5" />
            {/* Peristaltic rings down the oesophagus */}
            {[86, 104, 122, 140, 158].map((y) => (
              <line key={y} x1="190" y1={y} x2="200" y2={y} stroke="#fbbf24" strokeWidth="1.4" opacity="0.5" />
            ))}
          </g>

          {/* Liver (two lobes + gallbladder) & Pancreas */}
          <g {...clickableProps('liver-pancreas', 'Karaciğer ve Pankreas')}>
            <path
              d="M 148 182 C 168 176, 196 180, 205 186 C 198 200, 188 210, 176 213 C 160 214, 149 200, 148 182 Z"
              fill="url(#hsLiverTissue)"
              stroke={organStroke('liver-pancreas', '#fca5a5')}
              strokeWidth={organStrokeW('liver-pancreas')}
            />
            {/* Falciform ligament + right lobe shading */}
            <path d="M 176 184 L 173 211" fill="none" stroke="#7f1d1d" strokeWidth="1" opacity="0.7" />
            <ellipse cx="158" cy="192" rx="7" ry="4" fill="url(#hsSpecular)" pointerEvents="none" />
            {/* Gallbladder */}
            <path d="M 187 208 C 193 208, 194 218, 189 220 C 185 221, 184 212, 187 208 Z" fill="#65a30d" stroke="#bef264" strokeWidth="0.9" />
            {/* Pancreas */}
            <path
              d="M 186 222 C 206 218, 224 216, 232 220 C 226 227, 206 228, 186 227 Z"
              fill="url(#hsStomachTissue)"
              stroke={organStroke('liver-pancreas', '#fef08a')}
              strokeWidth="1.1"
            />
          </g>

          {/* Stomach with greater/lesser curvature and rugae */}
          <g {...clickableProps('stomach', 'Mide')}>
            <path
              d="M 197 176 C 214 174, 226 186, 228 200 C 230 214, 216 224, 202 222 C 188 220, 182 206, 188 194 C 191 186, 193 180, 197 176 Z"
              fill="url(#hsStomachTissue)"
              stroke={organStroke('stomach', '#fcd34d')}
              strokeWidth={organStrokeW('stomach')}
            />
            <g stroke="#7c2d12" strokeWidth="1" opacity="0.45" fill="none">
              <path d="M 194 188 Q 208 194 214 206" />
              <path d="M 191 198 Q 204 204 209 214" />
              <path d="M 196 210 Q 206 212 210 218" />
            </g>
            <ellipse cx="203" cy="186" rx="7" ry="3.6" fill="url(#hsSpecular)" pointerEvents="none" />
          </g>

          {/* Small intestine coils inside the large-intestine frame */}
          <g {...clickableProps('small-intestine', 'İnce Bağırsak (Villuslar)')}>
            <path
              d="M 156 284 L 154 236 L 234 236 L 234 284 L 195 294"
              fill="none"
              stroke="#7c2d12"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.65"
            />
            <path
              d="M 195 228 C 176 230, 178 240, 194 241 C 212 242, 214 250, 197 252 C 178 254, 177 262, 194 263 C 210 264, 212 272, 196 274 C 184 275, 178 280, 190 283"
              fill="none"
              stroke={organStroke('small-intestine', '#facc15')}
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 195 228 C 176 230, 178 240, 194 241 C 212 242, 214 250, 197 252 C 178 254, 177 262, 194 263 C 210 264, 212 272, 196 274 C 184 275, 178 280, 190 283"
              fill="none"
              stroke="#fef9c3"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="5 7"
              strokeDashoffset={-phase * 40}
              opacity="0.85"
            />
          </g>

          {/* Bolus / chyme with soft glow so it reads as a moving mass */}
          <circle cx={bx} cy={by} r="13" fill="url(#hsGlowTeal)" opacity="0.5" pointerEvents="none" />
          <circle cx={bx} cy={by} r="5.5" fill="#4ade80" stroke="#ecfdf5" strokeWidth="1.4" />

          {/* Villus Micro-Absorption Panel */}
          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Enzimatik Sindirim & Villus Emilimi', 'Enzymatic Digestion & Villus')}
            </text>
            {/* Villus Finger Projection */}
            <path d="M 52 246 L 82 106 Q 124 72 166 106 L 196 246" fill="rgba(234, 179, 8, 0.14)" stroke="#eab308" strokeWidth="3" />
            {/* Capillary loop + Lacteal inside villus */}
            <path d="M 102 244 L 106 124 Q 124 106 142 124 L 146 244" fill="none" stroke="url(#capGrad)" strokeWidth="6" />
            <line x1="124" y1="122" x2="124" y2="244" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
            <circle cx="96" cy={118 + ((phase * 95) % 95)} r="4.5" fill="#38bdf8" />
            <circle cx="152" cy={118 + ((phase * 95) % 95)} r="4.5" fill="#4ade80" />
            <text x="16" y="284" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Glikoz & Amino Asit → Kan Kılcalı', 'Glucose & Amino Acids → Capillaries')}
            </text>
            <text x="16" y="304" fill="#10b981" className="text-[10.5px] font-semibold">
              {L(lang, 'Yağ Asitleri (Şilomikron) → Lenf Lakteali', 'Lipids (Chylomicrons) → Lacteal')}
            </text>
            <text x="16" y="328" fill={mutedText} className="text-[10px] font-mono">
              pH 1.5–2.0 (Mide) → ~250 m² (Bağırsak)
            </text>
          </g>

          {showAnnotations && (
            <g className="text-[10px] font-semibold">
              <text x="128" y="198" textAnchor="end" fill="#fca5a5">{L(lang, 'Karaciğer', 'Liver')}</text>
              <text x="260" y="198" textAnchor="start" fill="#fcd34d">{L(lang, 'Mide', 'Stomach')}</text>
              <text x="260" y="256" textAnchor="start" fill="#facc15">{L(lang, 'İnce Bağırsak', 'Small Intestine')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'nervous-impulse': {
      const spikeX = 48 + phase * 162;
      const descY = 60 + phase * 195;

      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Brain: cerebral hemispheres, gyri, cerebellum and brainstem */}
          <g {...clickableProps('brain', 'Beyin')}>
            <ellipse
              cx="195"
              cy="45"
              rx="23"
              ry="18"
              fill="url(#hsBrainTissue)"
              stroke={organStroke('brain', '#ddd6fe')}
              strokeWidth={organStrokeW('brain')}
            />
            {/* Gyri / sulci */}
            <g fill="none" stroke="#f5f3ff" strokeWidth="1.3" opacity="0.85" strokeLinecap="round">
              <path d="M 176 42 Q 186 34 195 40" />
              <path d="M 195 40 Q 204 33 214 41" />
              <path d="M 175 51 Q 187 45 197 51" />
              <path d="M 197 51 Q 207 45 215 52" />
              <path d="M 195 32 L 195 58" />
            </g>
            {/* Cerebellum + brainstem */}
            <ellipse cx="204" cy="60" rx="8" ry="5" fill="url(#hsBrainTissue)" opacity="0.95" stroke="#c4b5fd" strokeWidth="0.8" />
            <path d="M 194 60 L 194 74" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="186" cy="38" rx="6" ry="4" fill="url(#hsSpecular)" pointerEvents="none" />
          </g>

          {/* Spinal Cord & Peripheral Nerves */}
          <g {...clickableProps('spinal-cord', 'Omurilik')}>
            <line x1="195" y1="63" x2="195" y2="248" stroke="#5b21b6" strokeWidth="10" strokeLinecap="round" opacity="0.45" />
            <line
              x1="195"
              y1="63"
              x2="195"
              y2="248"
              stroke={organStroke('spinal-cord', '#a78bfa')}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <line x1="195" y1="66" x2="195" y2="244" stroke="#ede9fe" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" strokeDasharray="8 8" />
            {/* Brachial, intercostal, sciatic peripheral nerves */}
            <path d="M 195 114 L 136 130 L 114 218 M 195 114 L 254 130 L 276 218" fill="none" stroke="#c4b5fd" strokeWidth="2" />
            <path d="M 195 246 L 170 296 L 160 382 M 195 246 L 220 296 L 230 382" fill="none" stroke="#c4b5fd" strokeWidth="2.2" />
            {/* Myelinated segments on the main tracts */}
            {[96, 118, 140, 162, 184, 206, 228].map((y) => (
              <rect key={y} x="191.5" y={y} width="7" height="9" rx="3" fill="#7c3aed" opacity="0.55" />
            ))}
          </g>

          {/* Descending nerve impulse with depolarised halo */}
          <circle cx="195" cy={descY} r="16" fill="url(#hsGlowGold)" opacity="0.55" pointerEvents="none" />
          <circle cx="195" cy={descY} r="5.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="195" cy={descY - 4} r="1.8" fill="#fffbeb" />

          {/* Myelinated Neuron & Saltatory Conduction Zoom */}
          <g {...clickableProps('neuron-synapse', 'Miyelinli Nöron ve Sinaps')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('neuron-synapse') ? '#f59e0b' : panelBorder} strokeWidth={isSel('neuron-synapse') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Sıçramalı Aksiyon Potansiyeli', 'Saltatory Action Potential')}
            </text>
            {/* Soma with nucleus and dendrites */}
            <g fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round">
              <path d="M 34 134 L 22 124 M 34 162 L 22 172 M 46 126 L 46 112 M 58 132 L 70 122" />
            </g>
            <circle cx="46" cy="148" r="22" fill="url(#hsBrainTissue)" stroke="#ddd6fe" strokeWidth="1.8" />
            <circle cx="46" cy="148" r="9" fill="#4c1d95" opacity="0.75" />
            <ellipse cx="38" cy="140" rx="6" ry="4" fill="url(#hsSpecular)" pointerEvents="none" />
            {/* Axon */}
            <line x1="68" y1="148" x2="210" y2="148" stroke="#6d28d9" strokeWidth="7" strokeLinecap="round" opacity="0.5" />
            <line x1="68" y1="148" x2="210" y2="148" stroke="#c4b5fd" strokeWidth="3" strokeLinecap="round" />
            {/* Myelin Sheaths */}
            {[82, 122, 162].map((mx) => (
              <g key={mx}>
                <rect x={mx} y="136" width="30" height="24" rx="9" fill="#4f46e5" stroke="#c7d2fe" strokeWidth="1.2" />
                <rect x={mx + 4} y="139" width="22" height="6" rx="3" fill="#e0e7ff" opacity="0.45" />
              </g>
            ))}
            {/* Synapse Terminal with vesicles */}
            <circle cx="218" cy="148" r="14" fill="#a21caf" stroke="#f0abfc" strokeWidth="1.2" />
            <circle cx="214" cy="144" r="2.4" fill="#fae8ff" opacity="0.85" />
            <circle cx="222" cy="150" r="2" fill="#fae8ff" opacity="0.7" />
            <circle cx={spikeX} cy="148" r="18" fill="url(#hsGlowGold)" opacity="0.7" pointerEvents="none" />
            <circle cx={spikeX} cy="148" r="9" fill="#facc15" opacity="0.92" />
            <circle cx={spikeX} cy="144.5" r="3" fill="#fffbeb" />
            <text x="16" y="218" fill="#facc15" className="text-[11px] font-mono">
              -70 mV → +30 mV (Na⁺/K⁺)
            </text>
            <text x="16" y="242" fill={titleText} className="text-[10.5px]">
              {L(lang, 'Ranvier boğumlarından sıçramalı iletim', 'Jumps across nodes of Ranvier')}
            </text>
            <text x="16" y="264" fill={mutedText} className="text-[10px] font-mono">
              {L(lang, 'Azami iletim hızı: ~120 m/s', 'Peak velocity: ~120 m/s')}
            </text>
          </g>

          {showAnnotations && (
            <g className="text-[10px] font-semibold">
              <text x="162" y="48" textAnchor="end" fill="#ddd6fe">{L(lang, 'Beyin', 'Brain')}</text>
              <text x="162" y="168" textAnchor="end" fill="#c4b5fd">{L(lang, 'Omurilik', 'Spinal Cord')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'muscle-contraction': {
      // Twitch profile: quick contraction (Ca²⁺ release), slower relaxation.
      const pull = respiratoryCycle(phase) * 17;
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Anterior Skeletal Muscle Groups */}
          <g {...clickableProps('skeletal-muscle', 'İskelet Kasları')}>
            {/* Pectorals */}
            <path d="M 152 124 Q 175 118 193 130 L 193 156 Q 170 158 152 146 Z" fill="url(#hsMuscleTissue)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth={organStrokeW('skeletal-muscle')} />
            <path d="M 238 124 Q 215 118 197 130 L 197 156 Q 220 158 238 146 Z" fill="url(#hsMuscleTissue)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth={organStrokeW('skeletal-muscle')} />
            {/* Biceps */}
            <ellipse cx="132" cy="166" rx="10" ry="26" transform="rotate(14 132 166)" fill="url(#hsMuscleTissue)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth="1.4" />
            <ellipse cx="258" cy="166" rx="10" ry="26" transform="rotate(-14 258 166)" fill="url(#hsMuscleTissue)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth="1.4" />
            {/* Rectus Abdominis */}
            <rect x="176" y="164" width="38" height="82" rx="10" fill="url(#hsMuscleTissue)" stroke="#fda4af" strokeWidth="1.2" />
            {/* Quadriceps */}
            <ellipse cx="164" cy="322" rx="13" ry="38" fill="url(#hsMuscleTissue)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth="1.4" />
            <ellipse cx="226" cy="322" rx="13" ry="38" fill="url(#hsMuscleTissue)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth="1.4" />
          </g>

          {/* Sarcomere Sliding Filament Inset */}
          <g {...clickableProps('sarcomere', 'Sarkomer (Aktin & Miyozin)')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('sarcomere') ? '#f59e0b' : panelBorder} strokeWidth={isSel('sarcomere') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Sarkomer: Kayan İplikçikler', 'Sarcomere: Sliding Filaments')}
            </text>
            {/* Sarcomere band shading (A band dark, I band light) */}
            <rect x="40" y="86" width="168" height="128" rx="8" fill="#f8fafc" opacity={isDark ? 0.06 : 0.55} />
            <rect x="84" y="86" width="80" height="128" fill="#94a3b8" opacity={isDark ? 0.16 : 0.22} />
            {/* Z-discs move closer as the sarcomere shortens */}
            <line x1={40 + pull} y1="86" x2={40 + pull} y2="214" stroke="#0ea5e9" strokeWidth="7" strokeLinecap="round" />
            <line x1={208 - pull} y1="86" x2={208 - pull} y2="214" stroke="#0ea5e9" strokeWidth="7" strokeLinecap="round" />
            <line x1={40 + pull} y1="86" x2={40 + pull} y2="214" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
            <line x1={208 - pull} y1="86" x2={208 - pull} y2="214" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
            {/* Actin filaments glide over myosin */}
            {[102, 134, 166, 198].map((y) => (
              <React.Fragment key={y}>
                <line x1={44 + pull} y1={y} x2={106 + pull} y2={y} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
                <line x1={204 - pull} y1={y} x2={142 - pull} y2={y} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
              </React.Fragment>
            ))}
            {/* Myosin heads */}
            {[118, 150, 182].map((y) => (
              <g key={y}>
                <line x1="84" y1={y} x2="164" y2={y} stroke="#ea580c" strokeWidth="8" strokeLinecap="round" />
                {[96, 116, 136, 156].map((mx) => (
                  <line
                    key={mx}
                    x1={mx}
                    y1={y}
                    x2={mx + 4}
                    y2={y + (mx % 8 === 0 ? -7 : 7)}
                    stroke="#fdba74"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity={0.6 + 0.4 * (1 - pull / 17)}
                  />
                ))}
              </g>
            ))}
            {/* M-line centre */}
            <line x1="124" y1="90" x2="124" y2="210" stroke="#7c3aed" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
            <text x="16" y="266" fill="#4ade80" className="text-[10.5px] font-semibold">
              {L(lang, 'Aktin (İnce) + Miyozin (Kalın)', 'Actin (Thin) + Myosin (Thick)')}
            </text>
            <text x="16" y="288" fill={mutedText} className="text-[10px]">
              {L(lang, 'Ca²⁺ + ATP hidrolizi Z çizgilerini yaklaştırır', 'Ca²⁺ + ATP pulls Z-discs inward')}
            </text>
          </g>
        </svg>
      );
    }

    case 'skeletal-biomechanics': {
      const bend = -20 - (Math.sin(phase * Math.PI * 2) + 1) * 16;
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Axial & Appendicular Skeleton */}
          <g {...clickableProps('osteon', 'Sıkı Kemik ve Osteonlar')} fill="none" strokeLinecap="round">
            {/* Cranium with jaw */}
            <path
              d="M 177 48 C 177 31, 184 24, 195 24 C 206 24, 213 31, 213 48 C 213 60, 206 66, 195 66 C 184 66, 177 60, 177 48 Z"
              fill="url(#hsBoneTissue)"
              fillOpacity="0.35"
              stroke={organStroke('osteon', '#e2e8f0')}
              strokeWidth="2.2"
            />
            <path d="M 186 58 Q 195 64 204 58" stroke="#94a3b8" strokeWidth="1.4" />

            {/* Cervical + thoracic + lumbar vertebrae */}
            {[72, 82, 92, 104, 116, 128, 140, 152, 164, 176, 188, 200, 212, 224, 236, 248].map((y, i) => (
              <rect
                key={y}
                x={194 - (i < 3 ? 3.5 : 4.5)}
                y={y}
                width={i < 3 ? 7 : 9}
                height={i < 3 ? 6 : 7}
                rx="2.5"
                fill="url(#hsBoneTissue)"
                stroke={organStroke('osteon', '#cbd5e1')}
                strokeWidth="0.8"
              />
            ))}

            {/* Clavicles + sternum */}
            <path d="M 168 104 Q 182 100 195 104 Q 208 100 222 104" stroke="#e2e8f0" strokeWidth="2.6" />
            <line x1="195" y1="106" x2="195" y2="168" stroke="#cbd5e1" strokeWidth="3" />

            {/* Rib pairs angled down toward the sternum */}
            {[122, 136, 150, 164].map((y, i) => (
              <g key={y}>
                <path d={`M 195 ${y - 4} Q 172 ${y} 160 ${y + 8 + i} Q 172 ${y + 14 + i} 193 ${y + 10}`} strokeWidth="2.4" stroke="#e2e8f0" />
                <path d={`M 195 ${y - 4} Q 218 ${y} 230 ${y + 8 + i} Q 218 ${y + 14 + i} 197 ${y + 10}`} strokeWidth="2.4" stroke="#e2e8f0" />
              </g>
            ))}
            {/* Floating ribs */}
            <path d="M 195 178 Q 170 184 158 196 M 195 178 Q 220 184 232 196" stroke="#cbd5e1" strokeWidth="2" />

            {/* Pelvis: iliac wings + sacrum */}
            <path
              d="M 166 244 C 152 250, 152 268, 168 274 C 178 278, 186 274, 188 264 Z"
              fill="url(#hsBoneTissue)"
              fillOpacity="0.3"
              stroke="#e2e8f0"
              strokeWidth="2.4"
            />
            <path
              d="M 224 244 C 238 250, 238 268, 222 274 C 212 278, 204 274, 202 264 Z"
              fill="url(#hsBoneTissue)"
              fillOpacity="0.3"
              stroke="#e2e8f0"
              strokeWidth="2.4"
            />
            <path d="M 190 250 Q 195 262 200 250" stroke="#cbd5e1" strokeWidth="3" />

            {/* Humerus, radius/ulna, femurs, tibia */}
            <line x1="150" y1="112" x2="124" y2="188" strokeWidth="4.5" stroke="#e2e8f0" />
            <line x1="124" y1="188" x2="113" y2="220" strokeWidth="3" stroke="#cbd5e1" />
            <line x1="240" y1="112" x2="266" y2="188" strokeWidth="4.5" stroke="#e2e8f0" />
            <line x1="266" y1="188" x2="277" y2="220" strokeWidth="3" stroke="#cbd5e1" />
            <g stroke="#e2e8f0" strokeWidth="5.5">
              <line x1="172" y1="272" x2="164" y2="330" />
              <line x1="218" y1="272" x2="226" y2="330" />
            </g>
            <g stroke="#cbd5e1" strokeWidth="4">
              <line x1="164" y1="336" x2="159" y2="386" />
              <line x1="226" y1="336" x2="231" y2="386" />
            </g>
          </g>

          {/* Red Bone Marrow Cutaway (Sternum + Femur Epiphysis) */}
          <g {...clickableProps('bone-marrow', 'Kırmızı Kemik İliği')}>
            <rect x="191" y="120" width="8" height="48" rx="4" fill="#dc2626" stroke={organStroke('bone-marrow', '#fca5a5')} strokeWidth={organStrokeW('bone-marrow')} />
            <rect x="164" y="272" width="7" height="36" rx="3" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.2" />
          </g>

          {/* Joint Biomechanics & Marrow Panel */}
          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Osteon & Sinovyal Eklem Kaldıracı', 'Cortical Bone & Joint Lever')}
            </text>
            {/* Compact bone osteon: concentric lamellae around a Haversian canal */}
            <g transform="translate(124, 96)">
              {[30, 24, 18, 12].map((r, i) => (
                <circle
                  key={r}
                  r={r}
                  fill="none"
                  stroke={i % 2 === 0 ? '#e2e8f0' : '#94a3b8'}
                  strokeWidth={i === 0 ? 2 : 1.4}
                  opacity={0.85 - i * 0.1}
                />
              ))}
              <circle r="6" fill="#0ea5e9" opacity="0.85" />
              <circle r="2.4" fill="#e0f2fe" />
              {/* Osteocytes in lacunae */}
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <ellipse
                  key={a}
                  cx={Math.cos((a * Math.PI) / 180) * 21}
                  cy={Math.sin((a * Math.PI) / 180) * 21}
                  rx="2.6"
                  ry="1.8"
                  fill="#f8fafc"
                  opacity="0.85"
                />
              ))}
            </g>
            {/* Synovial joint lever: bone, marrow, cartilage and joint capsule */}
            <rect x="42" y="138" width="90" height="22" rx="11" fill="url(#hsBoneTissue)" stroke="#94a3b8" strokeWidth="1" />
            <rect x="54" y="145" width="66" height="8" rx="4" fill="url(#hsMarrowTissue)" />
            <circle cx="136" cy="149" r="18" fill="#0ea5e9" opacity="0.18" />
            <circle cx="136" cy="149" r="14" fill="url(#hsLungTissue)" stroke="#7dd3fc" strokeWidth="1.2" />
            <g transform={`translate(136, 149) rotate(${bend})`}>
              <rect x="0" y="-9" width="84" height="18" rx="9" fill="url(#hsBoneTissue)" stroke="#94a3b8" strokeWidth="1" />
              <rect x="10" y="-4" width="60" height="8" rx="4" fill="url(#hsMarrowTissue)" opacity="0.85" />
            </g>
            <circle cx="136" cy="149" r="4" fill="#e0f2fe" opacity="0.9" />
            <text x="16" y="246" fill="#f87171" className="text-[10.5px] font-semibold">
              {L(lang, 'Kırmızı İlik: ~2 milyon alyuvar/sn', 'Red Marrow: ~2M RBC/sec')}
            </text>
            <text x="16" y="270" fill={mutedText} className="text-[10px]">
              {L(lang, 'Havers kanalları + hidroksiapatit matriks', 'Haversian osteons + hydroxyapatite')}
            </text>
          </g>
        </svg>
      );
    }

    case 'endocrine-feedback': {
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Hypothalamus & Pituitary */}
          <g {...clickableProps('pituitary-hypothalamus', 'Hipotalamus ve Hipofiz')}>
            <circle cx="195" cy="54" r="15" fill="url(#hsGlowViolet)" opacity="0.6" pointerEvents="none" />
            <circle cx="195" cy="54" r="11" fill="url(#hsBrainTissue)" stroke={organStroke('pituitary-hypothalamus', '#e9d5ff')} strokeWidth={organStrokeW('pituitary-hypothalamus')} />
            <circle cx="192" cy="51" r="2.6" fill="url(#hsSpecular)" pointerEvents="none" />
          </g>
          {/* Thyroid: two lobes joined by an isthmus */}
          <g fill="url(#hsThyroidTissue)" stroke="#fcd34d" strokeWidth="1">
            <path d="M 182 98 C 188 94, 194 98, 194 104 C 194 110, 186 112, 182 108 C 179 105, 179 101, 182 98 Z" />
            <path d="M 208 98 C 202 94, 196 98, 196 104 C 196 110, 204 112, 208 108 C 211 105, 211 101, 208 98 Z" />
            <line x1="192" y1="104" x2="198" y2="104" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* Adrenal glands sitting on the kidneys */}
          <g fill="#ec4899" stroke="#fbcfe8" strokeWidth="0.9">
            <path d="M 170 208 C 176 204, 182 208, 181 213 C 180 218, 172 218, 169 214 Z" />
            <path d="M 220 208 C 214 204, 208 208, 209 213 C 210 218, 218 218, 221 214 Z" />
          </g>
          {/* Kidneys behind the adrenals */}
          <g fill="url(#hsKidneyTissue)" opacity="0.55">
            <path d="M 166 210 C 154 212, 154 234, 167 236 C 174 236, 174 214, 170 212 Z" />
            <path d="M 224 210 C 236 212, 236 234, 223 236 C 216 236, 216 214, 220 212 Z" />
          </g>
          {/* Pancreas Islets */}
          <g {...clickableProps('pancreas-islets', 'Pankreas Langerhans Adacıkları')}>
            <path
              d="M 176 206 C 190 202, 212 202, 224 206 C 216 215, 190 216, 176 213 Z"
              fill="url(#hsPancreasTissue)"
              stroke={organStroke('pancreas-islets', '#99f6e4')}
              strokeWidth={organStrokeW('pancreas-islets')}
            />
            <circle cx="196" cy="209" r="1.8" fill="#ecfeff" opacity="0.9" />
            <circle cx="206" cy="209" r="1.6" fill="#ecfeff" opacity="0.7" />
          </g>

          {/* Hormone Pulse along the bloodstream, with a glowing bolus */}
          <line x1="195" y1="65" x2="195" y2="206" stroke="#a855f7" strokeWidth="4.5" strokeLinecap="round" opacity="0.25" />
          <line x1="195" y1="65" x2="195" y2="206" stroke="#c084fc" strokeWidth="2.5" strokeDasharray="6 4" strokeDashoffset={-phase * 48} />
          <circle cx="195" cy={65 + (((phase * 148) % 141) + 0)} r="12" fill="url(#hsGlowViolet)" opacity="0.7" pointerEvents="none" />
          <circle cx="195" cy={65 + (((phase * 148) % 141) + 0)} r="4" fill="#f5d0fe" stroke="#a855f7" strokeWidth="0.8" />

          {/* Negative Feedback Diagram Panel */}
          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Negatif Geri Bildirim Döngüsü', 'Hormonal Negative Feedback')}
            </text>
            <path d="M 124 78 L 200 206 L 48 206 Z" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="7 5" strokeDashoffset={-phase * 64} />
            <circle cx="124" cy="78" r="24" fill="#7e22ce" />
            <text x="124" y="82" textAnchor="middle" fill="#ffffff" className="text-[10px] font-semibold">
              {L(lang, 'Hipofiz', 'Pituitary')}
            </text>
            <circle cx="200" cy="206" r="24" fill="#d97706" />
            <text x="200" y="210" textAnchor="middle" fill="#ffffff" className="text-[10px] font-semibold">
              {L(lang, 'Tiroid', 'Thyroid')}
            </text>
            <circle cx="48" cy="206" r="24" fill="#0f766e" />
            <text x="48" y="210" textAnchor="middle" fill="#ffffff" className="text-[10px] font-semibold">
              {L(lang, 'Pankreas', 'Pancreas')}
            </text>
            <circle
              cx={124 + Math.cos(phase * Math.PI * 2 - Math.PI / 2) * 66}
              cy={158 + Math.sin(phase * Math.PI * 2 - Math.PI / 2) * 52}
              r="6"
              fill="#f472b6"
            />
            <text x="16" y="274" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'İnsülin (β) ↔ Glukagon (α) Glikoz Dengesi', 'Insulin ↔ Glucagon Clamp')}
            </text>
            <text x="16" y="294" fill={mutedText} className="text-[10px] font-mono">
              70–99 mg/dL (~5.0 mmol/L)
            </text>
          </g>
        </svg>
      );
    }

    case 'excretory-nephron': {
      // Follow exact nephron tubule polyline: (64,116) -> (106,116) -> (122,224) -> (154,224) -> (170,116) -> (216,116) -> (216,230)
      const pts: Array<[number, number]> = [
        [64, 116],
        [106, 116],
        [122, 224],
        [154, 224],
        [170, 116],
        [216, 116],
        [216, 230],
      ];
      const segCount = pts.length - 1;
      const scaled = phase * segCount;
      const idx = Math.min(segCount - 1, Math.floor(scaled));
      const localT = scaled - idx;
      const filtCx = pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * localT;
      const filtCy = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * localT;
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Bilateral Kidneys + Ureters + Bladder */}
          <g {...clickableProps('nephron-glomerulus', 'Nefron ve Böbrek')}>
            <path d="M 164 204 C 147 204, 145 240, 164 240 C 174 240, 174 224, 168 222 Z" fill="url(#hsKidneyTissue)" stroke={organStroke('nephron-glomerulus', '#fda4af')} strokeWidth={organStrokeW('nephron-glomerulus')} />
            <path d="M 226 204 C 243 204, 245 240, 226 240 C 216 240, 216 224, 222 222 Z" fill="url(#hsKidneyTissue)" stroke={organStroke('nephron-glomerulus', '#fda4af')} strokeWidth={organStrokeW('nephron-glomerulus')} />
            {/* Renal medulla pyramids + pelvis */}
            <g fill="#fb7185" opacity="0.55">
              <path d="M 158 216 L 168 222 L 158 228 Z" />
              <path d="M 232 216 L 222 222 L 232 228 Z" />
            </g>
          </g>
          <g fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round">
            <path d="M 168 234 L 188 292" />
            <path d="M 222 234 L 202 292" />
          </g>
          <ellipse cx="195" cy="302" rx="17" ry="13" fill="url(#hsStomachTissue)" stroke="#fde68a" strokeWidth="1.2" />
          <ellipse cx="190" cy="298" rx="5" ry="3.5" fill="url(#hsSpecular)" pointerEvents="none" />

          {/* Nephron Micro-Lab Inset */}
          <g {...clickableProps('henle-collecting', 'Henle Kulpu ve Toplama Kanalı')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('henle-collecting') ? '#f59e0b' : panelBorder} strokeWidth={isSel('henle-collecting') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Nefron Ultrafiltrasyon & Geri Emilim', 'Nephron Filtration & Loop of Henle')}
            </text>
            <circle cx="46" cy="116" r="18" fill="#be123c" stroke="#fda4af" strokeWidth="2" />
            <path d="M 64 116 L 106 116 L 122 224 L 154 224 L 170 116 L 216 116 L 216 230" fill="none" stroke="#eab308" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={filtCx} cy={filtCy} r="5.5" fill="#fef08a" stroke="#713f12" strokeWidth="1" />
            <text x="16" y="274" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, '180 L Süzüntü → %99 Geri Emilim → 1.5 L İdrar', '180 L Filtrate → 99% Reabsorbed')}
            </text>
            <text x="16" y="294" fill={mutedText} className="text-[10px]">
              {L(lang, 'ADH akuaporinleri su dengesini ayarlar', 'ADH aquaporins tune urine concentration')}
            </text>
          </g>
        </svg>
      );
    }

    case 'reproductive-meiosis': {
      const split = Math.abs(wave) * 34;
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          <g {...clickableProps('uterus', 'Uterus ve Plasenta')}>
            {/* Pear-shaped uterus: fundus, body, isthmus, cervix */}
            <path
              d="M 178 264 C 182 256, 208 256, 212 264 C 214 276, 204 286, 200 292 L 190 292 C 186 286, 176 276, 178 264 Z"
              fill="url(#hsUterusTissue)"
              stroke={organStroke('uterus', '#fbcfe8')}
              strokeWidth={organStrokeW('uterus')}
            />
            <path d="M 186 276 Q 195 284 204 276" fill="none" stroke="#fbcfe8" strokeWidth="1" opacity="0.7" />
            {/* Fallopian tubes + fimbriae */}
            <g fill="none" stroke="#f9a8d4" strokeWidth="1.8" strokeLinecap="round">
              <path d="M 178 266 Q 168 262 164 270" />
              <path d="M 212 266 Q 222 262 226 270" />
            </g>
          </g>
          <g {...clickableProps('gonads', 'Gonadlar')}>
            <circle cx="162" cy="272" r="9" fill="url(#hsKidneyTissue)" stroke={organStroke('gonads', '#e9d5ff')} strokeWidth={organStrokeW('gonads')} opacity="0.95" />
            <circle cx="228" cy="272" r="9" fill="url(#hsKidneyTissue)" stroke={organStroke('gonads', '#e9d5ff')} strokeWidth={organStrokeW('gonads')} opacity="0.95" />
            {/* Follicles */}
            <circle cx="160" cy="270" r="3" fill="#fef3c7" opacity="0.85" />
            <circle cx="230" cy="274" r="2.6" fill="#fef3c7" opacity="0.75" />
          </g>

          {/* Meiosis 2n -> n Diagram */}
          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Mayoz Bölünme: 2n (46) → n (23)', 'Meiosis: 2n (46) → n (23)')}
            </text>
            <circle cx={124 - split} cy="154" r="38" fill="rgba(219, 39, 119, 0.25)" stroke="#ec4899" strokeWidth="2.5" />
            <circle cx={124 + split} cy="154" r="38" fill="rgba(99, 102, 241, 0.25)" stroke="#818cf8" strokeWidth="2.5" />
            <circle cx={124 - split} cy="154" r="7" fill="#f472b6" />
            <circle cx={124 + split} cy="154" r="7" fill="#818cf8" />
            <text x="16" y="264" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Krossing-Over ile genetik çeşitlilik sağlanır', 'Crossing-over drives genetic diversity')}
            </text>
            <text x="16" y="286" fill={mutedText} className="text-[10px] font-mono">
              n=23 + n=23 → 2n=46 Zigot
            </text>
          </g>
        </svg>
      );
    }

    case 'immune-phagocytosis': {
      const engulf = (Math.sin(phase * Math.PI * 2) + 1) * 0.5;
      const agX = 196 - engulf * 68;
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Thymus, Spleen, Lymphoid Nodes & Marrow */}
          <g {...clickableProps('lymphocytes', 'B ve T Lenfositleri')}>
            {/* Thymus: two lobed wings */}
            <path
              d="M 195 108 C 188 108, 183 114, 184 122 C 185 130, 191 132, 195 128 C 199 132, 205 130, 206 122 C 207 114, 202 108, 195 108 Z"
              fill="url(#hsNodeTissue)"
              stroke={organStroke('lymphocytes', '#a7f3d0')}
              strokeWidth={organStrokeW('lymphocytes')}
            />
            {/* Spleen */}
            <path
              d="M 226 186 C 234 188, 235 204, 226 210 C 218 212, 214 200, 218 190 Z"
              fill="url(#hsNodeTissue)"
              stroke={organStroke('lymphocytes', '#a7f3d0')}
              strokeWidth="1.4"
            />
            {/* Lymphoid follicles circulating in the bloodstream */}
            {[102, 134, 260].map((y, idx) => (
              <g key={idx}>
                <circle cx={idx === 1 ? 154 : 185} cy={y} r="9" fill="url(#hsGlowTeal)" opacity="0.55" pointerEvents="none" />
                <circle cx={idx === 1 ? 154 : 185} cy={y} r="4.5" fill="url(#hsNodeTissue)" stroke="#d1fae5" strokeWidth="0.8" />
              </g>
            ))}
          </g>

          {/* Macrophage Phagocytosis Micro-Lab */}
          <g {...clickableProps('macrophage', 'Makrofajlar ve Nötrofiller')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('macrophage') ? '#f59e0b' : panelBorder} strokeWidth={isSel('macrophage') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Fagositoz & Antijen Sunumu', 'Phagocytosis & MHC Presentation')}
            </text>
            {/* Macrophage body with pseudopodia reaching for the antigen */}
            <path
              d={`M 98 112 C 60 112, 48 158, 70 188 C 94 218, 144 206, 152 174 C ${156 - engulf * 22} 160, ${156 - engulf * 22} 140, 146 126 Z`}
              fill="url(#hsMacroTissue)"
              stroke="#6ee7b7"
              strokeWidth="2"
            />
            <path
              d={`M 136 132 Q 128 122 138 118 M 140 176 Q 152 186 142 194`}
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.9"
            />
            {/* Kidney-shaped nucleus */}
            <path d="M 84 152 C 94 146, 104 152, 104 162 C 104 172, 92 176, 86 168 C 82 162, 80 156, 84 152 Z" fill="#022c22" />
            <ellipse cx="88" cy="156" rx="4" ry="2.4" fill="#34d399" opacity="0.5" pointerEvents="none" />
            <ellipse cx="82" cy="136" rx="10" ry="6" fill="url(#hsSpecular)" pointerEvents="none" />
            <g transform={`translate(${agX}, 152)`}>
              <circle r="20" fill="url(#hsGlowRed)" opacity={1 - engulf * 0.5} pointerEvents="none" />
              <circle r="13" fill="#e11d48" opacity={1 - engulf * 0.55} />
              <text x="0" y="4" textAnchor="middle" fill="#ffffff" className="text-[10px] font-bold">Ag</text>
            </g>
            <text x="16" y="264" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Makrofaj fagositozu → MHC-II → B/T Lenfosit', 'Macrophage → MHC-II → B/T Cells')}
            </text>
          </g>
        </svg>
      );
    }

    case 'lymphatic-drainage': {
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Whole-Body Green Lymphatic Vessels */}
          <path d="M 164 380 L 176 286 L 195 232 L 195 112" fill="none" stroke="#10b981" strokeWidth="3.5" strokeDasharray="7 5" strokeDashoffset={-phase * 48} />
          <path d="M 226 380 L 214 286 L 195 232" fill="none" stroke="#10b981" strokeWidth="3.2" strokeDasharray="7 5" strokeDashoffset={-phase * 48} />
          <path d="M 118 216 L 154 134 L 195 124 M 272 216 L 236 134 L 195 124" fill="none" stroke="#34d399" strokeWidth="2.5" strokeDasharray="6 4" strokeDashoffset={-phase * 40} />

          {/* Thoracic Duct Emptying to Left Subclavian Vein */}
          <g {...clickableProps('thoracic-duct', 'Göğüs Lenf Kanalı')}>
            <path d="M 195 224 L 195 126 L 214 114" fill="none" stroke={organStroke('thoracic-duct', '#6ee7b7')} strokeWidth="5.5" strokeLinecap="round" />
          </g>

          {/* Lymph Nodes & Spleen */}
          <g {...clickableProps('lymph-nodes', 'Lenf Düğümleri ve Dalak')}>
            {[
              [184, 88],
              [206, 88],
              [154, 134],
              [236, 134],
              [174, 274],
              [216, 274],
            ].map(([nx, ny], idx) => (
              <g key={idx}>
                <circle cx={nx} cy={ny} r={7 + ((phase * 2 + idx * 0.17) % 1) * 3} fill="url(#hsGlowTeal)" opacity="0.4" pointerEvents="none" />
                <ellipse
                  cx={nx}
                  cy={ny}
                  rx="6"
                  ry="5"
                  fill="url(#hsNodeTissue)"
                  stroke={organStroke('lymph-nodes', '#a7f3d0')}
                  strokeWidth={organStrokeW('lymph-nodes')}
                />
              </g>
            ))}
            <ellipse cx="224" cy="196" rx="10" ry="14" fill="url(#hsNodeTissue)" stroke="#99f6e4" strokeWidth="1.5" />
          </g>

          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Tek Yönlü Lenf Drenajı', 'Unidirectional Lymphatic Flow')}
            </text>
            <path d="M 32 230 L 96 170 L 160 170 L 216 112" fill="none" stroke="#10b981" strokeWidth="8" strokeDasharray="10 6" strokeDashoffset={-phase * 64} />
            <circle cx="96" cy="170" r="18" fill="#047857" />
            <circle cx="160" cy="170" r="18" fill="#0f766e" />
            <circle cx={32 + phase * 184} cy={230 - phase * 118} r="5.5" fill="#a7f3d0" />
            <text x="16" y="274" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Doku Sıvısı → Lenf Düğümü → Göğüs Kanalı', 'Interstitial → Node → Thoracic Duct')}
            </text>
            <text x="16" y="294" fill={mutedText} className="text-[10px] font-mono">
              2–3 L/gün · ~600 Lenf Düğümü
            </text>
          </g>
        </svg>
      );
    }

    case 'integumentary-thermoregulation':
    default: {
      const sweatY = 148 - phase * 58;
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Dermal Envelope Highlight */}
          <g {...clickableProps('epidermis-dermis', 'Epidermis ve Dermis')}>
            <circle cx="195" cy="186" r="24" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" />
          </g>

          {/* Skin Cross-Section Lab Inset */}
          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Deri Katmanları & Termoregülasyon', 'Skin Layers & Thermoregulation')}
            </text>
            <g {...clickableProps('epidermis-dermis', 'Epidermis ve Dermis')}>
              <rect x="24" y="136" width="200" height="32" rx="6" fill="url(#hsSkinEpidermis)" stroke={organStroke('epidermis-dermis', '#fcd34d')} strokeWidth={organStrokeW('epidermis-dermis')} />
              <rect x="24" y="170" width="200" height="72" rx="6" fill="url(#hsSkinDermis)" stroke={organStroke('epidermis-dermis', '#fda4af')} strokeWidth="1.5" />
              {/* Stratum corneum flake line + dermal papillae */}
              <path d="M 26 142 Q 124 146 222 142" fill="none" stroke="#fef3c7" strokeWidth="1.2" opacity="0.6" />
              <path d="M 28 172 Q 74 178 120 172 Q 168 178 220 172" fill="none" stroke="#fecdd3" strokeWidth="1.4" opacity="0.55" />
              {/* Subcutaneous fat layer */}
              <rect x="24" y="242" width="200" height="14" rx="7" fill="#fcd34d" opacity="0.35" />
            </g>
            {/* Capillary loops and hair follicle in the dermis */}
            <g fill="none" stroke="#fb7185" strokeWidth="1.6" opacity="0.8">
              <path d="M 46 214 Q 54 190 46 176 Q 38 188 46 214" />
              <path d="M 176 214 Q 184 190 176 176 Q 168 188 176 214" />
            </g>
            <g {...clickableProps('sweat-glands', 'Ter Bezleri ve Reseptörler')}>
              <path d="M 124 136 L 124 214 C 140 232, 108 238, 124 214" fill="none" stroke="#1d4ed8" strokeWidth="7" opacity="0.35" strokeLinecap="round" />
              <path d="M 124 136 L 124 214 C 140 232, 108 238, 124 214" fill="none" stroke={organStroke('sweat-glands', '#38bdf8')} strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="124" cy="218" r="6" fill="url(#hsGlowBlue)" pointerEvents="none" />
            </g>
            <circle cx="124" cy={sweatY} r="11" fill="url(#hsGlowBlue)" opacity={(1 - phase * 0.7) * 0.7} pointerEvents="none" />
            <circle cx="124" cy={sweatY} r="5.5" fill="#7dd3fc" opacity={1 - phase * 0.7} />
            <text x="34" y="156" fill="#fef3c7" className="text-[10.5px] font-semibold">
              {L(lang, 'Epidermis (Melanin & D3)', 'Epidermis')}
            </text>
            <text x="34" y="210" fill="#ffe4e6" className="text-[10.5px] font-semibold">
              {L(lang, 'Dermis (Damarlar & Ter Bezi)', 'Dermis (Vessels & Glands)')}
            </text>
            <text x="16" y="278" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Buharlaşmalı soğutma: ~1.8 m² yüzey', 'Evaporative cooling (~1.8 m²)')}
            </text>
          </g>
        </svg>
      );
    }
  }
};

export interface LayeredAnatomyProps {
  activeLayers: HumanAnatomyLayerId[];
  selectedOrganKey: string;
  onSelectOrganKey: (key: string) => void;
  lang: string;
  isDark?: boolean;
  showLabels?: boolean;
}

export const LayeredHumanAnatomySvg: React.FC<LayeredAnatomyProps> = ({
  activeLayers,
  selectedOrganKey,
  onSelectOrganKey,
  lang,
  isDark = true,
  showLabels = true,
}) => {
  useTranslationStoreSnapshot();
  const has = (id: HumanAnatomyLayerId) => activeLayers.includes(id);
  const bg = isDark ? '#070d19' : '#f8fafc';
  const grid = isDark ? 'rgba(51, 65, 85, 0.25)' : 'rgba(148, 163, 184, 0.2)';
  const panelBg = isDark ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.95)';
  const panelBorder = isDark ? '#334155' : '#cbd5e1';
  const titleColor = isDark ? '#f1f5f9' : '#0f172a';
  const mutedColor = isDark ? '#94a3b8' : '#475569';

  const isSel = (id: string) => selectedOrganKey === id;
  const strokeFor = (id: string, fallback: string) => (isSel(id) ? '#f59e0b' : fallback);
  const strokeWidthFor = (id: string, base = 1.4) => (isSel(id) ? 3 : base);

  const clickProps = (id: string, label: string) => ({
    onClick: () => onSelectOrganKey(id),
    role: 'button' as const,
    tabIndex: 0,
    'aria-label': label,
    className: 'cursor-pointer hover:opacity-95 focus:outline-none',
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelectOrganKey(id);
      }
    },
  });

  return (
    <svg viewBox="0 0 600 420" className="w-full h-full select-none">
      <AnatomyDefs isDark={isDark} />
      <rect width="600" height="420" rx="14" fill={bg} />
      <ellipse cx="195" cy="205" rx="190" ry="215" fill="url(#hsSurgicalLight)" pointerEvents="none" />
      <g stroke={grid} strokeWidth="0.75" opacity="0.75">
        {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="420" />
        ))}
        {[60, 120, 180, 240, 300, 360].map((y) => (
          <line key={y} x1="0" y1={y} x2="600" y2={y} />
        ))}
      </g>

      {/* Layer 1: Integumentary Skin Envelope */}
      <path
        d="M 195 22 C 214 22, 224 37, 223 56 C 222 71, 212 82, 209 88 L 211 98 C 235 104, 266 112, 276 130 L 292 222 C 295 234, 283 239, 276 226 L 260 156 L 253 216 C 254 242, 258 264, 256 286 L 250 398 L 214 398 L 204 294 L 195 290 L 186 294 L 176 398 L 140 398 L 134 286 C 132 264, 136 242, 137 216 L 130 156 L 114 226 C 107 239, 95 234, 98 222 L 114 130 C 124 112, 155 104, 179 98 L 181 88 C 178 82, 168 71, 167 56 C 166 37, 176 22, 195 22 Z"
        fill={has('skin') ? (isDark ? 'rgba(217, 119, 6, 0.16)' : 'rgba(251, 191, 36, 0.25)') : (isDark ? 'rgba(30, 41, 59, 0.35)' : 'rgba(226, 232, 240, 0.55)')}
        stroke={has('skin') ? '#f59e0b' : (isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.45)')}
        strokeWidth={has('skin') ? 2 : 1.2}
      />

      {/* Layer 2: Muscular System */}
      {has('muscular') && (
        <g opacity="0.72">
          <path d="M 152 124 Q 175 118 193 130 L 193 156 Q 170 158 152 146 Z" fill="url(#hsMuscleTissue)" />
          <path d="M 238 124 Q 215 118 197 130 L 197 156 Q 220 158 238 146 Z" fill="url(#hsMuscleTissue)" />
          <ellipse cx="132" cy="166" rx="9" ry="25" transform="rotate(14 132 166)" fill="url(#hsMuscleTissue)" />
          <ellipse cx="258" cy="166" rx="9" ry="25" transform="rotate(-14 258 166)" fill="url(#hsMuscleTissue)" />
          <ellipse cx="164" cy="322" rx="12" ry="36" fill="url(#hsMuscleTissue)" />
          <ellipse cx="226" cy="322" rx="12" ry="36" fill="url(#hsMuscleTissue)" />
        </g>
      )}

      {/* Layer 3: Skeletal Framework */}
      {has('skeletal') && (
        <g fill="none" stroke={isDark ? '#e2e8f0' : '#475569'} strokeLinecap="round" opacity="0.72">
          <ellipse cx="195" cy="48" rx="18" ry="19" strokeWidth="2.2" />
          <line x1="195" y1="68" x2="195" y2="255" strokeWidth="4.5" strokeDasharray="5 3" />
          {[120, 134, 148, 162, 176].map((y) => (
            <path key={y} d={`M 158 ${y} Q 195 ${y - 6} 232 ${y}`} strokeWidth="2.2" />
          ))}
          <path d="M 158 252 Q 195 272 232 252" strokeWidth="5.5" />
          <line x1="148" y1="118" x2="118" y2="216" strokeWidth="3.5" />
          <line x1="242" y1="118" x2="272" y2="216" strokeWidth="3.5" />
          <line x1="168" y1="262" x2="160" y2="380" strokeWidth="5" />
          <line x1="222" y1="262" x2="230" y2="380" strokeWidth="5" />
        </g>
      )}

      {/* Layer 4: Digestive Tract + Liver + Stomach + Intestine */}
      {has('digestive') && (
        <g>
          <path d="M 195 72 L 195 178" fill="none" stroke="#d97706" strokeWidth="4.5" />
          <g {...clickProps('liver', 'Liver')}>
            <path
              d="M 149 184 L 200 186 L 184 214 L 147 204 Z"
              fill="url(#hsLiverTissue)"
              stroke={strokeFor('liver', '#fca5a5')}
              strokeWidth={strokeWidthFor('liver')}
            />
          </g>
          <g {...clickProps('stomach', 'Stomach')}>
            <path
              d="M 198 178 C 228 178, 236 216, 206 222 C 188 225, 184 202, 195 178 Z"
              fill="url(#hsStomachTissue)"
              stroke={strokeFor('stomach', '#fde68a')}
              strokeWidth={strokeWidthFor('stomach')}
            />
          </g>
          <g {...clickProps('small-intestine', 'Small Intestine')}>
            <path
              d="M 195 228 C 168 234, 224 244, 174 252 C 166 260, 222 268, 182 276"
              fill="none"
              stroke={strokeFor('small-intestine', '#eab308')}
              strokeWidth={isSel('small-intestine') ? 10 : 8}
              strokeLinecap="round"
            />
          </g>
        </g>
      )}

      {/* Layer 5: Respiratory Lungs & Trachea */}
      {has('respiratory') && (
        <g {...clickProps('lungs', 'Lungs')}>
          <path d="M 195 72 L 195 128 M 195 126 L 168 148 M 195 126 L 222 148" fill="none" stroke="#06b6d4" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M 178 116 C 148 116, 138 144, 142 182 C 146 196, 168 194, 176 178 Z"
            fill="url(#hsLungTissue)"
            fillOpacity="0.55"
            stroke={strokeFor('lungs', '#38bdf8')}
            strokeWidth={strokeWidthFor('lungs', 1.8)}
          />
          <path
            d="M 212 116 C 242 116, 252 144, 248 182 C 244 196, 222 194, 214 178 Z"
            fill="url(#hsLungTissue)"
            fillOpacity="0.55"
            stroke={strokeFor('lungs', '#38bdf8')}
            strokeWidth={strokeWidthFor('lungs', 1.8)}
          />
        </g>
      )}

      {/* Layer 6: Circulatory Heart & Major Vessels */}
      {has('circulatory') && (
        <g>
          <path d="M 183 84 L 183 255 M 176 260 L 166 376" fill="none" stroke="#3b82f6" strokeWidth="3.2" opacity="0.88" />
          <path d="M 200 124 L 200 256 L 222 292 L 228 376" fill="none" stroke="#ef4444" strokeWidth="3.6" opacity="0.9" />
          <path d="M 198 126 L 132 132 L 116 216 M 202 126 L 258 132 L 274 216" fill="none" stroke="#f87171" strokeWidth="2" opacity="0.82" />
          <g {...clickProps('heart', 'Heart')}>
            <path
              d="M 195 144 C 180 142, 173 156, 178 170 C 182 180, 190 185, 196 187 C 204 185, 211 178, 213 166 C 216 152, 208 142, 195 144 Z"
              fill="url(#hsHeartLeft)"
              stroke={strokeFor('heart', '#fecaca')}
              strokeWidth={strokeWidthFor('heart', 1.8)}
            />
          </g>
        </g>
      )}

      {/* Layer 7: Nervous System (Brain, Spinal Cord, Peripheral Nerves) */}
      {has('nervous') && (
        <g>
          <g {...clickProps('brain', 'Brain')}>
            <ellipse
              cx="195"
              cy="46"
              rx="20"
              ry="15"
              fill="url(#hsBrainTissue)"
              stroke={strokeFor('brain', '#ddd6fe')}
              strokeWidth={strokeWidthFor('brain', 1.6)}
            />
          </g>
          <line x1="195" y1="62" x2="195" y2="246" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
          <path d="M 195 112 L 136 130 L 114 214 M 195 112 L 254 130 L 276 214" fill="none" stroke="#c4b5fd" strokeWidth="1.5" />
          <path d="M 195 246 L 170 298 L 160 378 M 195 246 L 220 298 L 230 378" fill="none" stroke="#c4b5fd" strokeWidth="1.6" />
        </g>
      )}

      {/* Layer 8: Lymphatic Vessels & Nodes */}
      {has('lymphatic') && (
        <g>
          <path d="M 164 366 L 176 286 L 195 230 L 195 114 M 226 366 L 214 286 L 195 230" fill="none" stroke="#10b981" strokeWidth="2.4" strokeDasharray="4 3" />
          {[
            [184, 88],
            [206, 88],
            [154, 134],
            [236, 134],
            [174, 274],
            [216, 274],
          ].map(([nx, ny], idx) => (
            <circle key={idx} cx={nx} cy={ny} r="4.5" fill="#10b981" stroke="#a7f3d0" strokeWidth="1" />
          ))}
        </g>
      )}

      {/* Layer 9: Reproductive / Renal Pelvic Organs */}
      {has('reproductive') && (
        <g>
          <g {...clickProps('kidneys', 'Kidneys')}>
            <path d="M 165 206 C 152 206, 150 232, 165 232 C 172 232, 172 214, 168 212 Z" fill="url(#hsKidneyTissue)" stroke={strokeFor('kidneys', '#fda4af')} strokeWidth={strokeWidthFor('kidneys')} />
            <path d="M 225 206 C 238 206, 240 232, 225 232 C 218 232, 218 214, 222 212 Z" fill="url(#hsKidneyTissue)" stroke={strokeFor('kidneys', '#fda4af')} strokeWidth={strokeWidthFor('kidneys')} />
          </g>
          <circle cx="176" cy="280" r="6" fill="#c084fc" />
          <circle cx="214" cy="280" r="6" fill="#c084fc" />
          <path d="M 186 274 L 204 274 L 198 292 L 192 292 Z" fill="#ec4899" />
        </g>
      )}

      {/* Callout Labels */}
      {showLabels && (
        <g className="text-[10px] font-semibold">
          {has('nervous') && <text x="155" y="48" textAnchor="end" fill="#c4b5fd">{L(lang, 'Beyin', 'Brain')}</text>}
          {has('respiratory') && <text x="128" y="148" textAnchor="end" fill="#38bdf8">{L(lang, 'Akciğer', 'Lungs')}</text>}
          {has('circulatory') && <text x="256" y="164" textAnchor="start" fill="#f87171">{L(lang, 'Kalp', 'Heart')}</text>}
          {has('digestive') && <text x="132" y="200" textAnchor="end" fill="#fca5a5">{L(lang, 'Karaciğer', 'Liver')}</text>}
          {has('digestive') && <text x="256" y="202" textAnchor="start" fill="#fbbf24">{L(lang, 'Mide', 'Stomach')}</text>}
          {has('reproductive') && <text x="256" y="226" textAnchor="start" fill="#fb7185">{L(lang, 'Böbrek', 'Kidneys')}</text>}
        </g>
      )}

      {/* Right Side Active Layers Summary Card */}
      <g transform="translate(330, 26)">
        <rect width="248" height="368" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
        <text x="16" y="28" fill={titleColor} className="text-[12px] font-bold">
          {L(lang, 'Katmanlı İnsan Anatomisi', 'Layered Human Anatomy')}
        </text>
        <text x="16" y="46" fill={mutedColor} className="text-[10px]">
          {L(lang, `Aktif katman: ${activeLayers.length} / 9 · Organa tıklayın`, `Active layers: ${activeLayers.length} / 9 · Click organ`)}
        </text>

        {(
          [
            { id: 'skin', color: '#f59e0b', tr: 'Deri (Örtü Katmanı)', en: 'Integumentary (Skin)' },
            { id: 'muscular', color: '#e11d48', tr: 'Kas Sistemi', en: 'Muscular System' },
            { id: 'skeletal', color: '#cbd5e1', tr: 'İskelet Sistemi', en: 'Skeletal System' },
            { id: 'circulatory', color: '#ef4444', tr: 'Dolaşım & Kalp', en: 'Circulatory & Heart' },
            { id: 'nervous', color: '#a78bfa', tr: 'Sinir Sistemi', en: 'Nervous System' },
            { id: 'respiratory', color: '#38bdf8', tr: 'Solunum & Akciğer', en: 'Respiratory & Lungs' },
            { id: 'digestive', color: '#eab308', tr: 'Sindirim & Karaciğer', en: 'Digestive & Liver' },
            { id: 'lymphatic', color: '#10b981', tr: 'Lenfatik Drenaj', en: 'Lymphatic System' },
            { id: 'reproductive', color: '#ec4899', tr: 'Böbrek & Üreme', en: 'Renal & Reproductive' },
          ] as Array<{ id: HumanAnatomyLayerId; color: string; tr: string; en: string }>
        ).map((item, idx) => {
          const on = has(item.id);
          return (
            <g key={item.id} transform={`translate(16, ${68 + idx * 32})`} opacity={on ? 1 : 0.35}>
              <rect width="216" height="24" rx="6" fill={isDark ? 'rgba(30, 41, 59, 0.55)' : 'rgba(241, 245, 249, 0.9)'} />
              <circle cx="14" cy="12" r="5" fill={item.color} />
              <text x="26" y="15.5" fill={titleColor} className="text-[10.5px] font-medium">
                {L(lang, item.tr, item.en)}
              </text>
              <text x="204" y="15.5" textAnchor="end" fill={on ? '#10b981' : mutedColor} className="text-[9.5px] font-mono">
                {on ? 'ON' : 'OFF'}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

