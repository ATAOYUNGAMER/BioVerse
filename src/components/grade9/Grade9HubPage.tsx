import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Box,
  CheckSquare,
  ClipboardCheck,
  FileSpreadsheet,
  Sparkles,
} from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { GRADE9_SUBSECTIONS } from '../../data/grade9/curriculum';
import { GRADE9_LESSONS } from '../../data/grade9/lessons';
import type { Grade9ExamSlotId, Grade9SubSectionId } from '../../types/grade9';
import { computeLevelFromXp } from '../../utils/grade9Engine';
import { Grade9ActivitiesLab } from './Grade9ActivitiesLab';
import { Grade9FunLearningView } from './Grade9FunLearningView';
import { Grade9LessonsView } from './Grade9LessonsView';
import { Grade9ProgressView } from './Grade9ProgressView';
import { Grade9ReviewView } from './Grade9ReviewView';
import { Grade9StudyView } from './Grade9StudyView';
import { Grade9TestCenterView } from './Grade9TestCenterView';
import { Grade9WrittenExamsView } from './Grade9WrittenExamsView';

const SUB_ICONS: Record<Grade9SubSectionId, React.ReactNode> = {
  lessons: <BookOpen className="w-3.5 h-3.5" />,
  'exam-1-1': <FileSpreadsheet className="w-3.5 h-3.5" />,
  'exam-1-2': <FileSpreadsheet className="w-3.5 h-3.5" />,
  'exam-2-1': <FileSpreadsheet className="w-3.5 h-3.5" />,
  'exam-2-2': <FileSpreadsheet className="w-3.5 h-3.5" />,
  test: <CheckSquare className="w-3.5 h-3.5" />,
  'activities-3d': <Box className="w-3.5 h-3.5" />,
  'fun-learning': <Sparkles className="w-3.5 h-3.5" />,
  study: <ClipboardCheck className="w-3.5 h-3.5" />,
  review: <ClipboardCheck className="w-3.5 h-3.5" />,
  progress: <BarChart3 className="w-3.5 h-3.5" />,
};

const SHORT_LABEL: Partial<Record<Grade9SubSectionId, string>> = {
  'exam-1-1': '1. Dönem 1. Yazılı',
  'exam-1-2': '1. Dönem 2. Yazılı',
  'exam-2-1': '2. Dönem 1. Yazılı',
  'exam-2-2': '2. Dönem 2. Yazılı',
};

const NAV_ROWS: Array<{ label: string; ids: Grade9SubSectionId[] }> = [
  { label: 'Öğren', ids: ['lessons', 'fun-learning'] },
  { label: 'Pratik', ids: ['test', 'activities-3d'] },
  { label: 'Sınav', ids: ['exam-1-1', 'exam-1-2', 'exam-2-1', 'exam-2-2', 'study', 'review'] },
  { label: 'Takip', ids: ['progress'] },
];

function isValidSubSection(val: string | null | undefined): val is Grade9SubSectionId {
  return Boolean(val && GRADE9_SUBSECTIONS.some((s) => s.id === val));
}

export const Grade9HubPage: React.FC = () => {
  const { selectedId, navigate, grade9Progress, loc } = useBioverse();

  const [activeSub, setActiveSub] = useState<Grade9SubSectionId>(() =>
    isValidSubSection(selectedId) ? selectedId : 'lessons',
  );
  const [targetLessonId, setTargetLessonId] = useState<string | null>(null);
  const [targetActivityId, setTargetActivityId] = useState<string | null>(null);
  const [targetReviewSlot, setTargetReviewSlot] = useState<Grade9ExamSlotId>('exam-1-1');

  useEffect(() => {
    if (isValidSubSection(selectedId)) setActiveSub(selectedId);
  }, [selectedId]);

  const handleSelectSub = (sub: Grade9SubSectionId) => {
    setActiveSub(sub);
    navigate('grade9', sub);
  };

  const handleJumpToLesson = (lessonId: string) => {
    setTargetLessonId(lessonId);
    handleSelectSub('lessons');
  };
  const handleJumpToActivity = (activityId: string) => {
    setTargetActivityId(activityId);
    handleSelectSub('activities-3d');
  };
  const handleJumpToWritten = (slotId: Grade9ExamSlotId) => handleSelectSub(slotId);
  const handleJumpToReview = (slotId: Grade9ExamSlotId) => {
    setTargetReviewSlot(slotId);
    handleSelectSub('review');
  };

  const levelInfo = useMemo(() => computeLevelFromXp(grade9Progress.xp), [grade9Progress.xp]);
  const activeMeta = GRADE9_SUBSECTIONS.find((s) => s.id === activeSub) ?? GRADE9_SUBSECTIONS[0];

  const pillClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap ${
      active
        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <div className="space-y-5 pb-12">
      {/* Başlık */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="bio-label">{loc({ tr: 'TYMM · 9. sınıf biyoloji', en: 'TYMM · Grade 9 biology' })}</span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {loc({ tr: '9. Sınıf Biyoloji', en: 'Grade 9 Biology' })}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {loc({
              tr: 'Konu anlatım videoları, testler, yazılı provaları ve 3D etkinlikler tek akışta.',
              en: 'Lesson videos, tests, written exam practice and 3D activities in one flow.',
            })}
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 dark:border-white/10 px-4 py-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              {loc({ tr: 'Seviye', en: 'Level' })} {levelInfo.level}
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">{levelInfo.title}</div>
          </div>
          <div className="w-px h-8 bg-slate-200 dark:bg-white/10" />
          <div className="flex items-center gap-1.5 text-sm font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
            <Award className="w-4 h-4" />
            {grade9Progress.xp} XP
          </div>
        </div>
      </section>

      {/* Bölüm gezinmesi */}
      <nav className="bio-panel p-2.5 space-y-1.5" aria-label="9. sınıf bölümleri">
        {NAV_ROWS.map((row) => (
          <div key={row.label} className="flex items-start gap-2">
            <span className="w-14 shrink-0 pt-1.5 text-[10px] font-mono uppercase tracking-[0.1em] text-slate-400 dark:text-slate-500">
              {row.label}
            </span>
            <div className="flex flex-wrap gap-1">
              {row.ids.map((id) => {
                const label = SHORT_LABEL[id] ?? GRADE9_SUBSECTIONS.find((s) => s.id === id)?.label ?? id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectSub(id)}
                    aria-current={activeSub === id ? 'page' : undefined}
                    className={pillClass(activeSub === id)}
                  >
                    {SUB_ICONS[id]}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Aktif bölüm başlığı */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">{activeMeta.label}</h2>
        <p className="text-[12px] text-slate-500 dark:text-slate-400 max-w-2xl">{activeMeta.description}</p>
      </div>

      <div>
        {activeSub === 'lessons' && (
          <Grade9LessonsView initialLessonId={targetLessonId} onJumpSubSection={handleSelectSub} />
        )}

        {(activeSub === 'exam-1-1' ||
          activeSub === 'exam-1-2' ||
          activeSub === 'exam-2-1' ||
          activeSub === 'exam-2-2') && (
          <Grade9WrittenExamsView
            key={activeSub}
            examSlotId={activeSub}
            onJumpToReview={handleJumpToReview}
          />
        )}

        {activeSub === 'test' && <Grade9TestCenterView onJumpToLesson={handleJumpToLesson} />}

        {activeSub === 'activities-3d' && <Grade9ActivitiesLab initialActivityId={targetActivityId} />}

        {activeSub === 'fun-learning' && (
          <Grade9FunLearningView
            onJumpSubSection={handleSelectSub}
            onJumpToLesson={handleJumpToLesson}
            onJumpToActivity={handleJumpToActivity}
          />
        )}

        {activeSub === 'study' && <Grade9StudyView />}

        {activeSub === 'review' && (
          <Grade9ReviewView
            key={targetReviewSlot}
            initialSlotId={targetReviewSlot}
            onJumpToWritten={handleJumpToWritten}
          />
        )}

        {activeSub === 'progress' && (
          <Grade9ProgressView onJumpToLesson={handleJumpToLesson} onJumpToWritten={handleJumpToWritten} />
        )}
      </div>

      <p className="text-[11px] text-slate-400 dark:text-slate-500 px-1">
        {GRADE9_LESSONS.length} {loc({ tr: 'konu anlatımı · Milli Eğitim Bakanlığı Türkiye Yüzyılı Maarif Modeli kazanımlarına göre düzenlenmiştir.', en: 'lessons · aligned with the Turkish Century Education Model outcomes.' })}
      </p>
    </div>
  );
};
