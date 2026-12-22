import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Layers,
  Maximize2,
  Microscope,
  Minimize2,
  RotateCcw,
  Scissors,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { CELL_ARCHITECTURES, type CellModelId } from '../../data/flagshipLabsData';
import { pickLocalized } from '../../i18n/translations';
import { locText as L } from '../../i18n/translationStore';

type LabelMode = 'selected' | 'all' | 'off';

interface CellLabMobileIslandProps {
  lang: string;
  cellId: CellModelId;
  onSelectCell: (id: CellModelId) => void;
  labelMode: LabelMode;
  onCycleLabelMode: () => void;
  exploded: boolean;
  onToggleExploded: () => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  cutawayPct: number;
  onCutawayChange: (pct: number) => void;
  onResetCamera: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const CHIP =
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition';
const CHIP_IDLE = 'border-white/10 bg-white/[0.05] text-slate-200 hover:bg-white/12';
const SECTION_TITLE = 'text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5';

/**
 * 3D Hücre Laboratuvarı'nın telefona özel Dinamik Ada'sı.
 * Kapalıyken üstteki gezinme adası gibi kompakt bir kapsüldür; açıldığında
 * hücre türleri, katmanlar, etiket ve görünüm kontrollerini tek panelde toplar.
 * Masaüstünde render edilmez (sm:hidden).
 */
export const CellLabMobileIsland: React.FC<CellLabMobileIslandProps> = ({
  lang,
  cellId,
  onSelectCell,
  labelMode,
  onCycleLabelMode,
  exploded,
  onToggleExploded,
  autoRotate,
  onToggleAutoRotate,
  cutawayPct,
  onCutawayChange,
  onResetCamera,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const [open, setOpen] = useState(false);
  const [specializedOpen, setSpecializedOpen] = useState(false);

  const activeCell = CELL_ARCHITECTURES.find((c) => c.id === cellId) ?? CELL_ARCHITECTURES[0];
  const coreCells = CELL_ARCHITECTURES.filter((c) => c.category === 'core');
  const specializedCells = CELL_ARCHITECTURES.filter((c) => c.category === 'specialized');
  const selectedSpecialized = specializedCells.find((c) => c.id === cellId) ?? null;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) setSpecializedOpen(false);
  }, [open]);

  const selectCell = (id: CellModelId) => {
    onSelectCell(id);
    setOpen(false);
  };

  const labelText =
    labelMode === 'selected'
      ? L(lang, 'Etiket: Seçili', 'Label: Selected')
      : labelMode === 'all'
        ? L(lang, 'Etiket: Tümü', 'Label: All')
        : L(lang, 'Etiket: Kapalı', 'Label: Off');

  return (
    <div className="sm:hidden">
      {/* Kapalı Dinamik Ada Kapsülü */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={L(lang, '3D Hücre Menüsü', '3D Cell Menu')}
          className="relative inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-slate-950 via-teal-950/90 to-slate-950 text-white px-2.5 py-1.5 border border-cyan-400/25 ring-1 ring-inset ring-white/10 shadow-[0_10px_28px_rgba(8,51,68,0.45)] active:scale-95 touch-manipulation select-none transition-transform duration-100 max-w-[240px]"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute -inset-0.5 rounded-full bg-cyan-400/30" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-300" />
          </span>
          <Microscope className="w-4 h-4 text-cyan-300 shrink-0" />
          <span className="text-[11px] font-semibold tracking-tight truncate">
            {pickLocalized(activeCell.title, lang)}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
              open ? 'rotate-180 text-cyan-300' : ''
            }`}
          />
        </button>
      </div>

      {/* Genişlemiş Ada Paneli */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="fixed inset-0 z-50 flex items-start justify-center pt-2.5 px-4">
                <motion.button
                  type="button"
                  aria-label={L(lang, 'Menüyü kapat', 'Close menu')}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="fixed inset-0 bg-slate-950/65 touch-manipulation"
                />

                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={L(lang, '3D Hücre Kontrolleri', '3D Cell Controls')}
                  initial={{ opacity: 0, scale: 0.96, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="relative z-10 w-full max-w-sm rounded-3xl bg-slate-950 text-white border border-white/15 shadow-[0_24px_60px_rgba(2,6,23,0.7)] p-3.5 space-y-3 max-h-[78vh] overflow-y-auto overscroll-contain"
                >
              {/* Başlık */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300/90">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                    <span className="truncate">Bioverse · {activeCell.domainLabel}</span>
                  </div>
                  <h3 className="mt-0.5 text-sm font-bold truncate">
                    {pickLocalized(activeCell.title, lang)}
                  </h3>
                  <p className="text-[10px] font-mono text-slate-400">{activeCell.sizeRange}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={L(lang, 'Kapat', 'Close')}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 shrink-0 transition"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Hücre Türü */}
              <div className="pt-2 border-t border-white/10">
                <div className={SECTION_TITLE}>{L(lang, 'Hücre Türü', 'Cell Type')}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {coreCells.map((c) => {
                    const active = c.id === cellId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => selectCell(c.id)}
                        className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold text-start transition ${
                          active
                            ? 'bg-cyan-500/20 border-cyan-400/60 text-white'
                            : 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-white/12'
                        }`}
                      >
                        {pickLocalized(c.title, lang)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Özelleşmiş Hücreler (aşağı kaydırılan liste) */}
              <div className="pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSpecializedOpen((prev) => !prev)}
                  aria-expanded={specializedOpen}
                  className="w-full flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-start hover:bg-white/10 transition"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                    <span className="text-[11px] font-semibold truncate">
                      {selectedSpecialized
                        ? pickLocalized(selectedSpecialized.title, lang)
                        : L(lang, 'Özelleşmiş Hücreler', 'Specialized Cells')}
                    </span>
                    {!selectedSpecialized && (
                      <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] font-bold text-slate-300 shrink-0">
                        +{specializedCells.length}
                      </span>
                    )}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform ${
                      specializedOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {specializedOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1.5 max-h-52 overflow-y-auto space-y-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5">
                        {specializedCells.map((c) => {
                          const active = c.id === cellId;
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => selectCell(c.id)}
                              className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-start transition ${
                                active
                                  ? 'bg-cyan-600/20 text-cyan-200'
                                  : 'text-slate-200 hover:bg-white/10'
                              }`}
                            >
                              <span className="min-w-0">
                                <span className="block text-[11px] font-semibold truncate">
                                  {pickLocalized(c.title, lang)}
                                </span>
                                <span className="block text-[9px] font-mono text-slate-400 truncate">
                                  {c.domainLabel} · {c.sizeRange}
                                </span>
                              </span>
                              {active && <Check className="w-3.5 h-3.5 text-cyan-300 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Görünüm & Etiket */}
              <div className="pt-2 border-t border-white/10">
                <div className={SECTION_TITLE}>
                  {L(lang, 'Görünüm & Etiket', 'View & Label')}
                </div>
                <div className="flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={onToggleExploded}
                    className={`${CHIP} ${
                      exploded
                        ? 'bg-amber-400/20 border-amber-300/60 text-amber-200'
                        : CHIP_IDLE
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    {L(lang, 'Katmanları Ayır', 'Explode')}
                  </button>
                  <button
                    type="button"
                    onClick={onCycleLabelMode}
                    className={`${CHIP} ${
                      labelMode !== 'off'
                        ? 'bg-blue-400/20 border-blue-300/60 text-blue-200'
                        : CHIP_IDLE
                    }`}
                  >
                    <Tag className="w-3 h-3" />
                    {labelText}
                  </button>
                  <button
                    type="button"
                    onClick={onToggleAutoRotate}
                    className={`${CHIP} ${
                      autoRotate
                        ? 'bg-cyan-400/20 border-cyan-300/60 text-cyan-200'
                        : CHIP_IDLE
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {L(lang, 'Otomatik Dönüş', 'Orbit Spin')}
                  </button>
                  <button type="button" onClick={onResetCamera} className={`${CHIP} ${CHIP_IDLE}`}>
                    <RotateCcw className="w-3 h-3" />
                    {L(lang, 'Kamerayı Sıfırla', 'Reset Camera')}
                  </button>
                  <button type="button" onClick={onToggleFullscreen} className={`${CHIP} ${CHIP_IDLE}`}>
                    {isFullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                    {L(lang, 'Tam Ekran', 'Fullscreen')}
                  </button>
                </div>

                <label className="mt-2.5 flex items-center gap-2 text-[10px] font-mono text-slate-300">
                  <Scissors className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                  <span className="shrink-0">
                    {L(lang, 'Kesit', 'Cutaway')} {cutawayPct}%
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={95}
                    value={cutawayPct}
                    onChange={(e) => onCutawayChange(Number(e.target.value))}
                    className="flex-1 min-w-0 accent-cyan-400"
                  />
                </label>
              </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
};
