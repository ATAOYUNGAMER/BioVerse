import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileQuestion,
  FlaskConical,
  Lightbulb,
  NotebookPen,
  Search,
} from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { OUTCOME_MAP } from '../../data/grade9/curriculum';
import { GRADE9_LESSONS } from '../../data/grade9/lessons';
import type { Grade9ExamSlotId, Grade9Lesson, Grade9SubSectionId } from '../../types/grade9';
import { Grade9VideoPlayer } from './Grade9VideoPlayer';

interface Grade9LessonsViewProps {
  initialLessonId?: string | null;
  onJumpSubSection: (sub: Grade9SubSectionId) => void;
}

const EXAM_FILTERS: Array<{ id: 'all' | Grade9ExamSlotId; label: string }> = [
  { id: 'all', label: 'Tümü' },
  { id: 'exam-1-1', label: '1. Dönem 1. Yazılı' },
  { id: 'exam-1-2', label: '1. Dönem 2. Yazılı' },
  { id: 'exam-2-1', label: '2. Dönem 1. Yazılı' },
  { id: 'exam-2-2', label: '2. Dönem 2. Yazılı' },
];

const STUDY_TABS = [
  { id: 'objectives', label: 'Kazanımlar', icon: CheckCircle2 },
  { id: 'concepts', label: 'Kavramlar', icon: BookOpen },
  { id: 'mistakes', label: 'Hatalar', icon: AlertTriangle },
  { id: 'tips', label: 'İpuçları', icon: Lightbulb },
  { id: 'notes', label: 'Notlar', icon: NotebookPen },
] as const;

export const Grade9LessonsView: React.FC<Grade9LessonsViewProps> = ({
  initialLessonId,
  onJumpSubSection,
}) => {
  const { grade9Progress, updateGrade9Progress, showToast, loc } = useBioverse();

  const [examFilter, setExamFilter] = useState<'all' | Grade9ExamSlotId>('all');
  const [query, setQuery] = useState('');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    if (initialLessonId && GRADE9_LESSONS.some((l) => l.id === initialLessonId)) return initialLessonId;
    return GRADE9_LESSONS[0].id;
  });

  useEffect(() => {
    if (initialLessonId && GRADE9_LESSONS.some((l) => l.id === initialLessonId)) {
      setSelectedLessonId(initialLessonId);
    }
  }, [initialLessonId]);

  const activeLesson: Grade9Lesson = useMemo(
    () => GRADE9_LESSONS.find((l) => l.id === selectedLessonId) ?? GRADE9_LESSONS[0],
    [selectedLessonId],
  );

  const filteredLessons = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('tr-TR');
    return GRADE9_LESSONS.filter((l) => {
      const matchesSlot = examFilter === 'all' || l.examSlotId === examFilter;
      const matchesTerm =
        !term ||
        l.title.toLocaleLowerCase('tr-TR').includes(term) ||
        l.subtitle.toLocaleLowerCase('tr-TR').includes(term);
      return matchesSlot && matchesTerm;
    });
  }, [examFilter, query]);

  const [studyTab, setStudyTab] = useState<(typeof STUDY_TABS)[number]['id']>('objectives');
  const [miniAnswers, setMiniAnswers] = useState<Record<string, number>>({});

  const markLessonCompleted = useCallback(
    (lessonId: string) => {
      updateGrade9Progress((prev) => {
        const alreadyWatched = prev.watchedLessonIds.includes(lessonId);
        return {
          ...prev,
          watchedLessonIds: alreadyWatched ? prev.watchedLessonIds : [...prev.watchedLessonIds, lessonId],
          xp: alreadyWatched ? prev.xp : prev.xp + 40,
        };
      });
      showToast('Konu anlatımı tamamlandı (+40 XP)');
    },
    [updateGrade9Progress, showToast],
  );

  const handleVideoSceneChange = useCallback(
    (index: number) => {
      updateGrade9Progress((prev) => {
        if (prev.lessonLastScene[activeLesson.id] === index) return prev;
        return { ...prev, lessonLastScene: { ...prev.lessonLastScene, [activeLesson.id]: index } };
      });
    },
    [activeLesson.id, updateGrade9Progress],
  );

  const initialVideoScene = Math.min(
    grade9Progress.lessonLastScene[activeLesson.id] ?? 0,
    Math.max(0, activeLesson.scenes.length - 1),
  );

  const handleMiniAnswer = (checkId: string, optionIdx: number, isCorrect: boolean) => {
    setMiniAnswers((prev) => ({ ...prev, [checkId]: optionIdx }));
    if (isCorrect) {
      updateGrade9Progress((prev) => {
        const already = prev.completedMiniChecks.includes(checkId);
        return {
          ...prev,
          completedMiniChecks: already ? prev.completedMiniChecks : [...prev.completedMiniChecks, checkId],
          xp: already ? prev.xp : prev.xp + 15,
        };
      });
    }
  };

  const isWatched = grade9Progress.watchedLessonIds.includes(activeLesson.id);
  const outcome = OUTCOME_MAP[activeLesson.outcomeId];
  const watchedCount = grade9Progress.watchedLessonIds.length;
  const progressPct = Math.round((watchedCount / GRADE9_LESSONS.length) * 100);
  const activeIndex = GRADE9_LESSONS.findIndex((l) => l.id === activeLesson.id);
  // Yazılı filtresi seçiliyken her yazılının konu anlatımları 1'den başlar.
  const activeGroup = examFilter === 'all'
    ? GRADE9_LESSONS
    : GRADE9_LESSONS.filter((l) => l.examSlotId === examFilter);
  const activeGroupIndex = activeGroup.findIndex((l) => l.id === activeLesson.id);
  const lessonPosition = activeGroupIndex >= 0 ? activeGroupIndex + 1 : activeIndex + 1;
  const lessonTotal = activeGroup.length || GRADE9_LESSONS.length;
  const prevLesson = activeGroupIndex > 0 ? activeGroup[activeGroupIndex - 1] : null;
  const nextLesson =
    activeGroupIndex >= 0 && activeGroupIndex < activeGroup.length - 1 ? activeGroup[activeGroupIndex + 1] : null;
  const selectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setStudyTab('objectives');
  };
  const handleExamFilter = (next: 'all' | Grade9ExamSlotId) => {
    setExamFilter(next);
    if (next === 'all') return;
    const group = GRADE9_LESSONS.filter((l) => l.examSlotId === next);
    if (group.length && !group.some((l) => l.id === selectedLessonId)) {
      selectLesson(group[0].id);
    }
  };

  return (
    <div className="space-y-4">
      {/* ============ 1. DERS RAYI ============ */}
      <section className="bio-card rounded-[2.2rem] sm:rounded-[2.8rem] p-3 sm:p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white grid place-items-center ring-1 ring-white/20 shadow-[0_12px_26px_-12px_rgba(37,99,235,0.65)]">
              <BookOpen className="w-4 h-4" />
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {loc({ tr: 'Konular', en: 'Lessons' })}
            </span>
            <span className="rounded-full border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
              {watchedCount}/{GRADE9_LESSONS.length}
            </span>
          </div>

          <div className="flex-1 flex flex-col sm:flex-row gap-2 min-w-0">
            <div className="relative sm:w-56 shrink-0">
              <Search className="w-3.5 h-3.5 absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={loc({ tr: 'Konu ara', en: 'Search lessons' })}
                className="w-full ps-9 pe-4 py-2.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition"
              />
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 min-w-0">
              {EXAM_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleExamFilter(f.id)}
                  className={`px-3 py-2 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 transition border ${
                    examFilter === f.id
                      ? 'bio-cta border-transparent text-white'
                      : 'border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 hover:border-blue-500/40'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="h-1.5 rounded-full bg-slate-900/[0.06] dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1.5">
          {filteredLessons.length === 0 && (
            <p className="px-2 py-3 text-center text-xs text-slate-500 dark:text-slate-400 w-full">
              Bu filtrede ders yok.
            </p>
          )}
          {filteredLessons.map((lesson) => {
            const active = lesson.id === activeLesson.id;
            const done = grade9Progress.watchedLessonIds.includes(lesson.id);
            const groupList = examFilter === 'all' ? GRADE9_LESSONS : GRADE9_LESSONS.filter((l) => l.examSlotId === examFilter);
            const order = groupList.findIndex((l) => l.id === lesson.id) + 1;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => selectLesson(lesson.id)}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full border px-2 py-1.5 pe-4 text-start transition ${
                  active
                    ? 'bio-cta border-transparent text-white'
                    : 'border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-blue-500/40'
                }`}
              >
                <span
                  className={`w-7 h-7 shrink-0 rounded-full grid place-items-center text-[11px] font-bold tabular-nums ${
                    active
                      ? 'bg-white/20 text-white'
                      : done
                        ? 'bg-blue-600/15 text-blue-700 dark:text-blue-300'
                        : 'bg-slate-900/[0.06] dark:bg-white/10 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {done && !active ? <CheckCircle2 className="w-3.5 h-3.5" /> : order}
                </span>
                <span className="text-[12px] font-semibold max-w-[170px] sm:max-w-[220px] truncate">
                  {lesson.title}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ============ 2. ANA İÇERİK ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-8 space-y-4 min-w-0">
          {/* Başlık kartı */}
          <section className="bio-card relative overflow-hidden rounded-[2.2rem] sm:rounded-[2.8rem] p-5 sm:p-6">
            <div className="bio-orb -top-20 -end-10 h-48 w-48 bg-cyan-400/20 dark:bg-cyan-500/15" aria-hidden="true" />
            <div className="relative flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                  <span className="rounded-full bg-blue-600/10 px-2.5 py-1 font-mono text-blue-700 dark:text-blue-300 ring-1 ring-blue-500/15">
                    {outcome?.codeLabel}
                  </span>
                  <span className="rounded-full bg-slate-900/[0.05] dark:bg-white/[0.06] px-2.5 py-1 text-slate-500 dark:text-slate-400">
                    Konu {lessonPosition}/{lessonTotal}
                  </span>
                  {isWatched && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      Tamamlandı
                    </span>
                  )}
                </div>
                <h1 className="mt-2.5 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                  {activeLesson.title}
                </h1>
                <p className="mt-1.5 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeLesson.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => markLessonCompleted(activeLesson.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                  isWatched
                    ? 'bio-cta text-white'
                    : 'border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:border-blue-500/50'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isWatched ? 'Tamamlandı' : 'Tamamla'}
              </button>
            </div>
          </section>

          {/* Video kartı */}
          <section className="bio-card rounded-[2.2rem] sm:rounded-[2.8rem] p-4 sm:p-5">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-[11px] font-bold text-white ring-1 ring-white/20">
                1
              </span>
              Video anlatım
              <span className="ms-auto text-[11px] font-normal text-slate-400 tabular-nums">
                {activeLesson.estimatedMinutes} dk
              </span>
            </p>
            <Grade9VideoPlayer
              key={activeLesson.id}
              lessonId={activeLesson.id}
              title={activeLesson.title}
              initialSceneIndex={initialVideoScene}
              onCompleted={() => markLessonCompleted(activeLesson.id)}
              onSceneChange={handleVideoSceneChange}
            />
          </section>

          {/* Mini kontrol — 5 şıklı sorular */}
          <section className="bio-card rounded-[2.2rem] sm:rounded-[2.8rem] p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-[11px] font-bold text-white ring-1 ring-white/20">
                3
              </span>
              <h2 className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                <FileQuestion className="w-4 h-4 text-blue-700 dark:text-blue-300" />
                Mini kontrol
              </h2>
              <span className="ms-auto rounded-full border border-slate-900/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-300">
                {activeLesson.miniChecks.length} soru · 5 şık
              </span>
            </div>
            <div className="space-y-3">
              {activeLesson.miniChecks.map((mc, idx) => {
                const picked = miniAnswers[mc.id];
                const answered = picked !== undefined;
                return (
                  <div
                    key={mc.id}
                    className="rounded-[1.7rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-4"
                  >
                    <div className="text-[13px] font-medium text-slate-900 dark:text-white mb-3">
                      {idx + 1}. {mc.question}
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {mc.options.map((opt, oIdx) => {
                        const isCorrect = oIdx === mc.correctIndex;
                        const isPicked = picked === oIdx;
                        let cls =
                          'border-slate-900/[0.07] dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-blue-500/40 hover:bg-blue-500/[0.05] dark:hover:bg-white/[0.06]';
                        let badgeCls = 'bg-slate-900/[0.06] dark:bg-white/10 text-slate-500 dark:text-slate-300';
                        if (answered) {
                          if (isCorrect) {
                            cls = 'border-emerald-500/60 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 font-semibold';
                            badgeCls = 'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950';
                          } else if (isPicked) {
                            cls = 'border-rose-500/60 bg-rose-500/10 text-rose-800 dark:text-rose-200';
                            badgeCls = 'bg-rose-500 text-white';
                          } else {
                            cls = 'border-transparent bg-transparent text-slate-400 dark:text-slate-500';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleMiniAnswer(mc.id, oIdx, isCorrect)}
                            className={`flex items-center gap-2.5 text-start rounded-full border px-2 py-1.5 pe-4 text-[12px] transition ${cls}`}
                          >
                            <span
                              className={`w-7 h-7 shrink-0 rounded-full grid place-items-center text-[11px] font-bold ${badgeCls}`}
                            >
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span className="min-w-0">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className="mt-3 text-[12px] text-slate-700 dark:text-slate-300 rounded-[1.3rem] bg-slate-50 dark:bg-white/5 border border-slate-900/[0.06] dark:border-white/10 p-3">
                        <strong>Açıklama:</strong> {mc.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Önceki / Sonraki konu */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => selectLesson(prevLesson.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition max-w-full"
              >
                <ChevronRight className="w-3.5 h-3.5 rotate-180 shrink-0 rtl:rotate-0" />
                <span className="truncate">Önceki: {prevLesson.title}</span>
              </button>
            ) : (
              <span />
            )}
            {nextLesson ? (
              <button
                type="button"
                onClick={() => selectLesson(nextLesson.id)}
                className="bio-cta inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-white transition max-w-full ms-auto"
              >
                <span className="truncate">Sonraki: {nextLesson.title}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0 rtl:rotate-180" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Sağ sütun */}
        <div className="lg:col-span-4 space-y-4 min-w-0">
          <section className="bio-card rounded-[2.2rem] sm:rounded-[2.8rem] p-4 sm:p-5">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-[11px] font-bold text-white ring-1 ring-white/20">
                2
              </span>
              Konu özeti ve çalışma notları
            </p>
            <div className="flex flex-wrap gap-1.5">
              {STUDY_TABS.map((tb) => {
                const Icon = tb.icon;
                return (
                  <button
                    key={tb.id}
                    type="button"
                    onClick={() => setStudyTab(tb.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition border ${
                      studyTab === tb.id
                        ? 'bio-cta border-transparent text-white'
                        : 'border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.04] text-slate-500 dark:text-slate-300 hover:border-blue-500/40'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tb.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-3.5">
              {studyTab === 'objectives' && (
                <ul className="space-y-2 text-[13px] text-slate-700 dark:text-slate-200">
                  {activeLesson.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              )}

              {studyTab === 'concepts' && (
                <div className="grid grid-cols-1 gap-2">
                  {activeLesson.keyConcepts.map((kc) => (
                    <div key={kc.term} className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-3">
                      <div className="text-[13px] font-semibold text-slate-900 dark:text-white">{kc.term}</div>
                      <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{kc.definition}</p>
                    </div>
                  ))}
                </div>
              )}

              {studyTab === 'mistakes' && (
                <div className="space-y-2">
                  {activeLesson.commonMistakes.map((cm) => (
                    <div
                      key={cm.mistake}
                      className="rounded-[1.4rem] border border-amber-300/60 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/5 p-3"
                    >
                      <div className="flex items-start gap-2 text-[12px] font-semibold text-amber-900 dark:text-amber-200">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{cm.mistake}</span>
                      </div>
                      <p className="text-[12px] text-slate-700 dark:text-slate-200 mt-1.5 leading-relaxed">
                        <strong>Doğrusu:</strong> {cm.correction}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {studyTab === 'tips' && (
                <div className="space-y-2">
                  {activeLesson.examTips.map((tip) => (
                    <div
                      key={tip}
                      className="flex items-start gap-2.5 rounded-[1.4rem] border border-sky-300/60 dark:border-sky-500/30 bg-sky-50/50 dark:bg-sky-500/5 p-3 text-[12px] text-slate-800 dark:text-slate-200"
                    >
                      <Lightbulb className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              )}

              {studyTab === 'notes' && (
                <ul className="space-y-2 text-[13px] text-slate-700 dark:text-slate-200">
                  {activeLesson.studyNotes.map((note) => (
                    <li key={note} className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-3">
                      {note}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="bio-card rounded-[2.2rem] sm:rounded-[2.8rem] p-4 sm:p-5">
            <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <FlaskConical className="w-4 h-4 text-blue-700 dark:text-blue-300" />
              {loc({ tr: 'Hızlı geçiş', en: 'Quick links' })}
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onJumpSubSection('activities-3d')}
                className="w-full inline-flex items-center gap-2.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:bg-blue-500/[0.05] dark:hover:bg-white/[0.06] transition"
              >
                <span className="w-8 h-8 rounded-full grid place-items-center bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 text-blue-700 dark:text-blue-300 shrink-0">
                  <FlaskConical className="w-3.5 h-3.5" />
                </span>
                3D etkinlik
              </button>
              <button
                type="button"
                onClick={() => onJumpSubSection('test')}
                className="w-full inline-flex items-center gap-2.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:bg-blue-500/[0.05] dark:hover:bg-white/[0.06] transition"
              >
                <span className="w-8 h-8 rounded-full grid place-items-center bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 text-blue-700 dark:text-blue-300 shrink-0">
                  <FileQuestion className="w-3.5 h-3.5" />
                </span>
                Test çöz
              </button>
              <button
                type="button"
                onClick={() => onJumpSubSection(activeLesson.examSlotId)}
                className="w-full inline-flex items-center gap-2.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:bg-blue-500/[0.05] dark:hover:bg-white/[0.06] transition"
              >
                <span className="w-8 h-8 rounded-full grid place-items-center bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 text-blue-700 dark:text-blue-300 shrink-0">
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </span>
                Bu konunun yazılısı
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
