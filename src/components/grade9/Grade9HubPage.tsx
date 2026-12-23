import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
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
import { SectionLogo } from '../SectionLogo';
import { Grade9StudyView } from './Grade9StudyView';
import { Grade9TestCenterView } from './Grade9TestCenterView';
import { Grade9WrittenExamsView } from './Grade9WrittenExamsView';

type MainTabId = 'lessons' | 'activities' | 'exams' | 'progress';

const RING_RADIUS = 40;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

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
    icon: <BookOpen className="w-4 h-4" />,
  },
  {
    id: 'activities',
    label: 'Etkinlikler',
    description: '3D lablar ve oyunlarla pekiştirme',
    icon: <Box className="w-4 h-4" />,
  },
  {
    id: 'exams',
    label: 'Sınav ve Test',
    description: 'Yazılılar, testler ve hata tekrarı',
    icon: <FileSpreadsheet className="w-4 h-4" />,
  },
  {
    id: 'progress',
    label: 'İlerleme',
    description: 'XP, seviye ve kazanım durumu',
    icon: <BarChart3 className="w-4 h-4" />,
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

const pillClass = (active: boolean) =>
  `inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap border transition ${
    active
      ? 'bio-cta border-transparent text-white'
      : 'border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-blue-500/40'
  }`;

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
  const ringProgress = Math.max(3, Math.min(100, watchedPct));
  const ringOffset = RING_CIRCUMFERENCE * (1 - ringProgress / 100);

  return (
    <div className="space-y-4 sm:space-y-5 pb-12">
      {/* ============ 1. HERO + DAİRESEL İLERLEME ============ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="bio-card relative overflow-hidden lg:col-span-8 rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9 flex flex-col justify-center">
          <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-blue-500/25 dark:bg-blue-500/25" aria-hidden="true" />
          <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-violet-500/15 dark:bg-violet-600/20" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3.5">
              <SectionLogo section="grade9" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
              <span className="bio-chip">
                <Sparkles className="w-3 h-3" />
                {loc({ tr: 'Türkiye Yüzyılı Maarif Modeli · 9. Sınıf', en: 'Türkiye Century Education Model · Grade 9' })}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-tight leading-[1.06] bio-text-gradient">
              {loc({ tr: '9. Sınıf Biyoloji', en: 'Grade 9 Biology' })}
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {loc({
                tr: 'Video anlatımlar, özet notlar, mini kontroller, 3D etkinlikler, yazılılar ve testler tek yerde.',
                en: 'Video lessons, summary notes, mini checks, 3D activities, written exams and tests in one place.',
              })}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('labs', 'cell-3d')}
                className="bio-cta inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full text-white text-sm font-semibold"
              >
                <Box className="w-4 h-4" />
                {loc({ tr: '3D Laboratuvarları Aç', en: 'Open 3D Labs' })}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => handleSelectSub('activities-3d')}
                className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-blue-500/50 transition-all"
              >
                <Box className="w-4 h-4" />
                {loc({ tr: '3D Etkinlikler', en: '3D Activities' })}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                <BookOpen className="w-3.5 h-3.5 text-blue-700 dark:text-blue-300" />
                {loc({
                  tr: `${watchedCount}/${GRADE9_LESSONS.length} konu tamamlandı`,
                  en: `${watchedCount}/${GRADE9_LESSONS.length} lessons completed`,
                })}
              </span>
              <span className="bio-chip">%{watchedPct}</span>
            </div>
          </div>
        </div>

        <div className="bio-card relative overflow-hidden lg:col-span-4 rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-6 flex items-center gap-5">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 grid place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="8"
                className="stroke-slate-200/80 dark:stroke-white/10"
              />
              <circle
                cx="50"
                cy="50"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={ringOffset}
                className="stroke-blue-600 dark:stroke-blue-400 transition-all duration-500"
              />
            </svg>
            <div className="relative text-center">
              <div className="text-xl sm:text-2xl font-extrabold tabular-nums leading-none text-slate-900 dark:text-white">
                %{watchedPct}
              </div>
              <div className="mt-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                {loc({ tr: 'tamamlandı', en: 'completed' })}
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-600/80 dark:text-blue-300/80">
              {loc({ tr: `Seviye ${levelInfo.level}`, en: `Level ${levelInfo.level}` })}
            </div>
            <div className="mt-1 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {levelInfo.title}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp} XP
            </div>
            <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600/10 to-cyan-500/10 ring-1 ring-blue-500/20 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
              <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300" />
              {grade9Progress.xp} XP
            </span>
          </div>
        </div>
      </section>

      {/* ============ 2. ANA BÖLÜM DOCK'U ============ */}
      <nav
        className="bio-card rounded-[2.2rem] sm:rounded-full p-2 sm:p-2.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-1"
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
              className={`group rounded-[1.7rem] sm:rounded-full px-2.5 sm:px-4 py-2.5 text-start flex items-center gap-2.5 sm:gap-3 transition-all ${
                active
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              <span
                className={`w-9 h-9 shrink-0 rounded-full grid place-items-center transition-colors ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 text-blue-700 dark:text-blue-300'
                }`}
              >
                {tab.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] sm:text-[13px] font-semibold leading-tight truncate">{tab.label}</span>
                <span
                  className={`hidden sm:block text-[11px] leading-snug mt-0.5 truncate ${
                    active ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {tab.description}
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* ============ 3. ALT SEÇENEKLER ============ */}
      {activeMainTab === 'activities' && (
        <div className="flex flex-wrap gap-2">
          {ACTIVITY_SUBS.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => handleSelectSub(sub.id)}
              aria-current={activeSub === sub.id ? 'page' : undefined}
              className={pillClass(activeSub === sub.id)}
            >
              {sub.icon}
              {sub.label}
            </button>
          ))}
        </div>
      )}

      {activeMainTab === 'exams' && (
        <div className="bio-card rounded-[2.2rem] sm:rounded-[2.8rem] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bio-chip">
              <FileSpreadsheet className="w-3 h-3" />
              {loc({ tr: 'Yazılılar', en: 'Written exams' })}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EXAM_SLOTS.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => handleSelectSub(slot.id)}
                  aria-current={activeSub === slot.id ? 'page' : undefined}
                  className={pillClass(activeSub === slot.id)}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="bio-chip">
              <CheckSquare className="w-3 h-3" />
              {loc({ tr: 'Çalışma Araçları', en: 'Study tools' })}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EXAM_TOOL_SUBS.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleSelectSub(tool.id)}
                  aria-current={activeSub === tool.id ? 'page' : undefined}
                  className={pillClass(activeSub === tool.id)}
                >
                  {tool.icon}
                  {tool.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Aktif bölümün kısa açıklaması */}
      {activeMeta && activeMainTab !== 'lessons' && (
        <p className="px-1.5 text-xs text-slate-500 dark:text-slate-400">{activeMeta.description}</p>
      )}

      <div className="grade9-scope">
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
