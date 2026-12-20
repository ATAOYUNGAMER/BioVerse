import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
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
  const { grade9Progress, updateGrade9Progress, showToast } = useBioverse();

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
  const [mobileListOpen, setMobileListOpen] = useState(false);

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
    setMobileListOpen(false);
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Sol: ders listesi (Mobilde katlanabilir, video her zaman üstte kalır) */}
      <aside className="lg:col-span-4 bio-panel p-3 lg:sticky lg:top-20">
        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => setMobileListOpen((v) => !v)}
            className="flex-1 lg:pointer-events-none flex items-center justify-between gap-2 text-start"
          >
            <span className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-blue-700 dark:text-blue-400" />
              <span className="lg:hidden truncate">{activeLesson.title}</span>
              <span className="hidden lg:inline">Konular</span>
            </span>
            <span className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                {watchedCount}/{GRADE9_LESSONS.length}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 lg:hidden transition-transform ${mobileListOpen ? 'rotate-180' : ''}`}
              />
            </span>
          </button>
        </div>

        <div className={`${mobileListOpen ? 'block' : 'hidden'} lg:block`}>
          <div className="mt-2.5 mx-1 h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-blue-600 dark:bg-blue-400 transition-all" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="mt-2.5 relative">
            <Search className="w-3.5 h-3.5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Konu ara"
              className="w-full ps-8 pe-2.5 py-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500"
            />
          </div>

          <div className="mt-2 flex gap-1 overflow-x-auto pb-1">
            {EXAM_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => handleExamFilter(f.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition shrink-0 ${
                  examFilter === f.id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-900/5 dark:hover:bg-white/5'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mt-2 space-y-0.5 max-h-[340px] lg:max-h-[520px] overflow-y-auto pe-1">
            {filteredLessons.length === 0 && (
              <p className="px-2 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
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
                  className={`group flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-start transition ${
                    active
                      ? 'bg-blue-700/10 dark:bg-blue-500/15'
                      : 'hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold tabular-nums ${
                      active
                        ? 'bg-blue-700 dark:bg-blue-500 text-white'
                        : done
                          ? 'bg-blue-700/15 text-blue-700 dark:text-blue-300'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {done && !active ? <CheckCircle2 className="w-3.5 h-3.5" /> : order}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[13px] font-medium leading-snug truncate ${active ? 'text-blue-900 dark:text-blue-100' : 'text-slate-800 dark:text-slate-100'}`}>
                      {lesson.title}
                    </span>
                  </span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-blue-700 dark:text-blue-300' : 'text-slate-300 dark:text-slate-600'}`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Sağ: ders içeriği */}
      <div className="lg:col-span-8 space-y-4">
        <section className="bio-panel p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                <span className="rounded-md bg-teal-700/10 px-2 py-0.5 font-mono text-teal-700 dark:text-teal-300">
                  {outcome?.codeLabel}
                </span>
                <span className="rounded-md bg-slate-100 dark:bg-white/5 px-2 py-0.5 text-slate-500 dark:text-slate-400">
                  Konu {lessonPosition}/{lessonTotal}
                </span>
              </div>
              <h1 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                {activeLesson.title}
              </h1>
              <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeLesson.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => markLessonCompleted(activeLesson.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                isWatched
                  ? 'bg-blue-700 dark:bg-blue-600 text-white'
                  : 'border border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-slate-400'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isWatched ? 'Tamamlandı' : 'Tamamla'}
            </button>
          </div>

          <div className="mt-4">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-teal-700 dark:bg-teal-500 text-[11px] font-bold text-white dark:text-slate-950">
                1
              </span>
              Video anlatım
            </p>
            <Grade9VideoPlayer
              key={activeLesson.id}
              lessonId={activeLesson.id}
              title={activeLesson.title}
              initialSceneIndex={initialVideoScene}
              onCompleted={() => markLessonCompleted(activeLesson.id)}
              onSceneChange={handleVideoSceneChange}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200 dark:border-white/5 pt-4">
            <button
              type="button"
              onClick={() => onJumpSubSection('activities-3d')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/10 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600/60 transition"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              3D etkinlik
            </button>
            <button
              type="button"
              onClick={() => onJumpSubSection('test')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/10 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600/60 transition"
            >
              <FileQuestion className="w-3.5 h-3.5" />
              Test çöz
            </button>
            <button
              type="button"
              onClick={() => onJumpSubSection(activeLesson.examSlotId)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline ms-auto"
            >
              Bu konunun yazılısı
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </div>
        </section>

        <section className="bio-panel p-4 sm:p-5">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-700 dark:bg-blue-500 text-[11px] font-bold text-white">
              2
            </span>
            Konu özeti ve çalışma notları
          </p>
          <div className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-white/5 pb-2">
            {STUDY_TABS.map((tb) => {
              const Icon = tb.icon;
              return (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setStudyTab(tb.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition ${
                    studyTab === tb.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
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
                  <li key={obj} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            )}

            {studyTab === 'concepts' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeLesson.keyConcepts.map((kc) => (
                  <div key={kc.term} className="rounded-lg border border-slate-200 dark:border-white/10 p-3">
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
                    className="rounded-lg border border-amber-300/60 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/5 p-3"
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
                    className="flex items-start gap-2.5 rounded-lg border border-sky-300/60 dark:border-sky-500/30 bg-sky-50/50 dark:bg-sky-500/5 p-3 text-[12px] text-slate-800 dark:text-slate-200"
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
                  <li key={note} className="rounded-lg border border-slate-200 dark:border-white/10 p-3">
                    {note}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="bio-panel p-4 sm:p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 dark:bg-amber-400 text-[11px] font-bold text-white dark:text-slate-950">
              3
            </span>
            <FileQuestion className="w-4 h-4 text-teal-700 dark:text-teal-300" />
            Mini kontrol
            <span className="text-[11px] font-mono font-normal text-slate-400">
              {activeLesson.miniChecks.length} soru
            </span>
          </h3>
          <div className="space-y-3">
            {activeLesson.miniChecks.map((mc, idx) => {
              const picked = miniAnswers[mc.id];
              const answered = picked !== undefined;
              return (
                <div key={mc.id} className="rounded-lg border border-slate-200 dark:border-white/10 p-3.5">
                  <div className="text-[13px] font-medium text-slate-900 dark:text-white mb-2.5">
                    {idx + 1}. {mc.question}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {mc.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === mc.correctIndex;
                      const isPicked = picked === oIdx;
                      let cls =
                        'border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5';
                      if (answered) {
                        if (isCorrect) cls = 'border-teal-600 bg-teal-50 dark:bg-teal-500/10 text-teal-900 dark:text-teal-200 font-semibold';
                        else if (isPicked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-500/10 text-rose-800 dark:text-rose-200';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleMiniAnswer(mc.id, oIdx, isCorrect)}
                          className={`text-start px-3 py-2 rounded-lg border text-[12px] transition ${cls}`}
                        >
                          {String.fromCharCode(65 + oIdx)}) {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="mt-2.5 text-[12px] text-slate-700 dark:text-slate-300 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-2.5">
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/10 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 transition max-w-full"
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
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition max-w-full ms-auto"
            >
              <span className="truncate">Sonraki: {nextLesson.title}</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 rtl:rotate-180" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
