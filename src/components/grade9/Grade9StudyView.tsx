import React, { useMemo, useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw, X } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { OUTCOME_MAP } from '../../data/grade9/curriculum';
import { WRITTEN_EXAMS_BY_SLOT } from '../../data/grade9/writtenExams';
import type { Grade9ExamSlotId } from '../../types/grade9';

const SLOTS: Array<{ id: Grade9ExamSlotId; short: string; label: string }> = [
  { id: 'exam-1-1', short: '1.D · 1.Y', label: '1. Dönem 1. Yazılı' },
  { id: 'exam-1-2', short: '1.D · 2.Y', label: '1. Dönem 2. Yazılı' },
  { id: 'exam-2-1', short: '2.D · 1.Y', label: '2. Dönem 1. Yazılı' },
  { id: 'exam-2-2', short: '2.D · 2.Y', label: '2. Dönem 2. Yazılı' },
];

const KNOWN_PREFIX = 'study-known:';
const REPEAT_PREFIX = 'study-repeat:';

export const Grade9StudyView: React.FC = () => {
  const { grade9Progress, updateGrade9Progress, loc, showToast } = useBioverse();
  const [slot, setSlot] = useState<Grade9ExamSlotId>('exam-1-1');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<'all' | 'unseen' | 'repeat'>('all');

  const questions = useMemo(
    () =>
      WRITTEN_EXAMS_BY_SLOT[slot].flatMap((paper) =>
        paper.questions.map((q) => ({ ...q, paperNumber: paper.paperNumber })),
      ),
    [slot],
  );

  const knownSet = useMemo(
    () => new Set(grade9Progress.completedMiniChecks.filter((id) => id.startsWith(KNOWN_PREFIX))),
    [grade9Progress.completedMiniChecks],
  );
  const repeatSet = useMemo(
    () => new Set(grade9Progress.completedMiniChecks.filter((id) => id.startsWith(REPEAT_PREFIX))),
    [grade9Progress.completedMiniChecks],
  );

  const visible = questions.filter((q) => {
    if (filter === 'unseen') return !knownSet.has(`${KNOWN_PREFIX}${q.id}`) && !repeatSet.has(`${REPEAT_PREFIX}${q.id}`);
    if (filter === 'repeat') return repeatSet.has(`${REPEAT_PREFIX}${q.id}`);
    return true;
  });

  const knownCount = questions.filter((q) => knownSet.has(`${KNOWN_PREFIX}${q.id}`)).length;
  const repeatCount = questions.filter((q) => repeatSet.has(`${REPEAT_PREFIX}${q.id}`)).length;
  const pct = questions.length ? Math.round((knownCount / questions.length) * 100) : 0;

  const mark = (questionId: string, status: 'known' | 'repeat') => {
    const knownKey = `${KNOWN_PREFIX}${questionId}`;
    const repeatKey = `${REPEAT_PREFIX}${questionId}`;
    updateGrade9Progress((prev) => {
      const filtered = prev.completedMiniChecks.filter((id) => id !== knownKey && id !== repeatKey);
      const next = [...filtered, status === 'known' ? knownKey : repeatKey];
      return {
        ...prev,
        completedMiniChecks: next,
        xp: prev.xp + (status === 'known' && !prev.completedMiniChecks.includes(knownKey) ? 5 : 0),
      };
    });
    if (status === 'known') showToast(loc({ tr: 'Harika! +5 XP', en: 'Great! +5 XP' }));
  };

  const toggleReveal = (id: string) => setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-black text-slate-900 dark:text-white">
              {loc({ tr: 'Yazılıya Çalışma Modu', en: 'Written Exam Study Mode' })}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {loc({
                tr: 'Soruyu oku, kendi cevabını yaz, sonra “Cevabı Göster” ile karşılaştır.',
                en: 'Read the question, write your own answer, then compare with “Show Answer”.',
              })}
            </p>
          </div>
          <div className="text-xs font-mono text-emerald-700 dark:text-emerald-300">
            {knownCount} / {questions.length} {loc({ tr: 'çalışıldı', en: 'studied' })}
          </div>
        </div>

        <div className="mt-3 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all" style={{ width: `${pct}%` }} />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {SLOTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setSlot(s.id);
                setRevealed({});
              }}
              title={s.label}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                slot === s.id
                  ? 'bg-slate-900 dark:bg-emerald-600 text-white border-transparent'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              {s.short}
            </button>
          ))}
          <span className="mx-1 h-4 w-px bg-slate-200 dark:bg-slate-700" />
          {([
            { id: 'all', label: loc({ tr: 'Tümü', en: 'All' }) },
            { id: 'unseen', label: loc({ tr: 'Çalışılmamış', en: 'Unseen' }) },
            { id: 'repeat', label: loc({ tr: 'Tekrar Et', en: 'To Repeat' }) },
          ] as const).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                filter === f.id
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
              }`}
            >
              {f.label}
              {f.id === 'repeat' && repeatCount > 0 ? ` (${repeatCount})` : ''}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
          {loc({ tr: 'Bu filtrede soru kalmadı. Filtreyi değiştir ya da başka bir yazılı seç.', en: 'No questions left in this filter. Change the filter or pick another exam.' })}
        </div>
      )}

      <ol className="space-y-3">
        {visible.map((question, index) => {
          const isOpen = Boolean(revealed[question.id]);
          const isKnown = knownSet.has(`${KNOWN_PREFIX}${question.id}`);
          const isRepeat = repeatSet.has(`${REPEAT_PREFIX}${question.id}`);
          return (
            <li
              key={question.id}
              className={`rounded-2xl border bg-white dark:bg-slate-900 p-4 sm:p-5 transition ${
                isKnown
                  ? 'border-emerald-300 dark:border-emerald-800'
                  : isRepeat
                    ? 'border-amber-300 dark:border-amber-800'
                    : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                    {loc({ tr: 'Soru', en: 'Q' })} {index + 1}
                  </span>
                  <span className="text-slate-400">Prova {question.paperNumber}</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                    {OUTCOME_MAP[question.outcomeId]?.codeLabel ?? question.outcomeId}
                  </span>
                  <span className="text-slate-400">{question.points} {loc({ tr: 'puan', en: 'pts' })}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleReveal(question.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {isOpen ? loc({ tr: 'Cevabı Gizle', en: 'Hide Answer' }) : loc({ tr: 'Cevabı Göster', en: 'Show Answer' })}
                </button>
              </div>

              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">{question.prompt}</p>

              {isOpen && (
                <div className="mt-3 space-y-2">
                  <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 p-3">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">
                      {loc({ tr: 'Örnek Cevap', en: 'Model Answer' })}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{question.modelAnswer}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {question.keyPoints.map((point) => (
                      <span
                        key={point}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-slate-600 dark:text-slate-300"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => mark(question.id, 'known')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                    isKnown
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                  }`}
                >
                  <Check className="w-3 h-3" /> {loc({ tr: 'Bildim', en: 'I knew it' })}
                </button>
                <button
                  type="button"
                  onClick={() => mark(question.id, 'repeat')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                    isRepeat
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                  }`}
                >
                  {isRepeat ? <RotateCcw className="w-3 h-3" /> : <X className="w-3 h-3" />}
                  {loc({ tr: 'Tekrar Et', en: 'Repeat later' })}
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
