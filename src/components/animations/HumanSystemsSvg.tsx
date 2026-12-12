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

/**
 * Proportional anterior human silhouette centered around x=195 (or x=280 when full width)
 * Clean medical-atlas vector geometry with subtle thoracic guide lines.
 */
const HumanBodySilhouette: React.FC<{ cx?: number; showRibs?: boolean; isDark?: boolean }> = ({
  cx = 195,
  showRibs = true,
  isDark = true,
}) => {
  const tx = cx - 195;
  const bodyFill = isDark ? 'rgba(30, 41, 59, 0.42)' : 'rgba(226, 232, 240, 0.72)';
  const bodyStroke = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.45)';
  const guideStroke = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(100, 116, 139, 0.18)';

  return (
    <g transform={`translate(${tx}, 0)`}>
      {/* Head, Neck, Shoulders, Arms, Torso, Pelvis, Upper Legs */}
      <path
        d="M 195 22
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
           C 166 37, 176 22, 195 22 Z"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth="1.5"
      />
      {/* Subtle anatomical median line & ribcage landmarks */}
      {showRibs && (
        <g stroke={guideStroke} strokeWidth="1" fill="none">
          <line x1="195" y1="96" x2="195" y2="275" strokeDasharray="3 4" />
          <path d="M 150 116 Q 195 108 240 116" />
          <path d="M 146 132 Q 195 124 244 132" />
          <path d="M 145 149 Q 195 141 245 149" />
          <path d="M 148 166 Q 195 158 242 166" />
          <path d="M 155 183 Q 195 176 235 183" />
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
  const pulse = 1 + Math.sin(phase * Math.PI * 2) * 0.055;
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
      <rect width="600" height="420" rx="14" fill={canvasBg} />
      <g stroke={gridStroke} strokeWidth="0.75">
        {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
          <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="420" />
        ))}
        {[60, 120, 180, 240, 300, 360].map((y) => (
          <line key={`hy-${y}`} x1="0" y1={y} x2="600" y2={y} />
        ))}
      </g>
    </>
  );

  switch (type) {
    case 'circulation': {
      const showPulm = circulationLoop === 'all' || circulationLoop === 'pulmonary';
      const showSys = circulationLoop === 'all' || circulationLoop === 'systemic';
      const pulmOpacity = showPulm ? 1 : 0.22;
      const sysOpacity = showSys ? 1 : 0.22;

      // Sample points along realistic anatomical routes for moving blood corpuscles
      const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
      const pathPoint = (pts: Array<[number, number]>, u: number) => {
        const segCount = pts.length - 1;
        const scaled = ((u % 1) + 1) % 1 * segCount;
        const idx = Math.min(segCount - 1, Math.floor(scaled));
        const local = scaled - idx;
        return {
          x: lerp(pts[idx][0], pts[idx + 1][0], local),
          y: lerp(pts[idx][1], pts[idx + 1][1], local),
        };
      };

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
              fill={isDark ? 'rgba(14, 165, 233, 0.22)' : 'rgba(56, 189, 248, 0.28)'}
              stroke={organStroke('lungs-capillaries', '#38bdf8')}
              strokeWidth={organStrokeW('lungs-capillaries')}
            />
            {/* Anatomical Left Lung (viewer's right) */}
            <path
              d="M 214 116 C 242 116, 253 144, 249 182 C 246 196, 224 196, 216 180 Z"
              fill={isDark ? 'rgba(244, 63, 94, 0.22)' : 'rgba(251, 113, 133, 0.28)'}
              stroke={organStroke('lungs-capillaries', '#fb7185')}
              strokeWidth={organStrokeW('lungs-capillaries')}
            />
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
            {/* Right Heart (Venous Blue - Atrium & Ventricle) */}
            <g {...clickableProps('heart-right', L(lang, 'Sağ Kalp (Sağ Kulakçık & Karıncık)', 'Right Heart (Right Atrium & Ventricle)', 'قلب راست', 'القلب الأيمن'))} opacity={pulmOpacity || sysOpacity}>
              <path
                d="M 195 144 C 180 142, 173 154, 176 168 C 179 178, 188 184, 196 187 L 195 144 Z"
                fill="#1d4ed8"
                stroke={organStroke('heart-right', '#93c5fd')}
                strokeWidth={organStrokeW('heart-right')}
              />
              <line x1="177" y1="160" x2="195" y2="161" stroke="#93c5fd" strokeWidth="1" opacity="0.8" />
            </g>

            {/* Left Heart (Oxygenated Red - Atrium & Thick Ventricle) */}
            <g {...clickableProps('heart-left', L(lang, 'Sol Kalp (Sol Kulakçık & Karıncık)', 'Left Heart (Left Atrium & Ventricle)', 'قلب چپ', 'القلب الأيسر'))} opacity={pulmOpacity || sysOpacity}>
              <path
                d="M 195 144 C 210 142, 217 154, 214 168 C 211 179, 204 185, 196 187 L 195 144 Z"
                fill="#dc2626"
                stroke={organStroke('heart-left', '#fca5a5')}
                strokeWidth={organStrokeW('heart-left')}
              />
              <line x1="195" y1="161" x2="213" y2="160" stroke="#fca5a5" strokeWidth="1" opacity="0.8" />
            </g>
          </g>

          {/* Animated Erythrocytes Moving Along True Anatomical Routes */}
          {showPulm &&
            [0, 0.5].map((off) => {
              const pVen = pathPoint(pulmonaryVenousRoute, phase + off);
              const pOxy = pathPoint(pulmonaryOxygenatedRoute, phase + off);
              return (
                <React.Fragment key={`pulm-rbc-${off}`}>
                  <circle cx={pVen.x} cy={pVen.y} r="4.2" fill="#60a5fa" stroke="#ffffff" strokeWidth="1.2" />
                  <circle cx={pOxy.x} cy={pOxy.y} r="4.2" fill="#f87171" stroke="#ffffff" strokeWidth="1.2" />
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
                  <circle cx={pArt.x} cy={pArt.y} r="4.4" fill="#ef4444" stroke="#ffffff" strokeWidth="1.2" />
                  <circle cx={pRet.x} cy={pRet.y} r="4.4" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.2" />
                  <circle cx={pHd.x} cy={pHd.y} r="3.4" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
                </React.Fragment>
              );
            })}

          {/* Right Side Clinical Physiology Panel */}
          <g transform="translate(330, 26)">
            <rect width="248" height="368" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="26" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Çift Dolaşım Anatomi Atlası', 'Double Circulation Atlas', 'اطلس گردش خون دوگانه', 'أطلس الدوران المزدوج')}
            </text>
            <text x="16" y="42" fill={mutedText} className="text-[10px]">
              {L(lang, 'Organlara tıklayarak inceleyin', 'Click any organ to inspect', 'برای بررسی روی اندام کلیک کنید', 'انقر على العضو للفحص')}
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
                {L(lang, '1. Küçük Kan Dolaşımı', '1. Pulmonary Circuit', '۱. گردش خون ششی', '1. الدورة الدموية الصغرى')}
              </text>
              <text x="12" y="38" fill={titleText} className="text-[10px] font-medium">
                {L(lang, 'Sağ Karıncık → Akciğer Atardamarı', 'Right Ventricle → Pulmonary Artery', 'بطن راست ← سرخرگ ریوی', 'البطين الأيمن ← الشريان الرئوي')}
              </text>
              <text x="12" y="54" fill={titleText} className="text-[10px] font-medium">
                {L(lang, '→ Alveol Kılcalları (CO₂↓ / O₂↑)', '→ Alveoli (CO₂ off / O₂ bound)', '← مویرگ ریه (تبادل گاز)', '← الأسناخ (تبادل الغازات)')}
              </text>
              <text x="12" y="70" fill={titleText} className="text-[10px] font-medium">
                {L(lang, '→ Akciğer Toplardamarı → Sol Kulakçık', '→ Pulmonary Veins → Left Atrium', '← سیاهرگ ریوی ← دهلیز چپ', '← الأوردة الرئوية ← الأذين الأيسر')}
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
                {L(lang, '2. Büyük Kan Dolaşımı', '2. Systemic Circuit', '۲. گردش خون عمومی', '2. الدورة الدموية الكبرى')}
              </text>
              <text x="12" y="38" fill={titleText} className="text-[10px] font-medium">
                {L(lang, 'Sol Karıncık → Aort Kavsi & İnen Aort', 'Left Ventricle → Aortic Arch & Trunk', 'بطن چپ ← قوس آئورت', 'البطين الأيسر ← الأبهر')}
              </text>
              <text x="12" y="54" fill={titleText} className="text-[10px] font-medium">
                {L(lang, '→ Organ & Doku Kılcalları (O₂→Hücre)', '→ Systemic Capillaries (O₂→Cells)', '← مویرگ بافت‌ها (تحویل O₂)', '← الشعيرات النسيجية (إمداد O₂)')}
              </text>
              <text x="12" y="70" fill={titleText} className="text-[10px] font-medium">
                {L(lang, '→ Üst/Alt Ana Toplardamar → Sağ Kulakçık', '→ Vena Cava → Right Atrium', '← بزرگ‌سیاهرگ ← دهلیز راست', '← الوريدان الأجوفان ← الأذين الأيمن')}
              </text>
              <text x="12" y="88" fill={mutedText} className="text-[9.5px] font-mono">
                120/80 mmHg · ~5.2 L/dk
              </text>
            </g>

            {/* Legend */}
            <g transform="translate(14, 288)">
              <circle cx="10" cy="14" r="5" fill="#ef4444" />
              <text x="22" y="17" fill={titleText} className="text-[10px]">
                {L(lang, 'Oksijenli Arteriyel Kan (O₂ Zengin)', 'Oxygenated Arterial Blood', 'خون اکسیژن‌دار (O₂)', 'دم مؤكسج (غني بـ O₂)')}
              </text>
              <circle cx="10" cy="36" r="5" fill="#3b82f6" />
              <text x="22" y="39" fill={titleText} className="text-[10px]">
                {L(lang, 'Oksijensiz Venöz Kan (CO₂ Zengin)', 'Deoxygenated Venous Blood', 'خون کم‌اکسیژن (CO₂)', 'دم غير مؤكسج (غني بـ CO₂)')}
              </text>
              <circle cx="10" cy="58" r="5" fill="#a855f7" />
              <text x="22" y="61" fill={titleText} className="text-[10px]">
                {L(lang, 'Kılcal Damar Gaz / Besin Değişimi', 'Capillary Gas & Nutrient Exchange', 'تبادل مویرگی گاز و غذا', 'تبادل الغازات والمغذيات')}
              </text>
            </g>
          </g>

          {/* Optional Callout Labels on Anatomy */}
          {showAnnotations && (
            <g className="text-[10px] font-semibold">
              <text x="112" y="138" textAnchor="end" fill="#38bdf8">
                {L(lang, 'Sağ Akciğer', 'R. Lung', 'ریه راست', 'الرئة اليمنى')}
              </text>
              <text x="278" y="138" textAnchor="start" fill="#fb7185">
                {L(lang, 'Sol Akciğer', 'L. Lung', 'ریه چپ', 'الرئة اليسرى')}
              </text>
              <text x="122" y="176" textAnchor="end" fill="#60a5fa">
                {L(lang, 'Sağ Kalp', 'R. Heart', 'قلب راست', 'القلب الأيمن')}
              </text>
              <text x="268" y="176" textAnchor="start" fill="#f87171">
                {L(lang, 'Sol Kalp / Aort', 'L. Heart / Aorta', 'قلب چپ / آئورت', 'القلب الأيسر')}
              </text>
              <text x="255" y="250" textAnchor="start" fill="#a5b4fc">
                {L(lang, 'Sistemik Kılcallar', 'Systemic Beds', 'مویرگ‌های بدن', 'الشعيرات الجهازية')}
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'respiration': {
      const expand = 0.92 + (Math.sin(phase * Math.PI * 2 - Math.PI / 2) + 1) * 0.085;
      const diaphragmY = 196 + Math.sin(phase * Math.PI * 2 - Math.PI / 2) * 11;
      const airY = 58 + ((phase * 95) % 95);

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

          {/* Expanding Lungs */}
          <g transform={`translate(195, 158) scale(${expand}) translate(-195, -158)`}>
            <path
              d="M 184 116 C 148 116, 134 152, 144 190 C 154 202, 180 198, 186 184 Z"
              fill="rgba(14, 165, 233, 0.36)"
              stroke="#38bdf8"
              strokeWidth="1.8"
            />
            <path
              d="M 206 116 C 242 116, 256 152, 246 190 C 236 202, 210 198, 204 184 Z"
              fill="rgba(14, 165, 233, 0.36)"
              stroke="#38bdf8"
              strokeWidth="1.8"
            />
          </g>

          {/* Diaphragm Dome */}
          <g {...clickableProps('diaphragm', 'Diyafram Kası')}>
            <path
              d={`M 140 ${diaphragmY + 6} Q 195 ${diaphragmY - 14} 250 ${diaphragmY + 6}`}
              fill="none"
              stroke={organStroke('diaphragm', '#f43f5e')}
              strokeWidth="8"
              strokeLinecap="round"
            />
          </g>

          {/* Air stream particles */}
          <circle cx="195" cy={airY} r="4" fill="#38bdf8" />
          <circle cx="195" cy={airY + 12} r="3" fill="#bae6fd" />

          {/* Alveolar Micro-Exchange Inset Panel */}
          <g {...clickableProps('alveoli', 'Alveoller')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('alveoli') ? '#f59e0b' : panelBorder} strokeWidth={isSel('alveoli') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Alveol Gaz Değişim Laboratuvarı', 'Alveolar Gas Exchange', 'آزمایشگاه تبادل گاز آلوئولی', 'مختبر تبادل الغازات السنخي')}
            </text>
            <circle cx="124" cy="148" r="66" fill="rgba(56, 189, 248, 0.14)" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="124" y="112" textAnchor="middle" fill="#38bdf8" className="text-[11px] font-semibold">
              {L(lang, 'Alveol Boşluğu', 'Alveolar Lumen', 'فضای کیسه هوایی', 'تجويف السنخ')}
            </text>
            {/* Capillary wrapping alveolus */}
            <path d="M 40 228 Q 124 252 208 228" fill="none" stroke="url(#capGrad)" strokeWidth="14" strokeLinecap="round" />
            {/* O2 diffusing downward & CO2 diffusing upward */}
            <circle cx="104" cy={148 + ((phase * 76) % 76)} r="5" fill="#38bdf8" />
            <circle cx="144" cy={224 - ((phase * 76) % 76)} r="5" fill="#f43f5e" />
            <text x="90" y="182" fill="#38bdf8" className="text-[10px] font-mono">O₂ ↓</text>
            <text x="154" y="182" fill="#fb7185" className="text-[10px] font-mono">CO₂ ↑</text>

            <g transform="translate(16, 272)">
              <text x="0" y="14" fill={titleText} className="text-[10.5px] font-semibold">
                {L(lang, 'Solunum Zarı: ~0.5 µm difüzyon bariyeri', 'Blood-Air Barrier: ~0.5 µm', 'غشای تنفسی: ۰.۵ میکرومتر', 'الحاجز التنفسي: ~0.5 ميكرومتر')}
              </text>
              <text x="0" y="34" fill={mutedText} className="text-[10px]">
                {L(lang, 'Tip II Pnömosit: Sürfaktan salgılayarak çökmeyi önler', 'Type II Pneumocyte secretes surfactant', 'پنوموسیت نوع II ترشح‌کننده سورفاکتانت', 'خلايا النوع الثاني تفرز الفاعل بالسطح')}
              </text>
              <text x="0" y="54" fill={mutedText} className="text-[10px] font-mono">
                ~75 m² · 12–16 / dk
              </text>
            </g>
          </g>

          {showAnnotations && (
            <g className="text-[10px] font-semibold">
              <text x="120" y="96" textAnchor="end" fill="#06b6d4">{L(lang, 'Trake', 'Trachea', 'نای', 'القصبة الهوائية')}</text>
              <text x="120" y="206" textAnchor="end" fill="#f43f5e">{L(lang, 'Diyafram', 'Diaphragm', 'دیافراگم', 'الحجاب الحاجز')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'digestion': {
      const bolusT = phase;
      const bx = bolusT < 0.3 ? 195 : bolusT < 0.6 ? 210 : 195 + Math.sin(bolusT * 28) * 26;
      const by = 68 + bolusT * 205;

      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Oral & Esophagus */}
          <path d="M 195 62 L 195 178" fill="none" stroke="#d97706" strokeWidth="8" strokeLinecap="round" />

          {/* Liver & Pancreas */}
          <g {...clickableProps('liver-pancreas', 'Karaciğer ve Pankreas')}>
            <path
              d="M 150 184 L 204 186 L 188 214 L 148 206 Z"
              fill="rgba(185, 28, 28, 0.85)"
              stroke={organStroke('liver-pancreas', '#fca5a5')}
              strokeWidth={organStrokeW('liver-pancreas')}
            />
            <path
              d="M 186 218 L 228 212 L 224 224 L 184 226 Z"
              fill="rgba(234, 179, 8, 0.85)"
              stroke={organStroke('liver-pancreas', '#fef08a')}
              strokeWidth="1.2"
            />
          </g>

          {/* Stomach */}
          <g {...clickableProps('stomach', 'Mide')}>
            <path
              d="M 198 178 C 228 178, 236 216, 206 222 C 188 225, 184 202, 195 178 Z"
              fill="rgba(217, 119, 6, 0.85)"
              stroke={organStroke('stomach', '#fcd34d')}
              strokeWidth={organStrokeW('stomach')}
            />
          </g>

          {/* Small & Large Intestine */}
          <g {...clickableProps('small-intestine', 'İnce Bağırsak (Villuslar)')}>
            <path
              d="M 196 226 C 166 232, 226 242, 172 252 C 164 260, 224 268, 182 278"
              fill="none"
              stroke={organStroke('small-intestine', '#eab308')}
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M 156 284 L 154 236 L 234 236 L 234 284 L 195 294"
              fill="none"
              stroke="#9a3412"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
          </g>

          <circle cx={bx} cy={by} r="5.5" fill="#4ade80" stroke="#ffffff" strokeWidth="1.5" />

          {/* Villus Micro-Absorption Panel */}
          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Enzimatik Sindirim & Villus Emilimi', 'Enzymatic Digestion & Villus', 'گوارش و جذب پرزی', 'الهضم والامتصاص عبر الخملات')}
            </text>
            {/* Villus Finger Projection */}
            <path d="M 52 246 L 82 106 Q 124 72 166 106 L 196 246" fill="rgba(234, 179, 8, 0.14)" stroke="#eab308" strokeWidth="3" />
            {/* Capillary loop + Lacteal inside villus */}
            <path d="M 102 244 L 106 124 Q 124 106 142 124 L 146 244" fill="none" stroke="url(#capGrad)" strokeWidth="6" />
            <line x1="124" y1="122" x2="124" y2="244" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
            <circle cx="96" cy={118 + ((phase * 95) % 95)} r="4.5" fill="#38bdf8" />
            <circle cx="152" cy={118 + ((phase * 95) % 95)} r="4.5" fill="#4ade80" />
            <text x="16" y="284" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Glikoz & Amino Asit → Kan Kılcalı', 'Glucose & Amino Acids → Capillaries', 'قند و آمینواسید ← مویرگ خون', 'الغلوكوز والأحماض ← الشعيرات')}
            </text>
            <text x="16" y="304" fill="#10b981" className="text-[10.5px] font-semibold">
              {L(lang, 'Yağ Asitleri (Şilomikron) → Lenf Lakteali', 'Lipids (Chylomicrons) → Lacteal', 'چربی‌ها ← رگ لنفی لاکتئال', 'الدهون ← الوعاء اللمفي')}
            </text>
            <text x="16" y="328" fill={mutedText} className="text-[10px] font-mono">
              pH 1.5–2.0 (Mide) → ~250 m² (Bağırsak)
            </text>
          </g>

          {showAnnotations && (
            <g className="text-[10px] font-semibold">
              <text x="128" y="198" textAnchor="end" fill="#fca5a5">{L(lang, 'Karaciğer', 'Liver', 'کبد', 'الكبد')}</text>
              <text x="260" y="198" textAnchor="start" fill="#fcd34d">{L(lang, 'Mide', 'Stomach', 'معده', 'المعدة')}</text>
              <text x="260" y="256" textAnchor="start" fill="#facc15">{L(lang, 'İnce Bağırsak', 'Small Intestine', 'روده باریک', 'الأمعاء الدقيقة')}</text>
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

          {/* Brain */}
          <g {...clickableProps('brain', 'Beyin')}>
            <ellipse
              cx="195"
              cy="46"
              rx="22"
              ry="17"
              fill="rgba(139, 92, 246, 0.8)"
              stroke={organStroke('brain', '#ddd6fe')}
              strokeWidth={organStrokeW('brain')}
            />
            <path d="M 182 42 Q 195 36 208 42 M 180 50 Q 195 45 210 50" fill="none" stroke="#ede9fe" strokeWidth="1.3" />
          </g>

          {/* Spinal Cord & Peripheral Nerves */}
          <g {...clickableProps('spinal-cord', 'Omurilik')}>
            <line
              x1="195"
              y1="63"
              x2="195"
              y2="248"
              stroke={organStroke('spinal-cord', '#a78bfa')}
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Brachial, intercostal, sciatic peripheral nerves */}
            <path d="M 195 114 L 136 130 L 114 218 M 195 114 L 254 130 L 276 218" fill="none" stroke="#c4b5fd" strokeWidth="2" />
            <path d="M 195 246 L 170 296 L 160 382 M 195 246 L 220 296 L 230 382" fill="none" stroke="#c4b5fd" strokeWidth="2.2" />
          </g>

          {/* Descending nerve impulse */}
          <circle cx="195" cy={descY} r="5.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />

          {/* Myelinated Neuron & Saltatory Conduction Zoom */}
          <g {...clickableProps('neuron-synapse', 'Miyelinli Nöron ve Sinaps')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('neuron-synapse') ? '#f59e0b' : panelBorder} strokeWidth={isSel('neuron-synapse') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Sıçramalı Aksiyon Potansiyeli', 'Saltatory Action Potential', 'هدایت جهشی پتانسیل عمل', 'التوصيل القافز للسيال العصبي')}
            </text>
            {/* Soma */}
            <circle cx="46" cy="148" r="22" fill="#7c3aed" stroke="#ddd6fe" strokeWidth="1.8" />
            {/* Axon */}
            <line x1="68" y1="148" x2="210" y2="148" stroke="#a78bfa" strokeWidth="5" />
            {/* Myelin Sheaths */}
            {[82, 122, 162].map((mx) => (
              <rect key={mx} x={mx} y="136" width="30" height="24" rx="8" fill="#6366f1" stroke="#c7d2fe" strokeWidth="1.2" />
            ))}
            {/* Synapse Terminal */}
            <circle cx="218" cy="148" r="14" fill="#c026d3" />
            <circle cx={spikeX} cy="148" r="9" fill="#facc15" opacity="0.92" />
            <text x="16" y="218" fill="#facc15" className="text-[11px] font-mono">
              -70 mV → +30 mV (Na⁺/K⁺)
            </text>
            <text x="16" y="242" fill={titleText} className="text-[10.5px]">
              {L(lang, 'Ranvier boğumlarından sıçramalı iletim', 'Jumps across nodes of Ranvier', 'جهش از گره‌های رانویه', 'يقفز عبر عقد رانفييه')}
            </text>
            <text x="16" y="264" fill={mutedText} className="text-[10px] font-mono">
              {L(lang, 'Azami iletim hızı: ~120 m/s', 'Peak velocity: ~120 m/s', 'سرعت: ~۱۲۰ متر/ثانیه', 'السرعة القصوى: ~120 م/ث')}
            </text>
          </g>

          {showAnnotations && (
            <g className="text-[10px] font-semibold">
              <text x="162" y="48" textAnchor="end" fill="#ddd6fe">{L(lang, 'Beyin', 'Brain', 'مغز', 'الدماغ')}</text>
              <text x="162" y="168" textAnchor="end" fill="#c4b5fd">{L(lang, 'Omurilik', 'Spinal Cord', 'نخاع', 'النخاع')}</text>
            </g>
          )}
        </svg>
      );
    }

    case 'muscle-contraction': {
      const pull = (Math.sin(phase * Math.PI * 2) + 1) * 14;
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Anterior Skeletal Muscle Groups */}
          <g {...clickableProps('skeletal-muscle', 'İskelet Kasları')}>
            {/* Pectorals */}
            <path d="M 152 124 Q 175 118 193 130 L 193 156 Q 170 158 152 146 Z" fill="rgba(225, 29, 72, 0.78)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth={organStrokeW('skeletal-muscle')} />
            <path d="M 238 124 Q 215 118 197 130 L 197 156 Q 220 158 238 146 Z" fill="rgba(225, 29, 72, 0.78)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth={organStrokeW('skeletal-muscle')} />
            {/* Biceps */}
            <ellipse cx="132" cy="166" rx="10" ry="26" transform="rotate(14 132 166)" fill="rgba(225, 29, 72, 0.85)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth="1.4" />
            <ellipse cx="258" cy="166" rx="10" ry="26" transform="rotate(-14 258 166)" fill="rgba(225, 29, 72, 0.85)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth="1.4" />
            {/* Rectus Abdominis */}
            <rect x="176" y="164" width="38" height="82" rx="10" fill="rgba(225, 29, 72, 0.65)" stroke="#fda4af" strokeWidth="1.2" />
            {/* Quadriceps */}
            <ellipse cx="164" cy="322" rx="13" ry="38" fill="rgba(225, 29, 72, 0.82)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth="1.4" />
            <ellipse cx="226" cy="322" rx="13" ry="38" fill="rgba(225, 29, 72, 0.82)" stroke={organStroke('skeletal-muscle', '#fda4af')} strokeWidth="1.4" />
          </g>

          {/* Sarcomere Sliding Filament Inset */}
          <g {...clickableProps('sarcomere', 'Sarkomer (Aktin & Miyozin)')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('sarcomere') ? '#f59e0b' : panelBorder} strokeWidth={isSel('sarcomere') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Sarkomer: Kayan İplikçikler', 'Sarcomere: Sliding Filaments', 'سارکومر: رشته‌های لغزنده', 'القطعة العضلية: الخيوط المنزلقة')}
            </text>
            <line x1={40 + pull} y1="86" x2={40 + pull} y2="214" stroke="#38bdf8" strokeWidth="6" />
            <line x1={208 - pull} y1="86" x2={208 - pull} y2="214" stroke="#38bdf8" strokeWidth="6" />
            {[102, 134, 166, 198].map((y) => (
              <React.Fragment key={y}>
                <line x1={44 + pull} y1={y} x2={106 + pull} y2={y} stroke="#4ade80" strokeWidth="4" />
                <line x1={204 - pull} y1={y} x2={142 - pull} y2={y} stroke="#4ade80" strokeWidth="4" />
              </React.Fragment>
            ))}
            {[118, 150, 182].map((y) => (
              <line key={y} x1="84" y1={y} x2="164" y2={y} stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
            ))}
            <text x="16" y="266" fill="#4ade80" className="text-[10.5px] font-semibold">
              {L(lang, 'Aktin (İnce) + Miyozin (Kalın)', 'Actin (Thin) + Myosin (Thick)', 'اکتین (نازک) + میوزین (ضخیم)', 'أكتين (رفيع) + ميوسين (سميك)')}
            </text>
            <text x="16" y="288" fill={mutedText} className="text-[10px]">
              {L(lang, 'Ca²⁺ + ATP hidrolizi Z çizgilerini yaklaştırır', 'Ca²⁺ + ATP pulls Z-discs inward', 'کلسیم و ATP خطوط Z را به هم نزدیک می‌کنند', 'الكالسيوم وATP يقربان خطي Z')}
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
          <g {...clickableProps('osteon', 'Sıkı Kemik ve Osteonlar')} fill="none" stroke={organStroke('osteon', '#e2e8f0')} strokeLinecap="round">
            <circle cx="195" cy="48" r="18" strokeWidth="2.5" fill="rgba(226, 232, 240, 0.16)" />
            <line x1="195" y1="68" x2="195" y2="255" strokeWidth="6" strokeDasharray="6 3" />
            {[122, 136, 150, 164, 178].map((y) => (
              <path key={y} d={`M 164 ${y} Q 195 ${y - 6} 226 ${y}`} strokeWidth="3" />
            ))}
            {/* Pelvis */}
            <path d="M 160 250 Q 195 270 230 250" strokeWidth="7" />
            {/* Humerus & Radius */}
            <line x1="148" y1="118" x2="118" y2="216" strokeWidth="4.5" />
            <line x1="242" y1="118" x2="272" y2="216" strokeWidth="4.5" />
            {/* Femurs */}
            <line x1="168" y1="262" x2="160" y2="380" strokeWidth="6.5" />
            <line x1="222" y1="262" x2="230" y2="380" strokeWidth="6.5" />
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
              {L(lang, 'Osteon & Sinovyal Eklem Kaldıracı', 'Cortical Bone & Joint Lever', 'استخوان متراکم و مفصل', 'العظم الكثيف والمفصل الزليلي')}
            </text>
            <rect x="42" y="138" width="90" height="22" rx="11" fill="#e2e8f0" />
            <rect x="54" y="145" width="66" height="8" rx="4" fill="#dc2626" />
            <circle cx="136" cy="149" r="14" fill="#0ea5e9" />
            <g transform={`translate(136, 149) rotate(${bend})`}>
              <rect x="0" y="-9" width="84" height="18" rx="9" fill="#cbd5e1" />
            </g>
            <text x="16" y="246" fill="#f87171" className="text-[10.5px] font-semibold">
              {L(lang, 'Kırmızı İlik: ~2 milyon alyuvar/sn', 'Red Marrow: ~2M RBC/sec', 'مغز قرمز: ۲ میلیون گلبول/ثانیه', 'النخاع الأحمر: مليونا كرية/ث')}
            </text>
            <text x="16" y="270" fill={mutedText} className="text-[10px]">
              {L(lang, 'Havers kanalları + hidroksiapatit matriks', 'Haversian osteons + hydroxyapatite', 'استئون‌ها و هیدروکسی‌آپاتیت', 'قنوات هافرس ومصفوفة كلسية')}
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
            <circle cx="195" cy="54" r="11" fill="#9333ea" stroke={organStroke('pituitary-hypothalamus', '#e9d5ff')} strokeWidth={organStrokeW('pituitary-hypothalamus')} />
          </g>
          {/* Thyroid */}
          <path d="M 183 96 Q 195 104 207 96 Q 204 108 195 106 Q 186 108 183 96 Z" fill="#f59e0b" />
          {/* Adrenals */}
          <path d="M 172 214 L 182 214 L 177 204 Z M 208 214 L 218 214 L 213 204 Z" fill="#ec4899" />
          {/* Pancreas Islets */}
          <g {...clickableProps('pancreas-islets', 'Pankreas Langerhans Adacıkları')}>
            <rect
              x="178"
              y="206"
              width="44"
              height="14"
              rx="7"
              fill="#0d9488"
              stroke={organStroke('pancreas-islets', '#99f6e4')}
              strokeWidth={organStrokeW('pancreas-islets')}
            />
          </g>

          {/* Hormone Pulse along Bloodstream */}
          <line x1="195" y1="65" x2="195" y2="206" stroke="#c084fc" strokeWidth="2.5" strokeDasharray="6 4" strokeDashoffset={-phase * 48} />

          {/* Negative Feedback Diagram Panel */}
          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Negatif Geri Bildirim Döngüsü', 'Hormonal Negative Feedback', 'چرخه بازخورد منفی هورمونی', 'حلقة التغذية الراجعة السلبية')}
            </text>
            <path d="M 124 78 L 200 206 L 48 206 Z" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="7 5" strokeDashoffset={-phase * 64} />
            <circle cx="124" cy="78" r="24" fill="#7e22ce" />
            <text x="124" y="82" textAnchor="middle" fill="#ffffff" className="text-[10px] font-semibold">
              {L(lang, 'Hipofiz', 'Pituitary', 'هیپوفیز', 'النخامية')}
            </text>
            <circle cx="200" cy="206" r="24" fill="#d97706" />
            <text x="200" y="210" textAnchor="middle" fill="#ffffff" className="text-[10px] font-semibold">
              {L(lang, 'Tiroid', 'Thyroid', 'تیروئید', 'الدرقية')}
            </text>
            <circle cx="48" cy="206" r="24" fill="#0f766e" />
            <text x="48" y="210" textAnchor="middle" fill="#ffffff" className="text-[10px] font-semibold">
              {L(lang, 'Pankreas', 'Pancreas', 'لوزالمعده', 'البنكرياس')}
            </text>
            <circle
              cx={124 + Math.cos(phase * Math.PI * 2 - Math.PI / 2) * 66}
              cy={158 + Math.sin(phase * Math.PI * 2 - Math.PI / 2) * 52}
              r="6"
              fill="#f472b6"
            />
            <text x="16" y="274" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'İnsülin (β) ↔ Glukagon (α) Glikoz Dengesi', 'Insulin ↔ Glucagon Clamp', 'انسولین و گلوکاگون: تعادل قند', 'الإنسولين والغلوكاغون')}
            </text>
            <text x="16" y="294" fill={mutedText} className="text-[10px] font-mono">
              70–99 mg/dL (~5.0 mmol/L)
            </text>
          </g>
        </svg>
      );
    }

    case 'excretory-nephron': {
      const filtX = 48 + phase * 168;
      return (
        <svg viewBox="0 0 600 420" className="w-full h-full select-none">
          {renderGridBg()}
          <HumanBodySilhouette cx={195} showRibs={false} isDark={isDark} />

          {/* Bilateral Kidneys + Ureters + Bladder */}
          <g {...clickableProps('nephron-glomerulus', 'Nefron ve Böbrek')}>
            <path d="M 164 206 C 148 206, 146 238, 164 238 C 174 238, 174 224, 168 222 Z" fill="#be123c" stroke={organStroke('nephron-glomerulus', '#fda4af')} strokeWidth={organStrokeW('nephron-glomerulus')} />
            <path d="M 226 206 C 242 206, 244 238, 226 238 C 216 238, 216 224, 222 222 Z" fill="#be123c" stroke={organStroke('nephron-glomerulus', '#fda4af')} strokeWidth={organStrokeW('nephron-glomerulus')} />
          </g>
          <path d="M 168 232 L 188 292 M 222 232 L 202 292" fill="none" stroke="#eab308" strokeWidth="3" />
          <ellipse cx="195" cy="300" rx="16" ry="12" fill="#d97706" stroke="#fde68a" strokeWidth="1.2" />

          {/* Nephron Micro-Lab Inset */}
          <g {...clickableProps('henle-collecting', 'Henle Kulpu ve Toplama Kanalı')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('henle-collecting') ? '#f59e0b' : panelBorder} strokeWidth={isSel('henle-collecting') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Nefron Ultrafiltrasyon & Geri Emilim', 'Nephron Filtration & Loop of Henle', 'نفرون: تصفیه و بازجذب', 'النفرون والترشيح')}
            </text>
            <circle cx="46" cy="116" r="18" fill="#be123c" stroke="#fda4af" strokeWidth="2" />
            <path d="M 64 116 L 106 116 L 122 224 L 154 224 L 170 116 L 216 116 L 216 230" fill="none" stroke="#eab308" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={Math.min(filtX, 216)} cy={filtX > 110 && filtX < 164 ? 224 : 116} r="5.5" fill="#fef08a" />
            <text x="16" y="274" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, '180 L Süzüntü → %99 Geri Emilim → 1.5 L İdrar', '180 L Filtrate → 99% Reabsorbed', '۱۸۰ لیتر تراوش ← ۱.۵ لیتر ادرار', '180 لتر مرشح ← 1.5 لتر بول')}
            </text>
            <text x="16" y="294" fill={mutedText} className="text-[10px]">
              {L(lang, 'ADH akuaporinleri su dengesini ayarlar', 'ADH aquaporins tune urine concentration', 'تنظیم آب توسط هورمون ADH', 'ضبط الماء عبر ADH')}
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
            <path d="M 183 272 L 207 272 L 199 294 L 191 294 Z" fill="#db2777" stroke={organStroke('uterus', '#fbcfe8')} strokeWidth={organStrokeW('uterus')} />
          </g>
          <g {...clickableProps('gonads', 'Gonadlar')}>
            <circle cx="174" cy="278" r="8" fill="#a855f7" stroke={organStroke('gonads', '#e9d5ff')} strokeWidth={organStrokeW('gonads')} />
            <circle cx="216" cy="278" r="8" fill="#a855f7" stroke={organStroke('gonads', '#e9d5ff')} strokeWidth={organStrokeW('gonads')} />
          </g>

          {/* Meiosis 2n -> n Diagram */}
          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Mayoz Bölünme: 2n (46) → n (23)', 'Meiosis: 2n (46) → n (23)', 'تقسیم میوز: ۲n به n', 'الانقسام المنصف: 2n إلى n')}
            </text>
            <circle cx={124 - split} cy="154" r="38" fill="rgba(219, 39, 119, 0.25)" stroke="#ec4899" strokeWidth="2.5" />
            <circle cx={124 + split} cy="154" r="38" fill="rgba(99, 102, 241, 0.25)" stroke="#818cf8" strokeWidth="2.5" />
            <circle cx={124 - split} cy="154" r="7" fill="#f472b6" />
            <circle cx={124 + split} cy="154" r="7" fill="#818cf8" />
            <text x="16" y="264" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Krossing-Over ile genetik çeşitlilik sağlanır', 'Crossing-over drives genetic diversity', 'کراسینگ‌اور تنوع ژنتیکی می‌آفریند', 'العبور الوراثي يولد التنوع')}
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
            <ellipse cx="195" cy="120" rx="12" ry="10" fill="#10b981" stroke={organStroke('lymphocytes', '#a7f3d0')} strokeWidth={organStrokeW('lymphocytes')} />
            <ellipse cx="222" cy="198" rx="11" ry="14" fill="#059669" stroke={organStroke('lymphocytes', '#a7f3d0')} strokeWidth="1.5" />
            {[102, 134, 260].map((y, idx) => (
              <circle key={idx} cx={idx === 1 ? 154 : 185} cy={y} r="4.5" fill="#34d399" />
            ))}
          </g>

          {/* Macrophage Phagocytosis Micro-Lab */}
          <g {...clickableProps('macrophage', 'Makrofajlar ve Nötrofiller')} transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={isSel('macrophage') ? '#f59e0b' : panelBorder} strokeWidth={isSel('macrophage') ? 2.5 : 1.2} />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Fagositoz & Antijen Sunumu', 'Phagocytosis & MHC Presentation', 'فاگوسیتوز و عرضه آنتی‌ژن', 'البلعمة وعرض المستضد')}
            </text>
            <path
              d={`M 98 112 C 60 112, 48 158, 70 188 C 94 218, 144 206, 152 174 C ${156 - engulf * 22} 160, ${156 - engulf * 22} 140, 146 126 Z`}
              fill="rgba(16, 185, 129, 0.72)"
              stroke="#6ee7b7"
              strokeWidth="2"
            />
            <circle cx="92" cy="160" r="14" fill="#064e3b" />
            <g transform={`translate(${agX}, 152)`}>
              <circle r="13" fill="#e11d48" opacity={1 - engulf * 0.55} />
              <text x="0" y="4" textAnchor="middle" fill="#ffffff" className="text-[10px] font-bold">Ag</text>
            </g>
            <text x="16" y="264" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Makrofaj fagositozu → MHC-II → B/T Lenfosit', 'Macrophage → MHC-II → B/T Cells', 'ماکروفاژ ← فعال‌سازی لنفوسیت B و T', 'البلعمة ← تنشيط الخلايا B وT')}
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
              <circle key={idx} cx={nx} cy={ny} r="5.5" fill="#059669" stroke={organStroke('lymph-nodes', '#a7f3d0')} strokeWidth={organStrokeW('lymph-nodes')} />
            ))}
            <ellipse cx="224" cy="196" rx="10" ry="14" fill="#0d9488" stroke="#99f6e4" strokeWidth="1.5" />
          </g>

          <g transform="translate(330, 32)">
            <rect width="248" height="356" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
            <text x="16" y="28" fill={titleText} className="text-[12px] font-bold">
              {L(lang, 'Tek Yönlü Lenf Drenajı', 'Unidirectional Lymphatic Flow', 'جریان یک‌طرفه لنف', 'التصريف اللمفي أحادي الاتجاه')}
            </text>
            <path d="M 32 230 L 96 170 L 160 170 L 216 112" fill="none" stroke="#10b981" strokeWidth="8" strokeDasharray="10 6" strokeDashoffset={-phase * 64} />
            <circle cx="96" cy="170" r="18" fill="#047857" />
            <circle cx="160" cy="170" r="18" fill="#0f766e" />
            <circle cx={32 + phase * 184} cy={230 - phase * 118} r="5.5" fill="#a7f3d0" />
            <text x="16" y="274" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Doku Sıvısı → Lenf Düğümü → Göğüs Kanalı', 'Interstitial → Node → Thoracic Duct', 'مایع بافتی ← گره لنفی ← مجرای سینه‌ای', 'السائل الخلالي ← العقدة ← القناة الصدرية')}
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
              {L(lang, 'Deri Katmanları & Termoregülasyon', 'Skin Layers & Thermoregulation', 'لایه‌های پوست و تنظیم دما', 'طبقات الجلد وتنظيم الحرارة')}
            </text>
            <g {...clickableProps('epidermis-dermis', 'Epidermis ve Dermis')}>
              <rect x="24" y="136" width="200" height="32" rx="6" fill="rgba(217, 119, 6, 0.8)" stroke={organStroke('epidermis-dermis', '#fcd34d')} strokeWidth={organStrokeW('epidermis-dermis')} />
              <rect x="24" y="170" width="200" height="72" rx="6" fill="rgba(159, 18, 57, 0.72)" stroke={organStroke('epidermis-dermis', '#fda4af')} strokeWidth="1.5" />
            </g>
            <g {...clickableProps('sweat-glands', 'Ter Bezleri ve Reseptörler')}>
              <path d="M 124 136 L 124 214 C 138 232, 108 236, 124 214" fill="none" stroke={organStroke('sweat-glands', '#38bdf8')} strokeWidth="5.5" />
            </g>
            <circle cx="124" cy={sweatY} r="5.5" fill="#7dd3fc" opacity={1 - phase * 0.7} />
            <text x="34" y="156" fill="#fef3c7" className="text-[10.5px] font-semibold">
              {L(lang, 'Epidermis (Melanin & D3)', 'Epidermis', 'اپیدرم', 'البشرة')}
            </text>
            <text x="34" y="210" fill="#ffe4e6" className="text-[10.5px] font-semibold">
              {L(lang, 'Dermis (Damarlar & Ter Bezi)', 'Dermis (Vessels & Glands)', 'درم', 'الأدمة')}
            </text>
            <text x="16" y="278" fill={titleText} className="text-[10.5px] font-semibold">
              {L(lang, 'Buharlaşmalı soğutma: ~1.8 m² yüzey', 'Evaporative cooling (~1.8 m²)', 'خنک‌سازی تبخیری پوست', 'التبريد بالتعرق (~1.8 م²)')}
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
      <rect width="600" height="420" rx="14" fill={bg} />
      <g stroke={grid} strokeWidth="0.75">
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
        <g opacity="0.62">
          <path d="M 152 124 Q 175 118 193 130 L 193 156 Q 170 158 152 146 Z" fill="#e11d48" />
          <path d="M 238 124 Q 215 118 197 130 L 197 156 Q 220 158 238 146 Z" fill="#e11d48" />
          <ellipse cx="132" cy="166" rx="9" ry="25" transform="rotate(14 132 166)" fill="#be123c" />
          <ellipse cx="258" cy="166" rx="9" ry="25" transform="rotate(-14 258 166)" fill="#be123c" />
          <ellipse cx="164" cy="322" rx="12" ry="36" fill="#be123c" />
          <ellipse cx="226" cy="322" rx="12" ry="36" fill="#be123c" />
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
              fill="rgba(185, 28, 28, 0.86)"
              stroke={strokeFor('liver', '#fca5a5')}
              strokeWidth={strokeWidthFor('liver')}
            />
          </g>
          <g {...clickProps('stomach', 'Stomach')}>
            <path
              d="M 198 178 C 228 178, 236 216, 206 222 C 188 225, 184 202, 195 178 Z"
              fill="rgba(217, 119, 6, 0.88)"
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
            fill="rgba(56, 189, 248, 0.38)"
            stroke={strokeFor('lungs', '#38bdf8')}
            strokeWidth={strokeWidthFor('lungs', 1.8)}
          />
          <path
            d="M 212 116 C 242 116, 252 144, 248 182 C 244 196, 222 194, 214 178 Z"
            fill="rgba(56, 189, 248, 0.38)"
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
              fill="#dc2626"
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
              fill="rgba(139, 92, 246, 0.88)"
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
            <path d="M 165 206 C 152 206, 150 232, 165 232 C 172 232, 172 214, 168 212 Z" fill="#be123c" stroke={strokeFor('kidneys', '#fda4af')} strokeWidth={strokeWidthFor('kidneys')} />
            <path d="M 225 206 C 238 206, 240 232, 225 232 C 218 232, 218 214, 222 212 Z" fill="#be123c" stroke={strokeFor('kidneys', '#fda4af')} strokeWidth={strokeWidthFor('kidneys')} />
          </g>
          <circle cx="176" cy="280" r="6" fill="#c084fc" />
          <circle cx="214" cy="280" r="6" fill="#c084fc" />
          <path d="M 186 274 L 204 274 L 198 292 L 192 292 Z" fill="#ec4899" />
        </g>
      )}

      {/* Callout Labels */}
      {showLabels && (
        <g className="text-[10px] font-semibold">
          {has('nervous') && <text x="155" y="48" textAnchor="end" fill="#c4b5fd">{L(lang, 'Beyin', 'Brain', 'مغز', 'الدماغ')}</text>}
          {has('respiratory') && <text x="128" y="148" textAnchor="end" fill="#38bdf8">{L(lang, 'Akciğer', 'Lungs', 'ریه', 'الرئة')}</text>}
          {has('circulatory') && <text x="256" y="164" textAnchor="start" fill="#f87171">{L(lang, 'Kalp', 'Heart', 'قلب', 'القلب')}</text>}
          {has('digestive') && <text x="132" y="200" textAnchor="end" fill="#fca5a5">{L(lang, 'Karaciğer', 'Liver', 'کبد', 'الكبد')}</text>}
          {has('digestive') && <text x="256" y="202" textAnchor="start" fill="#fbbf24">{L(lang, 'Mide', 'Stomach', 'معده', 'المعدة')}</text>}
          {has('reproductive') && <text x="256" y="226" textAnchor="start" fill="#fb7185">{L(lang, 'Böbrek', 'Kidneys', 'کلیه', 'الكلى')}</text>}
        </g>
      )}

      {/* Right Side Active Layers Summary Card */}
      <g transform="translate(330, 26)">
        <rect width="248" height="368" rx="14" fill={panelBg} stroke={panelBorder} strokeWidth="1.2" />
        <text x="16" y="28" fill={titleColor} className="text-[12px] font-bold">
          {L(lang, 'Katmanlı İnsan Anatomisi', 'Layered Human Anatomy', 'آناتومی لایه‌ای انسان', 'التشريح البشري متعدد الطبقات')}
        </text>
        <text x="16" y="46" fill={mutedColor} className="text-[10px]">
          {L(lang, `Aktif katman: ${activeLayers.length} / 9 · Organa tıklayın`, `Active layers: ${activeLayers.length} / 9 · Click organ`, `${activeLayers.length} از ۹ لایه فعال`, `الطبقات النشطة: ${activeLayers.length} / 9`)}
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
                {L(lang, item.tr, item.en, item.en, item.en)}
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

