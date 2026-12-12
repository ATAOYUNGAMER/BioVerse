import React from 'react';
import { Award, CheckCircle2, Compass, GitBranch, Sparkles, Star } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import {
  GRADE9_BADGES,
  GRADE9_QUESTS,
  PREREQUISITE_GRAPH_NODES,
} from '../../data/grade9/gamification';
import { OUTCOME_MAP } from '../../data/grade9/curriculum';
import type { Grade9SubSectionId } from '../../types/grade9';
import {
  computeLevelFromXp,
  evaluateEarnedBadges,
  getQuestProgress,
} from '../../utils/grade9Engine';

interface Grade9FunLearningViewProps {
  onJumpSubSection: (sub: Grade9SubSectionId) => void;
  onJumpToLesson: (lessonId: string) => void;
  onJumpToActivity: (activityId: string) => void;
}

export const Grade9FunLearningView: React.FC<Grade9FunLearningViewProps> = ({
  onJumpSubSection,
  onJumpToLesson,
  onJumpToActivity,
}) => {
  const { grade9Progress, updateGrade9Progress, showToast } = useBioverse();

  const levelStatus = computeLevelFromXp(grade9Progress.xp);
  const badgesWithState = evaluateEarnedBadges(GRADE9_BADGES, grade9Progress);

  const claimQuest = (questId: string, xpReward: number) => {
    updateGrade9Progress((prev) => {
      if (prev.claimedQuestIds.includes(questId)) return prev;
      return {
        ...prev,
        claimedQuestIds: [...prev.claimedQuestIds, questId],
        xp: prev.xp + xpReward,
      };
    });
    showToast(`Görev ödülü alındı (+${xpReward} XP)`);
  };

  return (
    <div className="space-y-6">
      {/* XP & Level Header */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-mono text-lg font-bold">
              S{levelStatus.level}
            </span>
            <div>
              <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                Seviye {levelStatus.level} · {levelStatus.title}
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                Eğlenceli Öğrenme, Görevler ve Uzmanlık Rozetleri
              </h2>
            </div>
          </div>
          <div className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
            Toplam {grade9Progress.xp} XP
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1 tabular-nums">
            <span>Seviye İlerlemesi</span>
            <span>{levelStatus.currentLevelXp} / {levelStatus.nextLevelXp} XP ({levelStatus.progressPct}%)</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${levelStatus.progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quests Section */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <Compass className="w-4 h-4 text-emerald-600" />
          Aktif Öğrenme Görevleri
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {GRADE9_QUESTS.map((q) => {
            const st = getQuestProgress(q, grade9Progress);
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{q.title}</span>
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      +{q.xpReward} XP
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{q.description}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                    <span>İlerleme</span>
                    <span>{st.currentValue} / {st.targetValue}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${Math.round((st.currentValue / Math.max(1, st.targetValue)) * 100)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onJumpSubSection(q.targetSubSection)}
                      className="text-xs font-semibold text-slate-700 dark:text-slate-200 underline hover:text-emerald-600"
                    >
                      İlgili Bölüme Git
                    </button>
                    {st.claimed ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Ödül Alındı
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={!st.completed}
                        onClick={() => claimQuest(q.id, q.xpReward)}
                        className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold disabled:opacity-40"
                      >
                        XP Topla
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6 Specialization Badges */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <Award className="w-4 h-4 text-amber-500" />
          6 Uzmanlık Rozeti
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {badgesWithState.map((b) => (
            <div
              key={b.id}
              className={`rounded-xl border p-4 transition ${
                b.earned
                  ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/50 opacity-85'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Star className={`w-4 h-4 ${b.earned ? 'text-amber-500 fill-amber-500' : 'text-slate-400'}`} />
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{b.title}</span>
                </div>
                <span className="font-mono text-[10px] font-semibold">
                  {b.earned ? 'KAZANILDI' : 'KİLİTLİ'}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">{b.description}</p>
              <div className="mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                Koşul: {b.criteriaText}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Connected Curriculum Prerequisite Map */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-emerald-600" />
              Bağlantılı 9. Sınıf Kavram & Önkoşul Haritası (14 Kazanım)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Her kazanım kutusuna tıklayarak doğrudan ilgili konu anlatımına veya 3D laboratuvara atlayabilirsiniz.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PREREQUISITE_GRAPH_NODES.map((node) => {
            const outcome = OUTCOME_MAP[node.outcomeId];
            const lessonDone = grade9Progress.watchedLessonIds.includes(node.lessonId);
            return (
              <div
                key={node.outcomeId}
                className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 ${
                  lessonDone
                    ? 'border-emerald-500/70 bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">{outcome.codeLabel}</span>
                    {lessonDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white mt-1">{node.shortLabel}</div>
                  {outcome.prerequisites.length > 0 && (
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                      Önkoşul: {outcome.prerequisites.map((p) => p.replace('BIY.', 'BİY.')).join(', ')}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onJumpToLesson(node.lessonId)}
                    className="flex-1 py-1 px-2 rounded-md bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold hover:opacity-90"
                  >
                    Ders
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToActivity(node.activityId)}
                    className="flex-1 py-1 px-2 rounded-md border border-emerald-600/50 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/40 inline-flex items-center justify-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" /> Etkinlik
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
