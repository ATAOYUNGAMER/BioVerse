import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Dna,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  Table2,
} from 'lucide-react';
import {
  DIVISION_COMPARISON_MATRIX,
  DIVISION_PHASES,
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
  const [phaseProgress, setPhaseProgress] = useState(0.5);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1 | 2>(1);
  const [looping, setLooping] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const phases = useMemo(() => {
    if (viewMode === 'mitosis') {
      return DIVISION_PHASES.filter((p) => p.mode === 'mitosis');
    }
    return DIVISION_PHASES.filter((p) => p.mode === 'meiosis1' || p.mode === 'meiosis2');
  }, [viewMode]);

  useEffect(() => {
    setPhaseIdx(viewMode === 'meiosis' ? 1 : 0);
    setPhaseProgress(0);
  }, [viewMode]);

  const phaseIdxRef = useRef(phaseIdx);
  phaseIdxRef.current = phaseIdx;
  const loopingRef = useRef(looping);
  loopingRef.current = looping;

  useEffect(() => {
    if (!playing || viewMode === 'compare') return;
    let raf = 0;
    let lastTime: number | null = null;
    const phaseDurationSec = 2.8 / speed;

    const tick = (now: number) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      setPhaseProgress((prev) => {
        const next = prev + dt / phaseDurationSec;
        if (next < 1) return next;
        const currIdx = phaseIdxRef.current;
        if (currIdx + 1 < phases.length) {
          setPhaseIdx(currIdx + 1);
          return 0;
        }
        if (loopingRef.current) {
          setPhaseIdx(0);
          return 0;
        }
        setPlaying(false);
        return 1;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, phases.length, viewMode]);

  const activePhase = phases[phaseIdx] ?? phases[0];

  const selectPhase = (nextIdx: number) => {
    setPhaseIdx(nextIdx);
    setPhaseProgress(0);
  };

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-3 z-50 rounded-[2rem] border border-slate-900/[0.08] dark:border-white/10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl overflow-y-auto shadow-2xl'
          : 'bg-white dark:bg-slate-950 overflow-hidden'
      }
    >
      {/* Header Toolbar */}
      <div className="px-4 py-3.5 border-b border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            <Dna className="w-3.5 h-3.5" />
            {L(
              lang,
              'Mitoz & Mayoz Hücre Bölünmesi Laboratuvarı',
              'Mitosis & Meiosis Cell Division Laboratory')}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            {L(
              lang,
              'Kromozom Dinamiği, İğ İplikleri, Tetrat & Krossing-Over Simülasyonu',
              'Chromosome Condensation, Spindle Mechanics, Synapsis & Crossing-Over')}
          </h3>
        </div>

        <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-0.5 sm:pb-0">
          {(
            [
              ['mitosis', L(lang, 'Mitoz (7 Evre)', 'Mitosis (7 Phases)')],
              ['meiosis', L(lang, 'Mayoz I & II (9 Evre)', 'Meiosis I & II (9 Phases)')],
              ['compare', L(lang, 'Mitoz vs Mayoz Karşılaştırma', 'Mitosis vs Meiosis Matrix')],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewMode(id)}
              className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 transition ${
                viewMode === id
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-900/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
              }`}
            >
              {id === 'compare' && <Table2 className="w-3.5 h-3.5" />}
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={L(lang, 'Tam ekran', 'Fullscreen')}
            className="p-1.5 rounded-lg border border-slate-900/[0.08] dark:border-white/10 bg-white/80 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-blue-500/45"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {viewMode === 'compare' ? (
        <div className="p-5 space-y-4">
          <div className="overflow-x-auto rounded-xl border border-slate-900/[0.06] dark:border-white/10">
            <table className="w-full text-start text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200">
                <tr>
                  <th className="p-3 font-bold">{L(lang, 'Ölçüt', 'Criterion')}</th>
                  <th className="p-3 font-bold text-blue-700 dark:text-blue-300">
                    {L(lang, 'Mitoz Bölünme (2n → 2 × 2n)', 'Mitosis (2n → 2 × 2n)')}
                  </th>
                  <th className="p-3 font-bold text-indigo-700 dark:text-indigo-400">
                    {L(lang, 'Mayoz Bölünme (2n → 4 × n)', 'Meiosis I & II (2n → 4 × n)')}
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
              <h4 className="font-bold text-sm text-blue-800 dark:text-blue-300 mb-2">
                {L(lang, 'Mitoz: Eşitlikçi (Klon) Bölünme', 'Mitosis: Equational Clonal Division')}
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {L(
                  lang,
                  'Kardeş kromatitler ayrılır; somatik dokuların büyümesi, onarımı ve eşeysiz üremede kalıtsal bilgi birebir korunur.',
                  'Sister chromatids separate to yield 2 genetically identical 2n cells for somatic growth and repair.')}
              </p>
            </div>
            <div className="rounded-xl p-4 border border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/20">
              <h4 className="font-bold text-sm text-indigo-800 dark:text-indigo-300 mb-2">
                {L(lang, 'Mayoz: Çeşitlilik Sağlayan İndirgenme', 'Meiosis: Reductional Diversification')}
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {L(
                  lang,
                  'Profaz I’de sinapsis ve krossing-over, Metafaz I’de homolog çiftlerin bağımsız dağılımı ile genetik olarak benzersiz 4 haploit gamet üretilir.',
                  'Prophase I crossing-over and Metaphase I independent assortment generate 4 genetically distinct haploid gametes.')}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Controls & Live Ploidy Telemetry */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-900/[0.06] dark:border-white/10 font-mono">
                <strong className="text-indigo-600 dark:text-indigo-400">Ploidy:</strong> {activePhase.ploidy}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-900/[0.06] dark:border-white/10 font-mono">
                <strong className="text-rose-600 dark:text-rose-400">DNA:</strong> {activePhase.dnaAmount}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-900/[0.06] dark:border-white/10 font-mono">
                <strong className="text-sky-600 dark:text-sky-400">Chromatids:</strong> {activePhase.chromatidsPerCell}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => selectPhase(phaseIdx > 0 ? phaseIdx - 1 : phases.length - 1)}
                aria-label="Previous Division Phase"
                className="p-1.5 rounded-lg border border-slate-900/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {playing ? L(lang, 'Durdur', 'Pause') : L(lang, 'Oynat', 'Play')}
              </button>
              <button
                type="button"
                onClick={() => selectPhase((phaseIdx + 1) % phases.length)}
                aria-label="Next Division Phase"
                className="p-1.5 rounded-lg border border-slate-900/[0.08] dark:border-white/10 text-slate-700 dark:text-slate-200"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSpeed((s) => (s === 0.25 ? 0.5 : s === 0.5 ? 1 : s === 1 ? 2 : 0.25))
                }
                title="Slow-motion / Playback Speed"
                className="px-2.5 py-1.5 rounded-lg border border-slate-900/[0.08] dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-200"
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
                    : 'border-slate-900/[0.08] dark:border-white/10 text-slate-500'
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
                onClick={() => selectPhase(idx)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                  idx === phaseIdx
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'border-slate-900/[0.06] dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                }`}
              >
                {pickLocalized(p.name, lang).split(' (')[0]}
              </button>
            ))}
          </div>

          {/* Synchronized Interactive Cellular & Chromosomal Mechanics Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 rounded-xl border border-slate-900/[0.06] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] p-3 flex flex-col justify-between gap-2">
              <DivisionStageSvg phaseId={activePhase.id} progress={phaseProgress} isDark={isDark} lang={lang} />
              {/* Phase Intra-Step Scrubber */}
              <div className="flex items-center gap-2.5 px-2">
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                  {L(lang, 'Evre Akışı', 'Phase Flow')}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(phaseProgress * 100)}
                  onChange={(e) => {
                    setPlaying(false);
                    setPhaseProgress(Number(e.target.value) / 100);
                  }}
                  aria-label={L(lang, 'Evre İlerleme Çubuğu', 'Phase Progress Scrubber')}
                  className="w-full accent-indigo-600"
                />
                <span className="text-[10px] font-mono tabular-nums text-slate-500 dark:text-slate-400 w-8 text-end">
                  {Math.round(phaseProgress * 100)}%
                </span>
              </div>
              {/* Color Legend */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1.5 rounded-full bg-rose-500" />
                  {L(lang, 'Anne Homoloğu (Maternal)', 'Maternal Homolog')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1.5 rounded-full bg-sky-500" />
                  {L(lang, 'Baba Homoloğu (Paternal)', 'Paternal Homolog')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  {L(lang, 'Sentrozom / Kinetokor / Kiyazma', 'Centrosome / Chiasma')}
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

              <div className="rounded-xl p-3 bg-white/70 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10">
                <div className="text-[11px] font-semibold uppercase text-slate-500">
                  {L(lang, 'Kromozom Davranışı', 'Chromosome Behavior')}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 mt-1 leading-relaxed">
                  {pickLocalized(activePhase.chromosomeBehavior, lang)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-xl p-3 bg-white/70 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10">
                  <div className="text-[11px] font-semibold uppercase text-slate-500">
                    {L(lang, 'Çekirdek Zarı', 'Nuclear Envelope')}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 mt-1">
                    {pickLocalized(activePhase.nuclearEnvelope, lang)}
                  </p>
                </div>
                <div className="rounded-xl p-3 bg-white/70 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10">
                  <div className="text-[11px] font-semibold uppercase text-slate-500">
                    {L(lang, 'İğ İplikleri / Sitokinez', 'Spindle / Cytokinesis')}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 mt-1">
                    {pickLocalized(activePhase.spindleState, lang)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl p-3 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                <div className="text-[11px] font-semibold uppercase text-amber-800 dark:text-amber-300">
                  {L(lang, 'Kontrol Noktası & Moleküler Not', 'Checkpoint & Molecular Note')}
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

const easeInOut = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const DivisionStageSvg: React.FC<{
  phaseId: string;
  progress: number;
  isDark: boolean;
  lang: string;
}> = ({ phaseId, progress, isDark, lang }) => {
  const cellFill = isDark ? '#0f172a' : '#ffffff';
  const cellStroke = isDark ? '#475569' : '#64748b';
  const nucStroke = isDark ? '#818cf8' : '#4f46e5';
  const spindleColor = isDark ? '#fbbf2466' : '#d9770666';

  const MAT = '#f43f5e'; // Maternal rose
  const PAT = '#0ea5e9'; // Paternal cyan
  const e = easeInOut(progress);
  const pulse = Math.sin(progress * Math.PI * 2);

  return (
    <svg viewBox="0 0 640 310" className="w-full h-64 sm:h-72" role="img" aria-label={`Division diagram for ${phaseId}`}>
      {/* MITOSIS STAGES */}
      {phaseId === 'mit-interphase' && (
        <g>
          <ellipse cx="320" cy="155" rx="220" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx="320" cy="155" r={76 + pulse * 2.5} fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
          <circle cx="345" cy="140" r={16 + pulse * 2} fill="#6366f1" opacity="0.45" />
          <path
            d={`M275 135 C${295 + pulse * 6} 105, 345 110, 355 145 C365 180, 285 190, 278 155`}
            stroke={MAT}
            strokeWidth={2 + e * 0.8}
            fill="none"
            opacity="0.85"
          />
          <path
            d={`M295 170 C315 135, ${360 - pulse * 6} 155, 340 190 C315 205, 275 180, 290 140`}
            stroke={PAT}
            strokeWidth={2 + e * 0.8}
            fill="none"
            opacity="0.85"
          />
          {/* Centrosome duplication & initial separation */}
          <circle cx={lerp(245, 224, e)} cy={lerp(96, 98, e)} r="7" fill="#fbbf24" />
          <circle cx={lerp(253, 274, e)} cy={lerp(93, 86, e)} r="7" fill="#fbbf24" />
          <text x="320" y="298" textAnchor="middle" fontSize="11" fill={cellStroke}>
            G1 → S → G2: Chromatin replicates (2C → 4C), 2 centrosomes ready
          </text>
        </g>
      )}

      {phaseId === 'mit-prophase' && (
        <g>
          <ellipse cx="320" cy="155" rx="220" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle
            cx="320"
            cy="155"
            r="82"
            fill={isDark ? '#1e1b4b66' : '#eef2ff88'}
            stroke={nucStroke}
            strokeWidth="2.2"
            strokeDasharray="8 6"
            opacity={lerp(0.95, 0.45, e)}
          />
          {/* Centrosomes migrating to opposite poles */}
          <circle cx={lerp(220, 145, e)} cy={lerp(105, 145, e)} r="8" fill="#fbbf24" />
          <circle cx={lerp(280, 495, e)} cy={lerp(95, 165, e)} r="8" fill="#fbbf24" />
          <line x1={lerp(220, 145, e)} y1={lerp(105, 145, e)} x2={lerp(245, 255, e)} y2="125" stroke={spindleColor} strokeWidth="2" />
          <line x1={lerp(280, 495, e)} y1={lerp(95, 165, e)} x2={lerp(345, 385, e)} y2="180" stroke={spindleColor} strokeWidth="2" />
          {/* Condensing chromosomes */}
          <XChromosome cx={288} cy={125} scale={lerp(0.75, 1, e)} leftColor={MAT} rightColor={MAT} angleDeg={lerp(-35, -15, e)} />
          <XChromosome cx={350} cy={135} scale={lerp(0.75, 1, e)} leftColor={PAT} rightColor={PAT} angleDeg={lerp(40, 20, e)} />
          <XChromosome cx={295} cy={182} scale={lerp(0.6, 0.78, e)} leftColor={MAT} rightColor={MAT} angleDeg={lerp(30, 12, e)} />
          <XChromosome cx={346} cy={184} scale={lerp(0.6, 0.78, e)} leftColor={PAT} rightColor={PAT} angleDeg={lerp(-28, -10, e)} />
        </g>
      )}

      {phaseId === 'mit-prometaphase' && (
        <g>
          <ellipse cx="320" cy="155" rx="225" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle
            cx="320"
            cy="155"
            r={lerp(82, 92, e)}
            fill="none"
            stroke={nucStroke}
            strokeWidth="1.8"
            strokeDasharray="4 10"
            opacity={lerp(0.6, 0.08, e)}
          />
          <circle cx="122" cy="155" r="8" fill="#fbbf24" />
          <circle cx="518" cy="155" r="8" fill="#fbbf24" />
          {[
            { startX: 282, endX: 308, y: 95, angleStart: 45, angleEnd: 90, c: MAT, s: 1 },
            { startX: 356, endX: 332, y: 138, angleStart: 120, angleEnd: 88, c: PAT, s: 1 },
            { startX: 288, endX: 310, y: 178, angleStart: 60, angleEnd: 92, c: MAT, s: 0.78 },
            { startX: 348, endX: 330, y: 212, angleStart: 110, angleEnd: 88, c: PAT, s: 0.78 },
          ].map((item, idx) => {
            const cx = lerp(item.startX, item.endX, e);
            return (
              <g key={idx}>
                <line x1="122" y1="155" x2={cx} y2={item.y} stroke={spindleColor} strokeWidth="2" />
                <line x1="518" y1="155" x2={cx} y2={item.y} stroke={spindleColor} strokeWidth="2" />
                <XChromosome cx={cx} cy={item.y} scale={item.s} leftColor={item.c} rightColor={item.c} angleDeg={lerp(item.angleStart, item.angleEnd, e)} />
              </g>
            );
          })}
        </g>
      )}

      {phaseId === 'mit-metaphase' && (
        <g>
          <ellipse cx="320" cy="155" rx="228" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <line x1="320" y1="40" x2="320" y2="270" stroke={isDark ? '#6366f144' : '#6366f133'} strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="115" cy="155" r="8" fill="#fbbf24" />
          <circle cx="525" cy="155" r="8" fill="#fbbf24" />
          {[
            { y: 82, c: MAT, s: 1, xOff: Math.sin(progress * Math.PI * 4) * 3 },
            { y: 130, c: PAT, s: 1, xOff: Math.cos(progress * Math.PI * 4) * 3 },
            { y: 178, c: MAT, s: 0.78, xOff: Math.sin(progress * Math.PI * 4 + 1) * 3 },
            { y: 224, c: PAT, s: 0.78, xOff: Math.cos(progress * Math.PI * 4 + 1) * 3 },
          ].map((item, idx) => (
            <g key={idx}>
              <line x1="115" y1="155" x2={320 + item.xOff} y2={item.y} stroke={spindleColor} strokeWidth="2" />
              <line x1="525" y1="155" x2={320 + item.xOff} y2={item.y} stroke={spindleColor} strokeWidth="2" />
              <XChromosome cx={320 + item.xOff} cy={item.y} scale={item.s} leftColor={item.c} rightColor={item.c} angleDeg={90} />
            </g>
          ))}
        </g>
      )}

      {phaseId === 'mit-anaphase' && (
        <g>
          <ellipse cx="320" cy="155" rx={lerp(228, 260, e)} ry={lerp(125, 115, e)} fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx={lerp(115, 92, e)} cy="155" r="8" fill="#fbbf24" />
          <circle cx={lerp(525, 548, e)} cy="155" r="8" fill="#fbbf24" />
          {[
            { y: 84, c: MAT, s: 1 },
            { y: 130, c: PAT, s: 1 },
            { y: 178, c: MAT, s: 0.78 },
            { y: 222, c: PAT, s: 0.78 },
          ].map((item, idx) => {
            const leftX = lerp(312, 198, e);
            const rightX = lerp(328, 442, e);
            const poleL = lerp(115, 92, e);
            const poleR = lerp(525, 548, e);
            return (
              <g key={idx}>
                <line x1={poleL} y1="155" x2={leftX} y2={item.y} stroke={spindleColor} strokeWidth="2" />
                <line x1={poleR} y1="155" x2={rightX} y2={item.y} stroke={spindleColor} strokeWidth="2" />
                <SingleChromatid cx={leftX} cy={item.y} scale={item.s} color={item.c} pointingLeft={true} />
                <SingleChromatid cx={rightX} cy={item.y} scale={item.s} color={item.c} pointingLeft={false} />
              </g>
            );
          })}
        </g>
      )}

      {phaseId === 'mit-telophase' && (
        <g>
          <path
            d={`M72 155 C72 72, 235 65, 320 ${lerp(90, 124, e)} C405 65, 568 72, 568 155 C568 238, 405 245, 320 ${lerp(220, 186, e)} C235 245, 72 238, 72 155 Z`}
            fill={cellFill}
            stroke={cellStroke}
            strokeWidth="3"
          />
          <circle cx="195" cy="155" r={lerp(26, 64, e)} fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" opacity={lerp(0.35, 1, e)} />
          <circle cx="445" cy="155" r={lerp(26, 64, e)} fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" opacity={lerp(0.35, 1, e)} />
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
          {[lerp(225, 188, e), lerp(415, 452, e)].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy="155" r="112" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
              <circle cx={cx} cy="155" r="58" fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
              <SingleChromatid cx={cx - 15} cy={136} color={MAT} pointingLeft />
              <SingleChromatid cx={cx + 15} cy={136} color={PAT} pointingLeft={false} />
              <SingleChromatid cx={cx - 14} cy={174} scale={0.76} color={MAT} pointingLeft />
              <SingleChromatid cx={cx + 14} cy={174} scale={0.76} color={PAT} pointingLeft={false} />
              <text x={cx} y="288" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">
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
          <circle cx="320" cy="155" r={76 + pulse * 2.5} fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2.5" />
          <path d={`M275 135 C${295 + pulse * 6} 105, 345 110, 355 145 C365 180, 285 190, 278 155`} stroke={MAT} strokeWidth={2 + e * 0.9} fill="none" />
          <path d={`M295 170 C315 135, ${360 - pulse * 6} 155, 340 190 C315 205, 275 180, 290 140`} stroke={PAT} strokeWidth={2 + e * 0.9} fill="none" />
          <circle cx={lerp(245, 226, e)} cy={lerp(96, 98, e)} r="7" fill="#fbbf24" />
          <circle cx={lerp(253, 272, e)} cy={lerp(93, 86, e)} r="7" fill="#fbbf24" />
          <text x="320" y="298" textAnchor="middle" fontSize="11" fill={cellStroke}>
            Pre-Meiotic S Phase: DNA replicated once (2n=4, 4C)
          </text>
        </g>
      )}

      {phaseId === 'mei1-prophase1' && (
        <g>
          <ellipse cx="260" cy="155" rx="205" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle
            cx="260"
            cy="155"
            r="86"
            fill={isDark ? '#1e1b4b66' : '#eef2ff88'}
            stroke={nucStroke}
            strokeWidth="2.2"
            strokeDasharray="8 6"
            opacity={lerp(0.95, 0.45, e)}
          />
          {/* Tetrad 1 Synapsis & Visible Chiasma (homologs converge then swap) */}
          <XChromosome
            cx={lerp(218, 239, e)}
            cy={126}
            leftColor={MAT}
            rightColor={MAT}
            rightTipSwapColor={progress > 0.45 ? PAT : undefined}
            angleDeg={lerp(-4, 7, e)}
          />
          <XChromosome
            cx={lerp(284, 263, e)}
            cy={126}
            leftColor={PAT}
            leftTipSwapColor={progress > 0.45 ? MAT : undefined}
            rightColor={PAT}
            angleDeg={lerp(4, -7, e)}
          />
          <circle cx={251} cy={145} r={4.5 + Math.abs(pulse) * 1.8} fill="#fbbf24" stroke="#78350f" strokeWidth="1.2" opacity={lerp(0.3, 1, e)} />

          {/* Tetrad 2 Synapsis */}
          <XChromosome
            cx={lerp(228, 246, e)}
            cy={196}
            scale={0.78}
            leftColor={MAT}
            rightColor={MAT}
            rightTipSwapColor={progress > 0.45 ? PAT : undefined}
            angleDeg={lerp(-3, 6, e)}
          />
          <XChromosome
            cx={lerp(286, 268, e)}
            cy={196}
            scale={0.78}
            leftColor={PAT}
            leftTipSwapColor={progress > 0.45 ? MAT : undefined}
            rightColor={PAT}
            angleDeg={lerp(3, -6, e)}
          />
          <circle cx={257} cy={211} r={4 + Math.abs(pulse) * 1.4} fill="#fbbf24" stroke="#78350f" strokeWidth="1" opacity={lerp(0.3, 1, e)} />

          {/* Zoom Callout Box for Chiasma Crossing-Over */}
          <rect x="478" y="42" width="148" height="226" rx="12" fill={isDark ? '#1e293b' : '#ffffff'} stroke="#f59e0b" strokeWidth="2" />
          <text x="552" y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d97706">
            {L(lang, 'Krossing-Over Detayı', 'Crossing-Over Zoom')}
          </text>
          <XChromosome
            cx={lerp(516, 530, e)}
            cy={145}
            scale={1.8}
            leftColor={MAT}
            rightColor={MAT}
            rightTipSwapColor={progress > 0.45 ? PAT : undefined}
            angleDeg={lerp(2, 10, e)}
          />
          <XChromosome
            cx={lerp(588, 574, e)}
            cy={145}
            scale={1.8}
            leftColor={PAT}
            leftTipSwapColor={progress > 0.45 ? MAT : undefined}
            rightColor={PAT}
            angleDeg={lerp(-2, -10, e)}
          />
          <circle cx={552} cy={178} r={6 + Math.abs(pulse) * 2.5} fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
          <text x="552" y="242" textAnchor="middle" fontSize="10" fontWeight="700" fill={cellStroke}>
            {progress > 0.45 ? 'Chiasma Exchange!' : 'Synapsis Pairing...'}
          </text>
        </g>
      )}

      {phaseId === 'mei1-metaphase1' && (
        <g>
          <ellipse cx="320" cy="155" rx="228" ry="125" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <line x1="320" y1="40" x2="320" y2="270" stroke="#6366f144" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="112" cy="155" r="8" fill="#fbbf24" />
          <circle cx="528" cy="155" r="8" fill="#fbbf24" />
          {[
            { y: 115, s: 1, lC: MAT, lSwap: undefined, rSwap: PAT, rC: PAT, rLSwap: MAT, rRSwap: undefined },
            { y: 195, s: 0.78, lC: PAT, lSwap: MAT, rSwap: undefined, rC: MAT, rLSwap: undefined, rRSwap: PAT },
          ].map((t, idx) => {
            const xL = lerp(276, 294, e) + pulse * 2.5;
            const xR = lerp(364, 346, e) + pulse * 2.5;
            return (
              <g key={idx}>
                <line x1="112" y1="155" x2={xL} y2={t.y} stroke={spindleColor} strokeWidth="2" />
                <line x1="528" y1="155" x2={xR} y2={t.y} stroke={spindleColor} strokeWidth="2" />
                <XChromosome cx={xL} cy={t.y} scale={t.s} leftColor={t.lC} leftTipSwapColor={t.lSwap} rightColor={t.lC} rightTipSwapColor={t.rSwap} angleDeg={90} />
                <XChromosome cx={xR} cy={t.y} scale={t.s} leftColor={t.rC} leftTipSwapColor={t.rLSwap} rightColor={t.rC} rightTipSwapColor={t.rRSwap} angleDeg={90} />
              </g>
            );
          })}
        </g>
      )}

      {phaseId === 'mei1-anaphase1' && (
        <g>
          <ellipse cx="320" cy="155" rx={lerp(228, 260, e)} ry={lerp(125, 115, e)} fill={cellFill} stroke={cellStroke} strokeWidth="3" />
          <circle cx={lerp(112, 92, e)} cy="155" r="8" fill="#fbbf24" />
          <circle cx={lerp(528, 548, e)} cy="155" r="8" fill="#fbbf24" />
          {[
            { y: 115, s: 1, lC: MAT, lRSwap: PAT, rC: PAT, rLSwap: MAT },
            { y: 195, s: 0.78, lC: PAT, lLSwap: MAT, rC: MAT, rRSwap: PAT },
          ].map((t, idx) => {
            const xL = lerp(294, 198, e);
            const xR = lerp(346, 442, e);
            const pL = lerp(112, 92, e);
            const pR = lerp(528, 548, e);
            return (
              <g key={idx}>
                <line x1={pL} y1="155" x2={xL} y2={t.y} stroke={spindleColor} strokeWidth="2" />
                <line x1={pR} y1="155" x2={xR} y2={t.y} stroke={spindleColor} strokeWidth="2" />
                <XChromosome cx={xL} cy={t.y} scale={t.s} leftColor={t.lC} leftTipSwapColor={t.lLSwap} rightColor={t.lC} rightTipSwapColor={t.lRSwap} angleDeg={90} />
                <XChromosome cx={xR} cy={t.y} scale={t.s} leftColor={t.rC} leftTipSwapColor={t.rLSwap} rightColor={t.rC} rightTipSwapColor={t.rRSwap} angleDeg={90} />
              </g>
            );
          })}
        </g>
      )}

      {(phaseId === 'mei1-telophase1' || phaseId === 'mei2-prophase2') && (
        <g>
          {[lerp(220, 190, e), lerp(420, 450, e)].map((cx, ci) => {
            const isTelo = phaseId === 'mei1-telophase1';
            const nucR = isTelo ? lerp(28, 62, e) : 62;
            const nucOp = isTelo ? lerp(0.3, 1, e) : lerp(1, 0.35, e);
            return (
              <g key={ci}>
                <circle cx={cx} cy="155" r="112" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
                <circle
                  cx={cx}
                  cy="155"
                  r={nucR}
                  fill={isDark ? '#1e1b4b88' : '#eef2ff88'}
                  stroke={nucStroke}
                  strokeWidth="2"
                  strokeDasharray={!isTelo ? '6 5' : undefined}
                  opacity={nucOp}
                />
                <XChromosome
                  cx={cx}
                  cy={130}
                  leftColor={ci === 0 ? MAT : PAT}
                  leftTipSwapColor={ci === 0 ? undefined : MAT}
                  rightColor={ci === 0 ? MAT : PAT}
                  rightTipSwapColor={ci === 0 ? PAT : undefined}
                  angleDeg={isTelo ? 0 : lerp(0, 18, e)}
                />
                <XChromosome
                  cx={cx}
                  cy={182}
                  scale={0.78}
                  leftColor={ci === 0 ? PAT : MAT}
                  leftTipSwapColor={ci === 0 ? MAT : undefined}
                  rightColor={ci === 0 ? PAT : MAT}
                  rightTipSwapColor={ci === 0 ? undefined : PAT}
                  angleDeg={isTelo ? 0 : lerp(0, -18, e)}
                />
                <text x={cx} y="288" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6366f1">
                  n = 2 (Recombinant)
                </text>
              </g>
            );
          })}
        </g>
      )}

      {phaseId === 'mei2-metaphase2' && (
        <g>
          {[190, 450].map((cx, ci) => {
            const yJit = pulse * 2.5;
            return (
              <g key={cx}>
                <circle cx={cx} cy="155" r="112" fill={cellFill} stroke={cellStroke} strokeWidth="3" />
                <line x1={cx - 86} y1="155" x2={cx + 86} y2="155" stroke="#6366f144" strokeWidth="2" strokeDasharray="5 4" />
                <circle cx={cx} cy="64" r="7" fill="#fbbf24" />
                <circle cx={cx} cy="246" r="7" fill="#fbbf24" />
                <line x1={cx} y1="64" x2={cx - 34} y2={155 + yJit} stroke={spindleColor} strokeWidth="2" />
                <line x1={cx} y1="246" x2={cx - 34} y2={155 + yJit} stroke={spindleColor} strokeWidth="2" />
                <line x1={cx} y1="64" x2={cx + 34} y2={155 - yJit} stroke={spindleColor} strokeWidth="2" />
                <line x1={cx} y1="246" x2={cx + 34} y2={155 - yJit} stroke={spindleColor} strokeWidth="2" />
                <XChromosome
                  cx={cx - 34}
                  cy={155 + yJit}
                  leftColor={ci === 0 ? MAT : PAT}
                  rightColor={ci === 0 ? MAT : PAT}
                  rightTipSwapColor={ci === 0 ? PAT : MAT}
                />
                <XChromosome
                  cx={cx + 34}
                  cy={155 - yJit}
                  scale={0.78}
                  leftColor={ci === 0 ? PAT : MAT}
                  leftTipSwapColor={ci === 0 ? MAT : PAT}
                  rightColor={ci === 0 ? PAT : MAT}
                />
              </g>
            );
          })}
        </g>
      )}

      {phaseId === 'mei2-anaphase2' && (
        <g>
          {[190, 450].map((cx, ci) => {
            const topY = lerp(148, 96, e);
            const botY = lerp(162, 214, e);
            const pTop = lerp(64, 46, e);
            const pBot = lerp(246, 264, e);
            return (
              <g key={cx}>
                <ellipse cx={cx} cy="155" rx={lerp(112, 104, e)} ry={lerp(112, 132, e)} fill={cellFill} stroke={cellStroke} strokeWidth="3" />
                <circle cx={cx} cy={pTop} r="7" fill="#fbbf24" />
                <circle cx={cx} cy={pBot} r="7" fill="#fbbf24" />
                <line x1={cx} y1={pTop} x2={cx - 28} y2={topY} stroke={spindleColor} strokeWidth="1.8" />
                <line x1={cx} y1={pTop} x2={cx + 28} y2={topY} stroke={spindleColor} strokeWidth="1.8" />
                <line x1={cx} y1={pBot} x2={cx - 28} y2={botY} stroke={spindleColor} strokeWidth="1.8" />
                <line x1={cx} y1={pBot} x2={cx + 28} y2={botY} stroke={spindleColor} strokeWidth="1.8" />
                <SingleChromatid cx={cx - 28} cy={topY} color={ci === 0 ? MAT : PAT} pointingLeft />
                <SingleChromatid cx={cx + 28} cy={topY} scale={0.78} color={ci === 0 ? PAT : MAT} tipSwapColor={ci === 0 ? MAT : PAT} pointingLeft={false} />
                <SingleChromatid cx={cx - 28} cy={botY} color={ci === 0 ? MAT : PAT} tipSwapColor={ci === 0 ? PAT : MAT} pointingLeft />
                <SingleChromatid cx={cx + 28} cy={botY} scale={0.78} color={ci === 0 ? PAT : MAT} pointingLeft={false} />
              </g>
            );
          })}
        </g>
      )}

      {phaseId === 'mei2-telophase2' && (
        <g>
          {[
            { cx: lerp(180, 145, e), cy: lerp(115, 84, e), c1: MAT, s1: undefined, c2: PAT, s2: MAT },
            { cx: lerp(460, 495, e), cy: lerp(115, 84, e), c1: MAT, s1: PAT, c2: PAT, s2: undefined },
            { cx: lerp(180, 145, e), cy: lerp(195, 226, e), c1: PAT, s1: undefined, c2: MAT, s2: PAT },
            { cx: lerp(460, 495, e), cy: lerp(195, 226, e), c1: PAT, s1: MAT, c2: MAT, s2: undefined },
          ].map((gamete, i) => (
            <g key={i}>
              <circle cx={gamete.cx} cy={gamete.cy} r="62" fill={cellFill} stroke={cellStroke} strokeWidth="2.8" />
              <circle cx={gamete.cx} cy={gamete.cy} r={lerp(20, 40, e)} fill={isDark ? '#1e1b4b' : '#eef2ff'} stroke={nucStroke} strokeWidth="2" opacity={lerp(0.4, 1, e)} />
              <SingleChromatid cx={gamete.cx - 14} cy={gamete.cy} color={gamete.c1} tipSwapColor={gamete.s1} pointingLeft />
              <SingleChromatid cx={gamete.cx + 14} cy={gamete.cy} scale={0.78} color={gamete.c2} tipSwapColor={gamete.s2} pointingLeft={false} />
              <text x={gamete.cx + 76} y={gamete.cy + 4} fontSize="11" fontWeight="700" fill="#2563eb">
                n = 2 #{i + 1}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
};
