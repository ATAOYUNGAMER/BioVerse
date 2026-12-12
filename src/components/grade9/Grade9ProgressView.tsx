import React from 'react';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
} from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { OUTCOME_MAP } from '../../data/grade9/curriculum';
import { GRADE9_LESSONS } from '../../data/grade9/lessons';
import { WRITTEN_EXAMS_BY_SLOT } from '../../data/grade9/writtenExams';
import type { Grade9ExamSlotId } from '../../types/grade9';
import { computeLevelFromXp } from '../../utils/grade9Engine';

interface Grade9ProgressViewProps {
  onJumpToLesson: (lessonId: string) => void;
  onJumpToWritten: (slotId: Grade9ExamSlotId) => void;
}

export const Grade9ProgressView: React.FC<Grade9ProgressViewProps> = ({
  onJumpToLesson,
  onJumpToWritten,
}) => {
  const { grade9Progress, resetGrade9Progress, showToast } = useBioverse();

  const level = computeLevelFromXp(grade9Progress.xp);
  const completedWrittens = Object.values(grade9Progress.writtenAttempts);
  const avgTestPct =
    grade9Progress.testHistory.length > 0
      ? Math.round(
          grade9Progress.testHistory.reduce((acc, a) => acc + a.percentage, 0) /
            grade9Progress.testHistory.length,
        )
      : 0;

  // Aggregate weak outcomes across test history
  const weakCounts = new Map<string, number>();
  for (const att of grade9Progress.testHistory) {
    for (const w of att.weakOutcomes) {
      weakCounts.set(w, (weakCounts.get(w) ?? 0) + 1);
    }
  }
  const topWeakOutcomes = Array.from(weakCounts.entries()).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-600" />
            9. Sınıf Biyoloji Öğrenme İlerlemesi
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Tüm ders, test, 3D etkinlik ve yazılı puanlarınız tarayıcıda yerel olarak saklanır.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            resetGrade9Progress();
            showToast('9. Sınıf ilerleme verileri sıfırlandı.');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-300 dark:border-rose-900/60 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          İlerlemeyi Sıfırla
        </button>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Tamamlanan Dersler</span>
            <BookOpen className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-2 tabular-nums">
            {grade9Progress.watchedLessonIds.length} / {GRADE9_LESSONS.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Bitirilen Etkinlik</span>
            <Activity className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-2 tabular-nums">
            {grade9Progress.completedActivityIds.length} / 9
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Test Başarı Ort.</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-2 tabular-nums">
            %{avgTestPct}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Seviye & XP</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-2 tabular-nums">
            S{level.level} · {grade9Progress.xp} XP
          </div>
        </div>
      </div>

      {/* Written Exams Summary */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
          <ClipboardCheck className="w-4 h-4 text-emerald-600" />
          Açık Uçlu Yazılı Sınav Puanları ({completedWrittens.length} / 12 Deneme Kayıtlı)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {(['exam-1-1', 'exam-1-2', 'exam-2-1', 'exam-2-2'] as Grade9ExamSlotId[]).map((slotId) => {
            const papers = WRITTEN_EXAMS_BY_SLOT[slotId];
            return (
              <div key={slotId} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {slotId === 'exam-1-1'
                      ? '1. Dönem 1. Yazılı'
                      : slotId === 'exam-1-2'
                        ? '1. Dönem 2. Yazılı'
                        : slotId === 'exam-2-1'
                          ? '2. Dönem 1. Yazılı'
                          : '2. Dönem 2. Yazılı'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onJumpToWritten(slotId)}
                    className="text-[11px] font-semibold text-emerald-600 hover:underline"
                  >
                    Aç
                  </button>
                </div>
                <div className="space-y-1.5">
                  {papers.map((p) => {
                    const rec = grade9Progress.writtenAttempts[p.id];
                    return (
                      <div key={p.id} className="flex items-center justify-between text-xs">
                        <span className="text-slate-600 dark:text-slate-300">{p.paperNumber}. Deneme</span>
                        <span className="font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                          {rec ? `${rec.totalScore}/100` : '—'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Test History & Weak Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            Son Test Çöz Oturumları
          </h3>
          {grade9Progress.testHistory.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Henüz Test Çöz oturumu tamamlanmadı.
            </p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {grade9Progress.testHistory.map((att) => (
                <div key={att.id} className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 text-xs">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {att.outcomeFilter === 'all' ? 'Tüm 9. Sınıf' : att.outcomeFilter.replace('BIY.', 'BİY.')} ({att.difficultyFilter})
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                      {att.correctCount}D / {att.wrongCount}Y / {att.blankCount}B · {att.durationSeconds} sn
                    </div>
                  </div>
                  <div className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    %{att.percentage}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            Zayıf Kalan Kazanımlar & Çalışma Tavsiyesi
          </h3>
          {topWeakOutcomes.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Test Çöz oturumlarında hata yaptığınız kazanımlar burada otomatik listelenir.
            </p>
          ) : (
            <div className="space-y-2">
              {topWeakOutcomes.map(([oid, count]) => {
                const outcome = OUTCOME_MAP[oid as keyof typeof OUTCOME_MAP];
                if (!outcome) return null;
                return (
                  <div key={oid} className="flex items-center justify-between gap-2 rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 p-2.5 text-xs">
                    <div>
                      <span className="font-mono font-bold text-slate-900 dark:text-white">{outcome.codeLabel}</span>{' '}
                      — {outcome.title}{' '}
                      <span className="text-slate-500">({count}× hata)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(outcome.relatedLessonIds[0])}
                      className="px-2.5 py-1 rounded bg-slate-900 dark:bg-emerald-600 text-white text-[11px] font-semibold shrink-0"
                    >
                      Dersi Aç
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
