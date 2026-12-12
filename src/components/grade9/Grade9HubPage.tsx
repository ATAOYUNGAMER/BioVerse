import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Box,
  CheckSquare,
  ClipboardCheck,
  FileSpreadsheet,
  RotateCcw,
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

const EXAM_SLOTS: Array<{ id: Grade9ExamSlotId; label: string }> = [
  { id: 'exam-1-1', label: '1. Dönem 1. Yazılı' },
  { id: 'exam-1-2', label: '1. Dönem 2. Yazılı' },
  { id: 'exam-2-1', label: '2. Dönem 1. Yazılı' },
  { id: 'exam-2-2', label: '2. Dönem 2. Yazılı' },
];

type PrimaryTabId = 'lessons' | 'test' | 'exams' | 'activities-3d' | 'fun-learning' | 'study' | 'review' | 'progress';

const PRIMARY_TABS: Array<{ id: PrimaryTabId; label: string; icon: React.ReactNode }> = [
  { id: 'lessons', label: 'Dersler', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'test', label: 'Testler', icon: <CheckSquare className="w-4 h-4" /> },
  { id: 'exams', label: 'Yazılılar', icon: <FileSpreadsheet className="w-4 h-4" /> },
  { id: 'activities-3d', label: '3D Etkinlik', icon: <Box className="w-4 h-4" /> },
  { id: 'fun-learning', label: 'Oyunlar', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'study', label: 'Çalışma', icon: <ClipboardCheck className="w-4 h-4" /> },
  { id: 'review', label: 'Tekrar', icon: <RotateCcw className="w-4 h-4" /> },
  { id: 'progress', label: 'İlerleme', icon: <BarChart3 className="w-4 h-4" /> },
];

function isValidSubSection(val: string | null | undefined): val is Grade9SubSectionId {
  return Boolean(val && GRADE9_SUBSECTIONS.some((s) => s.id === val));
}

function isExamSlot(sub: Grade9SubSectionId): sub is Grade9ExamSlotId {
  return sub === 'exam-1-1' || sub === 'exam-1-2' || sub === 'exam-2-1' || sub === 'exam-2-2';
}

export const Grade9HubPage: React.FC = () => {
  const { selectedId, navigate, grade9Progress, loc } = useBioverse();

  const [activeSub, setActiveSub] = useState<Grade9SubSectionId>(() =>
    isValidSubSection(selectedId) ? selectedId : 'lessons',
  );
  const [lastExamSlot, setLastExamSlot] = useState<Grade9ExamSlotId>('exam-1-1');
  const [targetLessonId, setTargetLessonId] = useState<string | null>(null);
  const [targetActivityId, setTargetActivityId] = useState<string | null>(null);
  const [targetReviewSlot, setTargetReviewSlot] = useState<Grade9ExamSlotId>('exam-1-1');

  useEffect(() => {
    if (isValidSubSection(selectedId)) {
      setActiveSub(selectedId);
      if (isExamSlot(selectedId)) {
        setLastExamSlot(selectedId);
      }
    }
  }, [selectedId]);

  const handleSelectSub = (sub: Grade9SubSectionId) => {
    setActiveSub(sub);
    if (isExamSlot(sub)) {
      setLastExamSlot(sub);
    }
    navigate('grade9', sub);
  };

  const handlePrimaryTab = (tabId: PrimaryTabId) => {
    if (tabId === 'exams') {
      handleSelectSub(lastExamSlot);
      return;
    }
    handleSelectSub(tabId);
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
  const activePrimaryTab: PrimaryTabId = isExamSlot(activeSub) ? 'exams' : activeSub;

  return (
    <div className="space-y-4 sm:space-y-5 pb-12">
      {/* Başlık */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {loc({ tr: '9. Sınıf Biyoloji', en: 'Grade 9 Biology' })}
        </h1>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#151b21] px-3.5 py-2">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {loc({ tr: `Seviye ${levelInfo.level}`, en: `Level ${levelInfo.level}` })} · {levelInfo.title}
          </span>
          <span className="w-px h-4 bg-slate-200 dark:bg-white/10" />
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
            <Award className="w-3.5 h-3.5" />
            {grade9Progress.xp} XP
          </span>
        </div>
      </section>

      {/* Tek Satır Yatay Kaydırılabilir Sekme Çubuğu */}
      <nav
        className="bio-panel p-1.5 flex items-center gap-1 overflow-x-auto"
        aria-label="9. sınıf bölümleri"
      >
        {PRIMARY_TABS.map((tab) => {
          const active = activePrimaryTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handlePrimaryTab(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors shrink-0 ${
                active
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Yazılı Dönem Seçici (Sadece Yazılılar sekmesinde görünür) */}
      {isExamSlot(activeSub) && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {EXAM_SLOTS.map((slot) => (
            <button
              key={slot.id}
              type="button"
              onClick={() => handleSelectSub(slot.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition shrink-0 ${
                activeSub === slot.id
                  ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                  : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#151b21] text-slate-600 dark:text-slate-300 hover:border-slate-300'
              }`}
            >
              {slot.label}
            </button>
          ))}
        </div>
      )}

      <div>
        {activeSub === 'lessons' && (
          <Grade9LessonsView initialLessonId={targetLessonId} onJumpSubSection={handleSelectSub} />
        )}

        {isExamSlot(activeSub) && (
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

      <p className="text-xs text-slate-400 dark:text-slate-500 px-1">
        {GRADE9_LESSONS.length} {loc({ tr: 'konu · MEB Türkiye Yüzyılı Maarif Modeli', en: 'lessons · MEB Maarif Model' })}
      </p>
    </div>
  );
};
