import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Box,
  CheckSquare,
  FileSpreadsheet,
  Layers,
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

type MainTabId = 'lessons' | 'activities' | 'exams' | 'progress';

const EXAM_SLOTS: Array<{ id: Grade9ExamSlotId; label: string }> = [
  { id: 'exam-1-1', label: '1. Dönem 1. Yazılı' },
  { id: 'exam-1-2', label: '1. Dönem 2. Yazılı' },
  { id: 'exam-2-1', label: '2. Dönem 1. Yazılı' },
  { id: 'exam-2-2', label: '2. Dönem 2. Yazılı' },
];

const MAIN_TABS: Array<{
  id: MainTabId;
  label: string;
  description: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'lessons',
    label: 'Dersler',
    description: 'Video anlatım, özet ve mini kontrol',
    icon: <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
  },
  {
    id: 'activities',
    label: 'Etkinlikler',
    description: '3D lablar ve oyunlarla pekiştirme',
    icon: <Box className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
  },
  {
    id: 'exams',
    label: 'Sınav ve Test',
    description: 'Yazılılar, testler ve hata tekrarı',
    icon: <FileSpreadsheet className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
  },
  {
    id: 'progress',
    label: 'İlerleme',
    description: 'XP, seviye ve kazanım durumu',
    icon: <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
  },
];

const ACTIVITY_SUBS: Array<{ id: Grade9SubSectionId; label: string; icon: React.ReactNode }> = [
  { id: 'activities-3d', label: '3D & Lab Etkinlikleri', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'fun-learning', label: 'Oyunlarla Öğren', icon: <Sparkles className="w-3.5 h-3.5" /> },
];

const EXAM_TOOL_SUBS: Array<{ id: Grade9SubSectionId; label: string; icon: React.ReactNode }> = [
  { id: 'test', label: 'Test Merkezi', icon: <CheckSquare className="w-3.5 h-3.5" /> },
  { id: 'study', label: 'Yazılıya Çalış', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { id: 'review', label: 'Hata Tekrarı', icon: <RotateCcw className="w-3.5 h-3.5" /> },
];

function isValidSubSection(val: string | null | undefined): val is Grade9SubSectionId {
  return Boolean(val && GRADE9_SUBSECTIONS.some((s) => s.id === val));
}

function isExamSlot(sub: Grade9SubSectionId): sub is Grade9ExamSlotId {
  return sub === 'exam-1-1' || sub === 'exam-1-2' || sub === 'exam-2-1' || sub === 'exam-2-2';
}

function mainTabForSub(sub: Grade9SubSectionId): MainTabId {
  if (sub === 'lessons') return 'lessons';
  if (sub === 'progress') return 'progress';
  if (sub === 'activities-3d' || sub === 'fun-learning') return 'activities';
  return 'exams';
}

export const Grade9HubPage: React.FC = () => {
  const { selectedId, navigate, grade9Progress, loc } = useBioverse();

  const [activeSub, setActiveSub] = useState<Grade9SubSectionId>(() =>
    isValidSubSection(selectedId) ? selectedId : 'lessons',
  );
  const [lastExamSlot, setLastExamSlot] = useState<Grade9ExamSlotId>(() =>
    isExamSlot(activeSub) ? activeSub : 'exam-1-1',
  );
  const [lastExamTool, setLastExamTool] = useState<Grade9SubSectionId>('test');
  const [targetLessonId, setTargetLessonId] = useState<string | null>(null);
  const [targetActivityId, setTargetActivityId] = useState<string | null>(null);
  const [targetReviewSlot, setTargetReviewSlot] = useState<Grade9ExamSlotId>('exam-1-1');

  useEffect(() => {
    if (isValidSubSection(selectedId)) {
      setActiveSub(selectedId);
      if (isExamSlot(selectedId)) {
        setLastExamSlot(selectedId);
      } else if (selectedId === 'test' || selectedId === 'study' || selectedId === 'review') {
        setLastExamTool(selectedId);
      }
    }
  }, [selectedId]);

  const handleSelectSub = (sub: Grade9SubSectionId) => {
    setActiveSub(sub);
    if (isExamSlot(sub)) {
      setLastExamSlot(sub);
    } else if (sub === 'test' || sub === 'study' || sub === 'review') {
      setLastExamTool(sub);
    }
    navigate('grade9', sub);
  };

  const handleMainTab = (tabId: MainTabId) => {
    if (tabId === 'lessons') {
      handleSelectSub('lessons');
    } else if (tabId === 'activities') {
      handleSelectSub('activities-3d');
    } else if (tabId === 'exams') {
      // Keep the last used exam area so users return where they left off.
      handleSelectSub(lastExamTool === 'test' || lastExamTool === 'study' || lastExamTool === 'review'
        ? lastExamTool
        : lastExamSlot);
    } else {
      handleSelectSub('progress');
    }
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
  const activeMainTab = mainTabForSub(activeSub);
  const activeMeta = GRADE9_SUBSECTIONS.find((s) => s.id === activeSub);
  const watchedCount = grade9Progress.watchedLessonIds.length;
  const watchedPct = Math.round((watchedCount / GRADE9_LESSONS.length) * 100);

  return (
    <div className="space-y-4 sm:space-y-5 pb-12">
      {/* Başlık ve kısa özet */}
      <section className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div>
          <h1 className="text-lg sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {loc({ tr: '9. Sınıf Biyoloji', en: 'Grade 9 Biology' })}
          </h1>
          <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm text-slate-500 dark:text-slate-400">
            {watchedCount}/{GRADE9_LESSONS.length} konu tamamlandı · %{watchedPct}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#151b21] px-2.5 py-1.5 sm:px-3.5 sm:py-2">
          <span className="text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-300">
            {loc({ tr: `Seviye ${levelInfo.level}`, en: `Level ${levelInfo.level}` })} · {levelInfo.title}
          </span>
          <span className="w-px h-3.5 sm:h-4 bg-slate-200 dark:bg-white/10" />
          <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
            <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            {grade9Progress.xp} XP
          </span>
        </div>
      </section>

      {/* Ana bölüm sekmeleri: telefonda tek satır kompakt, masaüstünde 4 geniş başlık */}
      <div className="bio-panel p-1 sm:p-1.5">
        <nav
          className="grid grid-cols-4 gap-0.5 sm:gap-1.5"
          aria-label="9. sınıf ana bölümleri"
        >
          {MAIN_TABS.map((tab) => {
            const active = activeMainTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleMainTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-0.5 sm:gap-2.5 rounded-lg px-1 py-1 sm:px-3 sm:py-2.5 text-center sm:text-start transition-colors ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5'
                }`}
              >
                <span className="shrink-0">{tab.icon}</span>
                <span className="min-w-0 max-w-full">
                  <span className="block text-[10px] sm:text-[13px] font-semibold leading-tight truncate">{tab.label}</span>
                  <span className={`hidden sm:block text-[10.5px] leading-snug mt-0.5 truncate ${active ? 'opacity-70' : 'opacity-60'}`}>
                    {tab.description}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Seçili ana bölümün alt seçenekleri */}
      {activeMainTab === 'activities' && (
        <div className="flex flex-wrap gap-1.5">
          {ACTIVITY_SUBS.map((sub) => {
            const active = activeSub === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSelectSub(sub.id)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  active
                    ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#151b21] text-slate-600 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {sub.icon}
                {sub.label}
              </button>
            );
          })}
        </div>
      )}

      {activeMainTab === 'exams' && (
        <div className="bio-panel p-3 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 w-full sm:w-auto">
              Yazılılar
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EXAM_SLOTS.map((slot) => {
                const active = activeSub === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => handleSelectSub(slot.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition ${
                      active
                        ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#151b21] text-slate-600 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 w-full sm:w-auto">
              Çalışma Araçları
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EXAM_TOOL_SUBS.map((tool) => {
                const active = activeSub === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleSelectSub(tool.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition ${
                      active
                        ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#151b21] text-slate-600 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    {tool.icon}
                    {tool.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Aktif bölümün kısa açıklaması */}
      {activeMeta && activeMainTab !== 'lessons' && (
        <p className="px-1 text-xs text-slate-500 dark:text-slate-400">{activeMeta.description}</p>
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
    </div>
  );
};
