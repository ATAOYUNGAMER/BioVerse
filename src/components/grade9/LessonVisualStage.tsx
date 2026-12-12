import React from 'react';
import type { LessonScene, LessonVisualPreset } from '../../types/grade9';

interface LessonVisualStageProps {
  scene: LessonScene;
  sceneIndex: number;
  sceneCount: number;
  isPlaying: boolean;
  progressPct: number;
  showSubtitles: boolean;
  listening: boolean;
}

const SCENE_KIND_LABEL: Record<LessonScene['kind'], { tr: string; color: string }> = {
  hook: { tr: 'Merak Uyandırma', color: '#f59e0b' },
  'daily-life': { tr: 'Günlük Yaşam', color: '#10b981' },
  core: { tr: 'Çekirdek Bilgi', color: '#3b82f6' },
  visual: { tr: 'Görsel Model', color: '#8b5cf6' },
  keywords: { tr: 'Anahtar Kavramlar', color: '#06b6d4' },
  connections: { tr: 'Bağlantılar', color: '#6366f1' },
  mistakes: { tr: 'Sık Hatalar', color: '#ef4444' },
  'exam-tips': { tr: 'Sınav İpucu', color: '#f97316' },
  'worked-example': { tr: 'Çözümlü Örnek', color: '#14b8a6' },
  summary: { tr: 'Özet', color: '#22c55e' },
};

const PRESET_ACCENT: Record<LessonVisualPreset, string> = {
  'timeline-milestones': '#0d9488',
  'scientific-method': '#2563eb',
  'ethics-integrity': '#4f46e5',
  'living-traits-virus': '#059669',
  'water-minerals': '#0284c7',
  carbohydrates: '#d97706',
  'lipids-bilayer': '#ca8a04',
  'proteins-vitamins': '#7c3aed',
  'nucleic-acids': '#2563eb',
  'food-reagents': '#dc2626',
  'enzyme-kinetics': '#0d9488',
  'cell-organelles': '#059669',
  'membrane-transport': '#0284c7',
  'taxonomy-domains': '#4338ca',
  'turkey-biodiversity': '#15803d',
};

const SceneGraphic: React.FC<{ preset: LessonVisualPreset; sceneIndex: number; isPlaying: boolean }> = ({
  preset,
  sceneIndex,
  isPlaying,
}) => {
  const pulseClass = isPlaying ? 'animate-pulse' : '';
  switch (preset) {
    case 'timeline-milestones':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          <line x1="50" y1="120" x2="590" y2="120" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
          {[
            { x: 80, yr: 'XV. yy', lbl: 'Akşemseddin' },
            { x: 185, yr: '1665', lbl: 'Hooke' },
            { x: 290, yr: '1674', lbl: 'Leeuwenhoek' },
            { x: 395, yr: '1864', lbl: 'Pasteur' },
            { x: 500, yr: '1953', lbl: 'Franklin / DNA' },
            { x: 575, yr: '2012', lbl: 'CRISPR' },
          ].map((n, idx) => {
            const active = idx === sceneIndex % 6;
            return (
              <g key={n.yr}>
                <circle
                  cx={n.x}
                  cy="120"
                  r={active ? 14 : 9}
                  fill={active ? '#10b981' : '#0f766e'}
                  className={active ? pulseClass : ''}
                />
                <text x={n.x} y="88" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">
                  {n.yr}
                </text>
                <text x={n.x} y="154" textAnchor="middle" fill="currentColor" opacity="0.85" fontSize="11">
                  {n.lbl}
                </text>
              </g>
            );
          })}
        </svg>
      );
    case 'scientific-method':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          {['Gözlem', 'Problem', 'Hipotez', 'Tahmin', 'Kontrollü Deney', 'Analiz'].map((step, i) => {
            const x = 42 + i * 96;
            const active = i === sceneIndex % 6;
            return (
              <g key={step}>
                <rect
                  x={x}
                  y="78"
                  width="82"
                  height="52"
                  rx="8"
                  fill={active ? '#2563eb' : 'none'}
                  fillOpacity={active ? 0.22 : 0}
                  stroke={active ? '#3b82f6' : 'currentColor'}
                  strokeOpacity={active ? 1 : 0.3}
                  strokeWidth="2"
                />
                <text x={x + 41} y="108" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">
                  {step}
                </text>
                {i < 5 && (
                  <path d={`M${x + 84} 104 L${x + 94} 104`} stroke="#3b82f6" strokeWidth="2.2" />
                )}
              </g>
            );
          })}
          <text x="320" y="168" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="12">
            Bağımsız Değişken (Neden) → Bağımlı Değişken (Ölçülen Sonuç) · Kontrol Grubu Sabit
          </text>
        </svg>
      );
    case 'water-minerals':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          <g transform="translate(170,110)">
            <circle cx="0" cy="0" r="24" fill="#ef4444" />
            <text x="0" y="5" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">O (δ-)</text>
            <line x1="-18" y1="15" x2="-46" y2="38" stroke="currentColor" strokeWidth="4" />
            <line x1="18" y1="15" x2="46" y2="38" stroke="currentColor" strokeWidth="4" />
            <circle cx="-54" cy="44" r="15" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
            <circle cx="54" cy="44" r="15" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
            <text x="-54" y="48" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">H⁺</text>
            <text x="54" y="48" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">H⁺</text>
            <text x="0" y="-36" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">104.5° Dipol H₂O</text>
          </g>
          <line x1="250" y1="110" x2="355" y2="110" stroke="#38bdf8" strokeDasharray="5 5" strokeWidth="3" className={pulseClass} />
          <text x="302" y="96" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="700">Hidrojen Bağı</text>
          <g transform="translate(450,55)">
            <rect x="0" y="0" width="140" height="110" rx="8" fill="#0284c7" fillOpacity="0.12" stroke="#0284c7" strokeWidth="1.5" />
            <text x="70" y="24" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">Kofaktör Mineraller</text>
            <text x="70" y="46" textAnchor="middle" fill="currentColor" fontSize="11">Fe²⁺ → Hemoglobin</text>
            <text x="70" y="66" textAnchor="middle" fill="currentColor" fontSize="11">Mg²⁺ → Klorofil</text>
            <text x="70" y="86" textAnchor="middle" fill="currentColor" fontSize="11">I⁻ → Tiroksin · Ca²⁺ → Kemik</text>
          </g>
        </svg>
      );
    case 'food-reagents':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          {[
            { name: 'Lugol', target: 'Nişasta', color: '#4338ca', x: 110 },
            { name: 'Benedict + Isı', target: 'İndirgen Şeker', color: '#dc2626', x: 250 },
            { name: 'Sudan III', target: 'Lipit (Yağ)', color: '#ea580c', x: 390 },
            { name: 'Biüret', target: 'Protein', color: '#7c3aed', x: 530 },
          ].map((t, idx) => (
            <g key={t.name} transform={`translate(${t.x},40)`}>
              <rect
                x="-26"
                y="12"
                width="52"
                height="98"
                rx="16"
                fill={t.color}
                fillOpacity="0.82"
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="2"
                className={idx === sceneIndex % 4 ? pulseClass : ''}
              />
              <text x="0" y="132" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">{t.name}</text>
              <text x="0" y="148" textAnchor="middle" fill="currentColor" opacity="0.75" fontSize="10">{t.target}</text>
            </g>
          ))}
        </svg>
      );
    case 'enzyme-kinetics':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          <line x1="70" y1="175" x2="320" y2="175" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
          <line x1="70" y1="175" x2="70" y2="35" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
          <path d="M70 165 Q 160 15 220 140 T 300 175" fill="none" stroke="#94a3b8" strokeDasharray="6 4" strokeWidth="2.5" />
          <path d="M70 165 Q 160 80 220 140 T 300 175" fill="none" stroke="#10b981" strokeWidth="3.2" />
          <text x="185" y="42" textAnchor="middle" fill="#94a3b8" fontSize="11">Enzimsiz Aktivasyon Enerjisi</text>
          <text x="190" y="102" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Enzimli (Daha Düşük Engel)</text>

          <g transform="translate(380,45)">
            <rect x="0" y="0" width="215" height="128" rx="10" fill="#0d9488" fillOpacity="0.12" stroke="#0d9488" strokeWidth="1.5" />
            <text x="108" y="24" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">İndüklenmiş Uyum (Induced-Fit)</text>
            <path d="M40 70 C 40 48, 90 48, 90 70 C 90 92, 40 92, 40 70 Z" fill="#14b8a6" fillOpacity="0.55" />
            <circle cx="135" cy="70" r="16" fill="#f59e0b" className={pulseClass} />
            <text x="65" y="108" textAnchor="middle" fill="currentColor" fontSize="10">Esnek Aktif Bölge</text>
            <text x="145" y="108" textAnchor="middle" fill="currentColor" fontSize="10">Substrat</text>
          </g>
        </svg>
      );
    case 'membrane-transport':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          {Array.from({ length: 14 }).map((_, i) => {
            const x = 68 + i * 38;
            if (i === 6 || i === 7) return null;
            return (
              <g key={i}>
                <circle cx={x} cy="84" r="9" fill="#0284c7" />
                <line x1={x - 3} y1="93" x2={x - 3} y2="112" stroke="#94a3b8" strokeWidth="2" />
                <line x1={x + 3} y1="93" x2={x + 3} y2="112" stroke="#94a3b8" strokeWidth="2" />
                <circle cx={x} cy="138" r="9" fill="#0284c7" />
                <line x1={x - 3} y1="129" x2={x - 3} y2="114" stroke="#94a3b8" strokeWidth="2" />
                <line x1={x + 3} y1="129" x2={x + 3} y2="114" stroke="#94a3b8" strokeWidth="2" />
              </g>
            );
          })}
          <rect x="282" y="70" width="68" height="82" rx="14" fill="#10b981" fillOpacity="0.3" stroke="#10b981" strokeWidth="2" />
          <text x="316" y="114" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Taşıyıcı</text>
          <path d="M316 40 L316 180" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 4" className={pulseClass} />
          <text x="150" y="45" textAnchor="middle" fill="currentColor" fontSize="11">Pasif: Çok → Az (ATP Yok)</text>
          <text x="485" y="45" textAnchor="middle" fill="currentColor" fontSize="11">Aktif / Endo / Ekzo: ATP Harcanır</text>
        </svg>
      );
    case 'cell-organelles':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          <ellipse cx="320" cy="110" rx="220" ry="86" fill="#059669" fillOpacity="0.1" stroke="#059669" strokeWidth="2.5" />
          <circle cx="260" cy="108" r="36" fill="#6366f1" fillOpacity="0.25" stroke="#6366f1" strokeWidth="2" />
          <text x="260" y="112" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">Çekirdek</text>
          <ellipse cx="410" cy="86" rx="34" ry="16" fill="#f97316" fillOpacity="0.35" stroke="#ea580c" strokeWidth="1.8" />
          <text x="410" y="90" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Mitokondri</text>
          <ellipse cx="425" cy="142" rx="38" ry="18" fill="#16a34a" fillOpacity="0.32" stroke="#15803d" strokeWidth="1.8" />
          <text x="425" y="146" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Kloroplast</text>
          <rect x="308" y="88" width="44" height="24" rx="5" fill="#0ea5e9" fillOpacity="0.3" stroke="#0284c7" strokeWidth="1.5" />
          <text x="330" y="104" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Golgi</text>
          <circle cx="170" cy="116" r="14" fill="#ec4899" fillOpacity="0.35" stroke="#db2777" strokeWidth="1.5" className={pulseClass} />
          <text x="170" y="144" textAnchor="middle" fill="currentColor" fontSize="10">Lizozom</text>
        </svg>
      );
    case 'taxonomy-domains':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          {[
            { label: 'Bacteria (Prokaryot · Peptidoglikan)', x: 115, color: '#0284c7' },
            { label: 'Archaea (Prokaryot · Ekstremofil)', x: 320, color: '#d97706' },
            { label: 'Eukarya (Protista · Fungi · Plantae · Animalia)', x: 525, color: '#059669' },
          ].map((d, i) => (
            <g key={d.label}>
              <line x1="320" y1="184" x2={d.x} y2="92" stroke={d.color} strokeWidth="3" />
              <rect
                x={d.x - 95}
                y="42"
                width="190"
                height="48"
                rx="8"
                fill={d.color}
                fillOpacity={i === sceneIndex % 3 ? 0.28 : 0.14}
                stroke={d.color}
                strokeWidth="2"
              />
              <text x={d.x} y="70" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="700">
                {d.label.split(' (')[0]}
              </text>
              <text x={d.x} y="84" textAnchor="middle" fill="currentColor" opacity="0.78" fontSize="9">
                ({d.label.split(' (')[1]}
              </text>
            </g>
          ))}
          <circle cx="320" cy="186" r="8" fill="currentColor" opacity="0.6" />
          <text x="320" y="206" textAnchor="middle" fill="currentColor" fontSize="10">Ortak Atasal Kök</text>
        </svg>
      );
    case 'turkey-biodiversity':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          <path
            d="M85 88 L175 68 L280 62 L410 66 L530 74 L560 112 L525 156 L385 162 L240 166 L125 154 L78 122 Z"
            fill="#16a34a"
            fillOpacity="0.16"
            stroke="#15803d"
            strokeWidth="2.5"
          />
          {[
            { x: 120, y: 92, label: 'Kazdağı Göknarı' },
            { x: 155, y: 145, label: 'Anadolu Sığlası' },
            { x: 270, y: 98, label: 'Ankara Çiğdemi' },
            { x: 420, y: 146, label: 'Kelaynak' },
            { x: 515, y: 112, label: 'Van Kedisi' },
          ].map((p, idx) => (
            <g key={p.label}>
              <circle cx={p.x} cy={p.y} r="6" fill="#059669" className={idx === sceneIndex % 5 ? pulseClass : ''} />
              <text x={p.x} y={p.y - 10} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">{p.label}</text>
            </g>
          ))}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 640 220" className="w-full h-full">
          <rect x="65" y="42" width="510" height="136" rx="12" fill="#0d9488" fillOpacity="0.1" stroke="#0d9488" strokeOpacity="0.4" strokeWidth="2" />
          <circle cx="150" cy="110" r="34" fill="#10b981" fillOpacity="0.24" stroke="#10b981" strokeWidth="2" className={pulseClass} />
          <circle cx="320" cy="110" r="42" fill="#2563eb" fillOpacity="0.2" stroke="#2563eb" strokeWidth="2" />
          <circle cx="490" cy="110" r="34" fill="#7c3aed" fillOpacity="0.22" stroke="#7c3aed" strokeWidth="2" />
          <line x1="184" y1="110" x2="278" y2="110" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
          <line x1="362" y1="110" x2="456" y2="110" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
          <text x="150" y="114" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">Monomer</text>
          <text x="320" y="114" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">Kovalent Bağ</text>
          <text x="490" y="114" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">Makromolekül</text>
        </svg>
      );
  }
};

export const LessonVisualStage: React.FC<LessonVisualStageProps> = ({
  scene,
  sceneIndex,
  sceneCount,
  isPlaying,
  progressPct,
  showSubtitles,
  listening,
}) => {
  const accent = PRESET_ACCENT[scene.visualPreset] ?? '#0d9488';
  const kind = SCENE_KIND_LABEL[scene.kind] ?? SCENE_KIND_LABEL.core;
  const particles = Array.from({ length: 14 }, (_, i) => ({
    left: 4 + ((i * 37) % 92),
    top: 8 + ((i * 53) % 80),
    size: 3 + (i % 3) * 2,
    delay: (i % 7) * 0.7,
    hue: ['#34d399', '#38bdf8', '#a78bfa', '#fbbf24'][i % 4],
  }));

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-white overflow-hidden">
      <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-900/90">
        <div className="flex items-center gap-2">
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${isPlaying ? 'animate-pulse' : ''}`}
            style={{ backgroundColor: isPlaying ? '#10b981' : '#64748b' }}
          />
          <span className="font-mono text-xs text-slate-300 tabular-nums">
            Sahne {sceneIndex + 1} / {sceneCount} · {scene.stepTitle}
          </span>
          <span
            className="px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide"
            style={{ backgroundColor: `${kind.color}22`, color: kind.color, border: `1px solid ${kind.color}55` }}
          >
            {kind.tr}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
          {listening ? (
            <>
              <span className="inline-flex items-end gap-0.5 h-3">
                {[0, 1, 2].map((bar) => (
                  <span
                    key={bar}
                    className="w-0.5 bg-emerald-400 rounded-full animate-pulse"
                    style={{ height: `${[6, 12, 8][bar]}px`, animationDelay: `${bar * 150}ms` }}
                  />
                ))}
              </span>
              Türkçe sesli anlatım
            </>
          ) : (
            'Etkileşimli sahne'
          )}
        </span>
      </div>

      <div className="relative px-4 pt-4 pb-3 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {particles.map((p, i) => (
            <span
              key={i}
              className="bio-particle absolute rounded-full"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
                backgroundColor: p.hue,
                opacity: 0.25,
                animationDelay: `${p.delay}s`,
                animationDuration: `${5 + (i % 4)}s`,
              }}
            />
          ))}
        </div>

        <div className="relative h-52 sm:h-60 w-full text-slate-100">
          <SceneGraphic preset={scene.visualPreset} sceneIndex={sceneIndex} isPlaying={isPlaying} />
        </div>

        <div className="relative mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
          <div className="text-xs text-slate-300">
            <span className="font-semibold text-emerald-400">Görsel Odak:</span> {scene.visualFocus}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {scene.onScreenTerms.map((term) => (
              <span
                key={term}
                className="px-2 py-0.5 rounded-md border border-slate-700 bg-slate-900 text-[11px] font-medium text-slate-200"
                style={{ borderColor: accent }}
              >
                {term}
              </span>
            ))}
          </div>
        </div>

        {showSubtitles && (
          <div
            aria-live="polite"
            className="relative mt-3 rounded-lg bg-black/70 border border-slate-800 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-slate-100"
          >
            {scene.subtitle}
          </div>
        )}

        {scene.keyTakeaways.length > 0 && (
          <ul className="relative mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {scene.keyTakeaways.slice(0, 4).map((takeaway) => (
              <li
                key={takeaway}
                className="flex items-start gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-[11px] leading-snug text-slate-200"
              >
                <span className="mt-0.5 text-emerald-400">✦</span>
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="relative mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${Math.min(100, Math.max(0, progressPct))}%`,
              background: `linear-gradient(90deg, ${accent}, #34d399)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
