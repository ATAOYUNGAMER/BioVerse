import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Dna,
  Pause,
  Play,
  Repeat,
  Table2,
} from 'lucide-react';
import {
  DIVISION_COMPARISON_MATRIX,
  DIVISION_PHASES,
  type DivisionModeId,
} from '../../data/flagshipLabsData';
import { pickLocalized } from '../../i18n/translations';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';

interface CellDivisionLabProps {
  lang: string;
  isDark: boolean;
}

type ViewMode = 'mitosis' | 'meiosis' | 'compare';

export const CellDivisionLab: React.FC<CellDivisionLabProps> = ({ lang, isDark }) => {
  useTranslationStoreSnapshot();
  const [viewMode, setViewMode] = useState<ViewMode>('meiosis');
  const [phaseIdx, setPhaseIdx] = useState(1); // start on Prophase I crossing-over when meiosis
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1 | 2>(1);
  const [looping, setLooping] = useState(true);

  const phases = useMemo(() => {
    if (viewMode === 'mitosis') {
      return DIVISION_PHASES.filter((p) => p.mode === 'mitosis');
    }
    return DIVISION_PHASES.filter((p) => p.mode === 'meiosis1' || p.mode === 'meiosis2');
  }, [viewMode]);

  useEffect(() => {
    setPhaseIdx(viewMode === 'meiosis' ? 1 : 0);
    setPlaying(false);
  }, [viewMode]);

  useEffect(() => {
    if (!playing || viewMode === 'compare') return;
    const ms = Math.round(2400 / speed);
    const id = window.setInterval(() => {
      setPhaseIdx((prev) => {
        if (prev + 1 < phases.length) return prev + 1;
        if (looping) return 0;
        setPlaying(false);
        return prev;
      });
    }, ms);
    return () => window.clearInterval(id);
  }, [playing, speed, looping, phases.length, viewMode]);

  const activePhase = phases[phaseIdx] ?? phases[0];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
      {/* Header Toolbar */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-indigo-50/50 dark:bg-indigo-950/20 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
            <Dna className="w-3.5 h-3.5" />
            {L(
              lang,
              'Mitoz & Mayoz Hücre Bölünmesi Laboratuvarı',
              'Mitosis & Meiosis Cell Division Laboratory',
              'آزمایشگاه تقسیم سلولی میتوز و میوز',
              'مختبر الانقسام الخلوي المتساوي والمنصف',
            )}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            {L(
              lang,
              'Kromozom Dinamiği, İğ İplikleri, Tetrat & Krossing-Over Simülasyonu',
              'Chromosome Condensation, Spindle Mechanics, Synapsis & Crossing-Over',
              'دینامیک کروموزوم‌ها، دوک تقسیم، سیناپس و کراسینگ‌اور',
              'حركية الكروموسومات، خيوط المغزل، التشابك والعبور الوراثي',
            )}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['mitosis', L(lang, 'Mitoz (7 Evre)', 'Mitosis (7 Phases)', 'میتوز (۷ مرحله)', 'المتساوي (7 أطوار)')],
              ['meiosis', L(lang, 'Mayoz I & II (9 Evre)', 'Meiosis I & II (9 Phases)', 'میوز I و II (۹ مرحله)', 'المنصف I و II (9 أطوار)')],
              ['compare', L(lang, 'Mitoz vs Mayoz Karşılaştırma', 'Mitosis vs Meiosis Matrix', 'مقایسه میتوز و میوز', 'مقارنة المتساوي والمنصف')],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewMode(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 transition ${
                viewMode === id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
              }`}
            >
              {id === 'compare' && <Table2 className="w-3.5 h-3.5" />}
              {label}
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'compare' ? (
        <div className="p-5 space-y-4">
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-start text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200">
                <tr>
                  <th className="p-3 font-bold">{L(lang, 'Ölçüt', 'Criterion', 'معیار', 'المعيار')}</th>
                  <th className="p-3 font-bold text-emerald-700 dark:text-emerald-400">
                    {L(lang, 'Mitoz Bölünme (2n → 2 × 2n)', 'Mitosis (2n → 2 × 2n)', 'میتوز', 'الانقسام المتساوي')}
                  </th>
                  <th className="p-3 font-bold text-indigo-700 dark:text-indigo-400">
                    {L(lang, 'Mayoz Bölünme (2n → 4 × n)', 'Meiosis I & II (2n → 4 × n)', 'میوز', 'الانقسام المنصف')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {DIVISION_COMPARISON_MATRIX.map((row, idx) => (
                  <tr key={idx} className="bg-white dark:bg-slate-950">
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">
                      {pickLocalized(row.criterion, lang)}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {pickLocalized(row.mitosis, lang)}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {pickLocalized(row.meiosis, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Side-by-Side Visual Outcome Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl p-4 border border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20">
              <h4 className="font-bold text-sm text-emerald-800 dark:text-emerald-300 mb-2">
                {L(lang, 'Mitoz: Eşitlikçi (Klon) Bölünme', 'Mitosis: Equational Clonal Division', 'میتوز: تقسیم برابر', 'المتساوي: انقسام متماثل')}
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {L(
                  lang,
                  'Kardeş kromatitler ayrılır; somatik dokuların büyümesi, onarımı ve eşeysiz üremede kalıtsal bilgi birebir korunur.',
                  'Sister chromatids separate to yield 2 genetically identical 2n cells for somatic growth and repair.',
                  'کروماتیدهای خواهری جدا می‌شوند و دو سلول دیپلوئید همسان تولید می‌گردد.',
                  'تنفصل الكروماتيدات الشقيقة لإنتاج خليتين ثنائيتي الصيغة متطابقتين.',
                )}
              </p>
            </div>
            <div className="rounded-xl p-4 border border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/20">
              <h4 className="font-bold text-sm text-indigo-800 dark:text-indigo-300 mb-2">
                {L(lang, 'Mayoz: Çeşitlilik Sağlayan İndirgenme', 'Meiosis: Reductional Diversification', 'میوز: کاهشی و تنوع‌ساز', 'المنصف: انقسام اختزالي منوّع')}
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {L(
                  lang,
                  'Profaz I’de sinapsis ve krossing-over, Metafaz I’de homolog çiftlerin bağımsız dağılımı ile genetik olarak benzersiz 4 haploit gamet üretilir.',
                  'Prophase I crossing-over and Metaphase I independent assortment generate 4 genetically distinct haploid gametes.',
                  'کراسینگ‌اور در پروفاز I و آرایش تصادفی در متافاز I چهار گامت هاپلوئید متمایز می‌سازد.',
                  'ينتج العبور الوراثي والتوزيع المستقل 4 أمشاج أحادية متباينة وراثياً.',
                )}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Controls & Live Ploidy Telemetry */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono">
                <strong className="text-indigo-600 dark:text-indigo-400">Ploidy:</strong> {activePhase.ploidy}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono">
                <strong className="text-rose-600 dark:text-rose-400">DNA:</strong> {activePhase.dnaAmount}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono">
                <strong className="text-sky-600 dark:text-sky-400">Chromatids:</strong> {activePhase.chromatidsPerCell}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPhaseIdx((i) => (i > 0 ? i - 1 : phases.length - 1))}
                aria-label="Previous Division Phase"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {playing ? L(lang, 'Durdur', 'Pause', 'توقف', 'إيقاف') : L(lang, 'Oynat', 'Play', 'پخش', 'تشغيل')}
              </button>
              <button
                type="button"
                onClick={() => setPhaseIdx((i) => (i + 1) % phases.length)}
                aria-label="Next Division Phase"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSpeed((s) => (s === 0.25 ? 0.5 : s === 0.5 ? 1 : s === 1 ? 2 : 0.25))
                }
                title="Slow-motion / Playback Speed"
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-700 dark:text-slate-200"
              >
                {speed}x
              </button>
              <button
                type="button"
                onClick={() => setLooping((v) => !v)}
                aria-label="Toggle Division Loop"
                className={`p-1.5 rounded-lg border transition ${
                  looping
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
              >
                <Repeat className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Timeline Strip */}
          <div className="flex flex-wrap gap-1.5">
            {phases.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPhaseIdx(idx)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                  idx === phaseIdx
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                }`}
              >
                {pickLocalized(p.name, lang).split(' (')[0]}
              </button>
            ))}
          </div>

          {/* Synchronized Interactive Cellular & Chromosomal Mechanics Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3 flex flex-col justify-between">
              <DivisionStageSvg phaseId={activePhase.id} isDark={isDark} lang={lang} />
              {/* Color Legend */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1.5 rounded-full bg-rose-500" />
                  {L(lang, 'Anne Homoloğu (Maternal)', 'Maternal Homolog', 'همولوگ مادری', 'الكروموسوم الأمومي')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1.5 rounded-full bg-sky-500" />
                  {L(lang, 'Baba Homoloğu (Paternal)', 'Paternal Homolog', 'همولوگ پدری', 'الكروموسوم الأبوي')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  {L(lang, 'Sentrozom / Kinetokor / Kiyazma', 'Centrosome / Chiasma', 'سانتروزوم / کیاسما', 'الجسيم المركزي / التصالب')}
                </span>
              </div>
            </div>

            {/* 4-Card Phase Details */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-2.5">
              <div className="rounded-xl p-3.5 bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900">
                <div className="text-[11px] font-mono uppercase text-indigo-700 dark:text-indigo-400">
                  {activePhase.mode === 'mitosis'
                    ? 'MITOSIS'
                    : activePhase.mode === 'meiosis1'
                      ? 'MEIOSIS I (REDUCTIONAL)'
                      : 'MEIOSIS II (EQUATIONAL)'}
                </div>
                <h4 className="font-bold text-base text-slate-900 dark:text-white mt-0.5">
                  {pickLocalized(activePhase.name, lang)}
                </h4>
              </div>

              <div className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] font-semibold uppercase text-slate-500">
                  {L(lang, 'Kromozom Davranışı', 'Chromosome Behavior', 'رفتار کروموزوم‌ها', 'سلوك الكروموسومات')}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 mt-1 leading-relaxed">
                  {pickLocalized(activePhase.chromosomeBehavior, lang)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-semibold uppercase text-slate-500">
                    {L(lang, 'Çekirdek Zarı', 'Nuclear Envelope', 'پوشش هسته', 'الغلاف النووي')}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 mt-1">
                    {pickLocalized(activePhase.nuclearEnvelope, lang)}
                  </p>
                </div>
                <div className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-semibold uppercase text-slate-500">
                    {L(lang, 'İğ İplikleri / Sitokinez', 'Spindle / Cytokinesis', 'دوک تقسیم', 'المغزل والسيتوبلازم')}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 mt-1">
                    {pickLocalized(activePhase.spindleState, lang)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl p-3 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                <div className="text-[11px] font-semibold uppercase text-amber-800 dark:text-amber-300">
                  {L(lang, 'Kontrol Noktası & Moleküler Not', 'Checkpoint & Molecular Note', 'نکته مولکولی و وارسی', 'ملاحظة جزيئية')}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 mt-1 leading-relaxed">
                  {pickLocalized(activePhase.scientificNote, lang)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Reusable Chromatid / Chromosome SVG Primitives
const XChromosome: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  leftColor: string;
  rightColor: string;
  leftTipSwapColor?: string;
  rightTipSwapColor?: string;
  angleDeg?: number;
}> = ({
  cx,
  cy,
  scale = 1,
  leftColor,
  rightColor,
  leftTipSwapColor,
  rightTipSwapColor,
  angleDeg = 0,
}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${angleDeg}) scale(${scale})`}>
    {/* Left chromatid */}
    <path d="M-8 -22 Q-2 -8 -3 0 Q-2 8 -8 22" stroke={leftColor} strokeWidth="5.5" strokeLinecap="round" fill="none" />
    {leftTipSwapColor && (
      <path d="M-6 14 L-8 22" stroke={leftTipSwapColor} strokeWidth="5.5" strokeLinecap="round" fill="none" />
    )}
    {/* Right chromatid */}
    <path d="M8 -22 Q2 -8 3 0 Q2 8 8 22" stroke={rightColor} strokeWidth="5.5" strokeLinecap="round" fill="none" />
    {rightTipSwapColor && (
      <path d="M6 14 L8 22" stroke={rightTipSwapColor} strokeWidth="5.5" strokeLinecap="round" fill="none" />
    )}
    {/* Centromere */}
    <circle cx="0" cy="0" r="3.8" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />
  </g>
);

const SingleChromatid: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  color: string;
  tipSwapColor?: string;
  pointingLeft?: boolean;
}> = ({ cx, cy, scale = 1, color, tipSwapColor, pointingLeft = true }) => (
  <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
    <path
      d={pointingLeft ? 'M6 -18 Q-5 0 6 18' : 'M-6 -18 Q5 0 -6 18'}
      stroke={color}
      strokeWidth="5.2"
      strokeLinecap="round"
      fill="none"
    />
    {tipSwapColor && (
      <path
        d={pointingLeft ? 'M2 11 L6 18' : 'M-2 11 L-6 18'}
        stroke={tipSwapColor}
        strokeWidth="5.2"
        strokeLinecap="round"
        fill="none"
      />
    )}
    <circle cx={pointingLeft ? -2 : 2} cy="0" r="3.4" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />
  </g>
);

const DivisionStageSvg: React.FC<{ phaseId: string; isDark: boolean; lang: string }> = ({
  phaseId,
  isDark,
  lang,
}) => {
  const cellFill = isDark ? '#0f172a' : '#ffffff';
  const cellStroke = isDark ? '#475569' : '#64748b';
  const nucStroke = isDark ? '#818cf8' : '#4f46e5';
  const spindleColor = isDark ? '#fbbf2455' : '#d9770655';

  const MAT = '#f43f5e'; // Maternal rose
  const PAT = '#0ea5e9'; // Paternal cyan

  return (
    <svg viewBox="0 0 640 310" className="w-full h-64 sm:h-72" role="img" aria-label={`Division diagram for ${phaseId}`}>
      {/* MITOSIS STAGES */}
      {phaseId === 'mit-interphase' && (
        <g>
          <ellipse cx="320" cy="155" rx="220" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="320" cy="155" r="78" fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
          <circle cx="345" cy="140" r="18" fill="#6366f1" opacity="0.45" />
          <path d="M275 135 C295 105, 345 110, 355 145 C365 180, 285 190, 278 155" stroke={MAT} strokeWidth="2.2" fill="none" opacity="0.85" />
          <path d="M295 170 C315 135, 360 155, 340 190 C315 205, 275 180, 290 140" stroke={PAT} strokeWidth="2.2" fill="none" opacity="0.85" />
          <circle cx="242" cy="96" r="7" fill="#fbbf24" />
          <circle cx="256" cy="90" r="7" fill="#fbbf24" />
          <text x="320" y="298" textAnchor="middle" fontSize="11" fill={cellStroke}>
            G1 → S → G2: Chromatin replicates (2C → 4C), 2 centrosomes ready
          </text>
        </g>
      )}

      {phaseId === 'mit-prophase' && (
        <g>
          <ellipse cx="320" cy="155" rx="220" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="320" cy="155" r="82" fill={isDark ? '#1e1b4b66' : '#eef2ff88'} stroke={nucStroke} strokeWidth="2.2" strokeDasharray="8 6" />
          <circle cx="155" cy="135" r="8" fill="#fbbf24" />
          <circle cx="485" cy="175" r="8" fill="#fbbf24" />
          <line x1="155" y1="135" x2="255" y2="120" stroke={spindleColor} strokeWidth="2" />
          <line x1="485" y1="175" x2="385" y2="185" stroke={spindleColor} strokeWidth="2" />
          <XChromosome cx={288} cy={125} leftColor={MAT} rightColor={MAT} angleDeg={-18} />
          <XChromosome cx={350} cy={135} leftColor={PAT} rightColor={PAT} angleDeg={22} />
          <XChromosome cx={295} cy={182} scale={0.78} leftColor={MAT} rightColor={MAT} angleDeg={14} />
          <XChromosome cx={346} cy={184} scale={0.78} leftColor={PAT} rightColor={PAT} angleDeg={-12} />
        </g>
      )}

      {phaseId === 'mit-prometaphase' && (
        <g>
          <ellipse cx="320" cy="155" rx="225" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="320" cy="155" r="86" fill="none" stroke={nucStroke} strokeWidth="1.8" strokeDasharray="4 10" opacity="0.5" />
          <circle cx="122" cy="155" r="8" fill="#fbbf24" />
          <circle cx="518" cy="155" r="8" fill="#fbbf24" />
          {[95, 138, 178, 212].map((y, idx) => (
            <g key={idx}>
              <line x1="122" y1="155" x2={300 + (idx % 2 === 0 ? -12 : 12)} y2={y} stroke={spindleColor} strokeWidth="2" />
              <line x1="518" y1="155" x2={300 + (idx % 2 === 0 ? -12 : 12)} y2={y} stroke={spindleColor} strokeWidth="2" />
            </g>
          ))}
          <XChromosome cx={288} cy={95} leftColor={MAT} rightColor={MAT} angleDeg={90} />
          <XChromosome cx={345} cy={138} leftColor={PAT} rightColor={PAT} angleDeg={80} />
          <XChromosome cx={298} cy={178} scale={0.78} leftColor={MAT} rightColor={MAT} angleDeg={96} />
          <XChromosome cx={335} cy={212} scale={0.78} leftColor={PAT} rightColor={PAT} angleDeg={86} />
        </g>
      )}

      {phaseId === 'mit-metaphase' && (
        <g>
          <ellipse cx="320" cy="155" rx="228" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <line x1="320" y1="40" x2="320" y2="270" stroke={isDark ? '#6366f144' : '#6366f133'} strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="115" cy="155" r="8" fill="#fbbf24" />
          <circle cx="525" cy="155" r="8" fill="#fbbf24" />
          {[82, 130, 178, 224].map((y, idx) => (
            <g key={idx}>
              <line x1="115" y1="155" x2="320" y2={y} stroke={spindleColor} strokeWidth="2" />
              <line x1="525" y1="155" x2="320" y2={y} stroke={spindleColor} strokeWidth="2" />
            </g>
          ))}
          <XChromosome cx={320} cy={82} leftColor={MAT} rightColor={MAT} angleDeg={90} />
          <XChromosome cx={320} cy={130} leftColor={PAT} rightColor={PAT} angleDeg={90} />
          <XChromosome cx={320} cy={178} scale={0.78} leftColor={MAT} rightColor={MAT} angleDeg={90} />
          <XChromosome cx={320} cy={224} scale={0.78} leftColor={PAT} rightColor={PAT} angleDeg={90} />
        </g>
      )}

      {phaseId === 'mit-anaphase' && (
        <g>
          <ellipse cx="320" cy="155" rx="255" ry="118" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="95" cy="155" r="8" fill="#fbbf24" />
          <circle cx="545" cy="155" r="8" fill="#fbbf24" />
          {[84, 130, 178, 222].map((y, idx) => (
            <g key={idx}>
              <line x1="95" y1="155" x2="225" y2={y} stroke={spindleColor} strokeWidth="2" />
              <line x1="545" y1="155" x2="415" y2={y} stroke={spindleColor} strokeWidth="2" />
            </g>
          ))}
          <SingleChromatid cx={225} cy={84} color={MAT} pointingLeft={true} />
          <SingleChromatid cx={225} cy={130} color={PAT} pointingLeft={true} />
          <SingleChromatid cx={225} cy={178} scale={0.78} color={MAT} pointingLeft={true} />
          <SingleChromatid cx={225} cy={222} scale={0.78} color={PAT} pointingLeft={true} />

          <SingleChromatid cx={415} cy={84} color={MAT} pointingLeft={false} />
          <SingleChromatid cx={415} cy={130} color={PAT} pointingLeft={false} />
          <SingleChromatid cx={415} cy={178} scale={0.78} color={MAT} pointingLeft={false} />
          <SingleChromatid cx={415} cy={222} scale={0.78} color={PAT} pointingLeft={false} />
        </g>
      )}

      {phaseId === 'mit-telophase' && (
        <g>
          <path
            d="M72 155 C72 72, 235 65, 320 112 C405 65, 568 72, 568 155 C568 238, 405 245, 320 198 C235 245, 72 238, 72 155 Z"
            fill={cellFill}
            stroke={cellStroke}
            strokeWidth="3"
          />
          <circle cx="195" cy="155" r="64" fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
          <circle cx="445" cy="155" r="64" fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
          <SingleChromatid cx={180} cy={136} color={MAT} pointingLeft />
          <SingleChromatid cx={210} cy={136} color={PAT} pointingLeft={false} />
          <SingleChromatid cx={182} cy={174} scale={0.75} color={MAT} pointingLeft />
          <SingleChromatid cx={210} cy={174} scale={0.75} color={PAT} pointingLeft={false} />

          <SingleChromatid cx={430} cy={136} color={MAT} pointingLeft />
          <SingleChromatid cx={460} cy={136} color={PAT} pointingLeft={false} />
          <SingleChromatid cx={432} cy={174} scale={0.75} color={MAT} pointingLeft />
          <SingleChromatid cx={460} cy={174} scale={0.75} color={PAT} pointingLeft={false} />
        </g>
      )}

      {phaseId === 'mit-cytokinesis' && (
        <g>
          <circle cx="190" cy="155" r="112" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="450" cy="155" r="112" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="190" cy="155" r="58" fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
          <circle cx="450" cy="155" r="58" fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
          {[190, 450].map((cx) => (
            <g key={cx}>
              <SingleChromatid cx={cx - 15} cy={136} color={MAT} pointingLeft />
              <SingleChromatid cx={cx + 15} cy={136} color={PAT} pointingLeft={false} />
              <SingleChromatid cx={cx - 14} cy={174} scale={0.76} color={MAT} pointingLeft />
              <SingleChromatid cx={cx + 14} cy={174} scale={0.76} color={PAT} pointingLeft={false} />
              <text x={cx} y="288" textAnchor="middle" fontSize="11" fontWeight="700" fill="#10b981">
                2n = 4 (Identical)
              </text>
            </g>
          ))}
        </g>
      )}

      {/* MEIOSIS I & II STAGES */}
      {phaseId === 'mei1-interphase' && (
        <g>
          <ellipse cx="320" cy="155" rx="220" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="320" cy="155" r="78" fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
          <path d="M275 135 C295 105, 345 110, 355 145 C365 180, 285 190, 278 155" stroke={MAT} strokeWidth="2.4" fill="none" />
          <path d="M295 170 C315 135, 360 155, 340 190 C315 205, 275 180, 290 140" stroke={PAT} strokeWidth="2.4" fill="none" />
          <text x="320" y="298" textAnchor="middle" fontSize="11" fill={cellStroke}>
            Pre-Meiotic S Phase: DNA replicated once (2n=4, 4C)
          </text>
        </g>
      )}

      {phaseId === 'mei1-prophase1' && (
        <g>
          <ellipse cx="260" cy="155" rx="205" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="260" cy="155" r="86" fill={isDark ? '#1e1b4b66' : '#eef2ff88'} stroke={nucStroke} strokeWidth="2.2" strokeDasharray="8 6" />
          {/* Tetrad 1 Synapsis & Visible Chiasma */}
          <XChromosome cx={238} cy={126} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} angleDeg={6} />
          <XChromosome cx={264} cy={126} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} angleDeg={-6} />
          <circle cx={251} cy={145} r="5" fill="#fbbf24" stroke="#78350f" strokeWidth="1.2" />

          {/* Tetrad 2 Synapsis */}
          <XChromosome cx={246} cy={196} scale={0.78} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} angleDeg={5} />
          <XChromosome cx={268} cy={196} scale={0.78} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} angleDeg={-5} />
          <circle cx={257} cy={211} r="4.2" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />

          {/* Zoom Callout Box for Chiasma Crossing-Over */}
          <rect x="478" y="42" width="148" height="226" rx="12" fill={isDark ? '#1e293b' : '#ffffff'} stroke="#f59e0b" strokeWidth="2" />
          <text x="552" y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d97706">
            {L(lang, 'Krossing-Over Detayı', 'Crossing-Over Zoom', 'بزرگ‌نمایی کراسینگ‌اور', 'تفصيل العبور الوراثي')}
          </text>
          <XChromosome cx={530} cy={145} scale={1.8} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} angleDeg={9} />
          <XChromosome cx={574} cy={145} scale={1.8} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} angleDeg={-9} />
          <circle cx={552} cy={178} r="7" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
          <text x="552" y="242" textAnchor="middle" fontSize="10" fontWeight="700" fill={cellStroke}>
            Chiasma Exchange
          </text>
        </g>
      )}

      {phaseId === 'mei1-metaphase1' && (
        <g>
          <ellipse cx="320" cy="155" rx="228" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <line x1="320" y1="40" x2="320" y2="270" stroke="#6366f144" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="112" cy="155" r="8" fill="#fbbf24" />
          <circle cx="528" cy="155" r="8" fill="#fbbf24" />
          <line x1="112" y1="155" x2="294" y2="115" stroke={spindleColor} strokeWidth="2" />
          <line x1="528" y1="155" x2="346" y2="115" stroke={spindleColor} strokeWidth="2" />
          <line x1="112" y1="155" x2="294" y2="195" stroke={spindleColor} strokeWidth="2" />
          <line x1="528" y1="155" x2="346" y2="195" stroke={spindleColor} strokeWidth="2" />

          {/* Tetrad 1 facing left/right poles */}
          <XChromosome cx={294} cy={115} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} angleDeg={90} />
          <XChromosome cx={346} cy={115} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} angleDeg={90} />
          {/* Tetrad 2 flipped orientation demonstrating Independent Assortment */}
          <XChromosome cx={294} cy={195} scale={0.78} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} angleDeg={90} />
          <XChromosome cx={346} cy={195} scale={0.78} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} angleDeg={90} />
        </g>
      )}

      {phaseId === 'mei1-anaphase1' && (
        <g>
          <ellipse cx="320" cy="155" rx="255" ry="118" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="95" cy="155" r="8" fill="#fbbf24" />
          <circle cx="545" cy="155" r="8" fill="#fbbf24" />
          <line x1="95" y1="155" x2="215" y2="115" stroke={spindleColor} strokeWidth="2" />
          <line x1="95" y1="155" x2="215" y2="195" stroke={spindleColor} strokeWidth="2" />
          <line x1="545" y1="155" x2="425" y2="115" stroke={spindleColor} strokeWidth="2" />
          <line x1="545" y1="155" x2="425" y2="195" stroke={spindleColor} strokeWidth="2" />

          {/* Whole X chromosomes move poleward (sister chromatids stay attached!) */}
          <XChromosome cx={215} cy={115} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} angleDeg={90} />
          <XChromosome cx={215} cy={195} scale={0.78} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} angleDeg={90} />

          <XChromosome cx={425} cy={115} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} angleDeg={90} />
          <XChromosome cx={425} cy={195} scale={0.78} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} angleDeg={90} />
        </g>
      )}

      {(phaseId === 'mei1-telophase1' || phaseId === 'mei2-prophase2') && (
        <g>
          <circle cx="190" cy="155" r="112" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="450" cy="155" r="112" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="190" cy="155" r="62" fill={isDark ? '#1e1b4b88' : '#eef2ff88'} stroke={nucStroke} strokeWidth="2" strokeDasharray={phaseId === 'mei2-prophase2' ? '6 5' : undefined} />
          <circle cx="450" cy="155" r="62" fill={isDark ? '#1e1b4b88' : '#eef2ff88'} stroke={nucStroke} strokeWidth="2" strokeDasharray={phaseId === 'mei2-prophase2' ? '6 5' : undefined} />
          <XChromosome cx={190} cy={130} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} />
          <XChromosome cx={190} cy={182} scale={0.78} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} />
          <XChromosome cx={450} cy={130} leftColor={PAT} leftTipSwapColor={MAT} rightColor={PAT} />
          <XChromosome cx={450} cy={182} scale={0.78} leftColor={MAT} rightColor={MAT} rightTipSwapColor={PAT} />
          <text x="190" y="288" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6366f1">n = 2 (Recombinant)</text>
          <text x="450" y="288" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6366f1">n = 2 (Recombinant)</text>
        </g>
      )}

      {phaseId === 'mei2-metaphase2' && (
        <g>
          {[190, 450].map((cx, ci) => (
            <g key={cx}>
              <circle cx={cx} cy="155" r="112" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
              <line x1={cx - 86} y1="155" x2={cx + 86} y2="155" stroke="#6366f144" strokeWidth="2" strokeDasharray="5 4" />
              <circle cx={cx} cy="64" r="7" fill="#fbbf24" />
              <circle cx={cx} cy="246" r="7" fill="#fbbf24" />
              <line x1={cx} y1="64" x2={cx - 34} y2="155" stroke={spindleColor} strokeWidth="2" />
              <line x1={cx} y1="246" x2={cx - 34} y2="155" stroke={spindleColor} strokeWidth="2" />
              <line x1={cx} y1="64" x2={cx + 34} y2="155" stroke={spindleColor} strokeWidth="2" />
              <line x1={cx} y1="246" x2={cx + 34} y2="155" stroke={spindleColor} strokeWidth="2" />
              <XChromosome
                cx={cx - 34}
                cy={155}
                leftColor={ci === 0 ? MAT : PAT}
                rightColor={ci === 0 ? MAT : PAT}
                rightTipSwapColor={ci === 0 ? PAT : MAT}
              />
              <XChromosome
                cx={cx + 34}
                cy={155}
                scale={0.78}
                leftColor={ci === 0 ? PAT : MAT}
                leftTipSwapColor={ci === 0 ? MAT : PAT}
                rightColor={ci === 0 ? PAT : MAT}
              />
            </g>
          ))}
        </g>
      )}

      {phaseId === 'mei2-anaphase2' && (
        <g>
          {[190, 450].map((cx, ci) => (
            <g key={cx}>
              <ellipse cx={cx} cy="155" rx="112" ry="128" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
              <circle cx={cx} cy="48" r="7" fill="#fbbf24" />
              <circle cx={cx} cy="262" r="7" fill="#fbbf24" />
              <SingleChromatid cx={cx - 28} cy={104} color={ci === 0 ? MAT : PAT} pointingLeft />
              <SingleChromatid cx={cx + 28} cy={104} scale={0.78} color={ci === 0 ? PAT : MAT} tipSwapColor={ci === 0 ? MAT : PAT} pointingLeft={false} />
              <SingleChromatid cx={cx - 28} cy={206} color={ci === 0 ? MAT : PAT} tipSwapColor={ci === 0 ? PAT : MAT} pointingLeft />
              <SingleChromatid cx={cx + 28} cy={206} scale={0.78} color={ci === 0 ? PAT : MAT} pointingLeft={false} />
            </g>
          ))}
        </g>
      )}

      {phaseId === 'mei2-telophase2' && (
        <g>
          {[
            { cx: 145, cy: 84, c1: MAT, s1: undefined, c2: PAT, s2: MAT },
            { cx: 495, cy: 84, c1: MAT, s1: PAT, c2: PAT, s2: undefined },
            { cx: 145, cy: 226, c1: PAT, s1: undefined, c2: MAT, s2: PAT },
            { cx: 495, cy: 226, c1: PAT, s1: MAT, c2: MAT, s2: undefined },
          ].map((gamete, i) => (
            <g key={i}>
              <circle cx={gamete.cx} cy={gamete.cy} r="62" fill={cellFill} stroke={cellStroke} strokeWidth="2.8" />
              <circle cx={gamete.cx} cy={gamete.cy} r="40" fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2" />
              <SingleChromatid cx={gamete.cx - 14} cy={gamete.cy} color={gamete.c1} tipSwapColor={gamete.s1} pointingLeft />
              <SingleChromatid cx={gamete.cx + 14} cy={gamete.cy} scale={0.78} color={gamete.c2} tipSwapColor={gamete.s2} pointingLeft={false} />
              <text x={gamete.cx + 76} y={gamete.cy + 4} fontSize="11" fontWeight="700" fill="#10b981">
                n = 2 #{i + 1}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
};
