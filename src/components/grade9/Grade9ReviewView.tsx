import React, { useMemo, useState } from 'react';
import { AlertTriangle, BookCheck, CheckCircle2, FileText, FlipHorizontal2, Layers } from 'lucide-react';
import { GENERAL_REVIEW_PACKAGES } from '../../data/grade9/generalReviews';
import type { Grade9ExamSlotId } from '../../types/grade9';

interface Grade9ReviewViewProps {
  initialSlotId?: Grade9ExamSlotId;
  onJumpToWritten: (slotId: Grade9ExamSlotId) => void;
}

export const Grade9ReviewView: React.FC<Grade9ReviewViewProps> = ({
  initialSlotId = 'exam-1-1',
  onJumpToWritten,
}) => {
  const [selectedSlot, setSelectedSlot] = useState<Grade9ExamSlotId>(initialSlotId);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const pkg = useMemo(
    () => GENERAL_REVIEW_PACKAGES.find((p) => p.examSlotId === selectedSlot) ?? GENERAL_REVIEW_PACKAGES[0],
    [selectedSlot],
  );

  return (
    <div className="space-y-5">
      {/* Exam Slot Tabs */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'exam-1-1', label: '1. Dönem 1. Yazılı Tekrarı' },
            { id: 'exam-1-2', label: '1. Dönem 2. Yazılı Tekrarı' },
            { id: 'exam-2-1', label: '2. Dönem 1. Yazılı Tekrarı' },
            { id: 'exam-2-2', label: '2. Dönem 2. Yazılı Tekrarı' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSlot(s.id as Grade9ExamSlotId)}
              className={`px-3 py-2 rounded-lg border text-xs font-semibold transition ${
                selectedSlot === s.id
                  ? 'border-slate-900 dark:border-emerald-500 bg-slate-900 dark:bg-emerald-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onJumpToWritten(selectedSlot)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
        >
          <FileText className="w-3.5 h-3.5" />
          Bu Yazılının Denemelerine Geç
        </button>
      </div>

      {/* Header */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookCheck className="w-5 h-5 text-emerald-600" />
          {pkg.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{pkg.subtitle}</p>

        {/* Summary Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          {pkg.summaryHighlights.map((sh) => (
            <div key={sh.topic} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5">
              <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                {sh.outcomeId.replace('BIY.', 'BİY.')}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 mb-2">{sh.topic}</div>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {sh.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {pkg.comparisonTables.map((tb) => (
          <div key={tb.title} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600" />
              {tb.title}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    {tb.headers.map((h) => (
                      <th key={h} className="px-3 py-2 text-start font-semibold text-slate-700 dark:text-slate-300">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tb.rows.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-b-0 border-slate-100 dark:border-slate-800">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className={`px-3 py-2 text-slate-700 dark:text-slate-300 ${cIdx === 0 ? 'font-semibold text-slate-900 dark:text-white' : ''}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* Confused Pairs & Exam Warnings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Karıştırılan Kavram Çiftleri</h3>
          <div className="space-y-3">
            {pkg.confusedPairs.map((cp) => (
              <div key={cp.pairTitle} className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 bg-slate-50/70 dark:bg-slate-950">
                <div className="text-xs font-bold text-slate-900 dark:text-white mb-2">{cp.pairTitle}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5">
                    <div className="font-bold text-sky-700 dark:text-sky-400">{cp.leftLabel}</div>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">{cp.leftFact}</p>
                  </div>
                  <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5">
                    <div className="font-bold text-emerald-700 dark:text-emerald-400">{cp.rightLabel}</div>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">{cp.rightFact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20 p-5">
            <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5 mb-2.5">
              <AlertTriangle className="w-4 h-4" /> Sınav Tuzaklarına Dikkat
            </h3>
            <ul className="space-y-2 text-xs text-slate-800 dark:text-slate-200">
              {pkg.examWarnings.map((w) => (
                <li key={w} className="rounded-lg bg-white/80 dark:bg-slate-900 border border-amber-200/60 dark:border-amber-900/40 p-2.5">
                  {w}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-3">
              <FlipHorizontal2 className="w-4 h-4 text-emerald-600" /> Hızlı Hatırlama Kartları
            </h3>
            <div className="space-y-2">
              {pkg.quickRecallCards.map((card) => {
                const flipped = Boolean(flippedCards[card.id]);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setFlippedCards((prev) => ({ ...prev, [card.id]: !prev[card.id] }))}
                    className={`w-full text-start rounded-lg border p-3 text-xs transition ${
                      flipped
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase opacity-70 mb-0.5">
                      {flipped ? 'Cevap (Gizlemek için tıkla)' : 'Soru (Cevabı görmek için tıkla)'}
                    </div>
                    <div className="font-semibold">{flipped ? card.back : card.front}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Worked Examples */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Çözümlü Örnek Sorular</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pkg.solvedExamples.map((ex) => (
            <div key={ex.title} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{ex.title}</div>
              <div className="text-xs font-semibold text-slate-900 dark:text-white">{ex.question}</div>
              <ol className="list-decimal ps-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {ex.solutionSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 pt-1 border-t border-slate-200 dark:border-slate-800">
                Özet Kural: {ex.finalTakeaway}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
