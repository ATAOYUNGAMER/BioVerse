export type Grade9SubSectionId =
  | 'lessons'
  | 'exam-1-1'
  | 'exam-1-2'
  | 'exam-2-1'
  | 'exam-2-2'
  | 'test'
  | 'activities-3d'
  | 'fun-learning'
  | 'study'
  | 'review'
  | 'progress';

export type Grade9ThemeId = 'yasam' | 'organizasyon';

export type Grade9ExamSlotId = 'exam-1-1' | 'exam-1-2' | 'exam-2-1' | 'exam-2-2';

export type Grade9OutcomeId =
  | 'BIY.9.1.1'
  | 'BIY.9.1.2'
  | 'BIY.9.1.3'
  | 'BIY.9.1.4'
  | 'BIY.9.1.5'
  | 'BIY.9.1.6'
  | 'BIY.9.1.7'
  | 'BIY.9.1.8'
  | 'BIY.9.2.1'
  | 'BIY.9.2.2'
  | 'BIY.9.2.3'
  | 'BIY.9.2.4'
  | 'BIY.9.2.5'
  | 'BIY.9.2.6';

export interface CurriculumOutcome {
  id: Grade9OutcomeId;
  codeLabel: string;
  themeId: Grade9ThemeId;
  examSlotId: Grade9ExamSlotId;
  title: string;
  officialOutcome: string;
  scopeBullets: string[];
  exclusionsNote?: string;
  prerequisites: Grade9OutcomeId[];
  relatedLessonIds: string[];
  relatedActivityIds: string[];
}

export type LessonSceneKind =
  | 'hook'
  | 'daily-life'
  | 'core'
  | 'visual'
  | 'keywords'
  | 'connections'
  | 'mistakes'
  | 'exam-tips'
  | 'worked-example'
  | 'summary';

export type LessonVisualPreset =
  | 'timeline-milestones'
  | 'scientific-method'
  | 'ethics-integrity'
  | 'living-traits-virus'
  | 'water-minerals'
  | 'carbohydrates'
  | 'lipids-bilayer'
  | 'proteins-vitamins'
  | 'nucleic-acids'
  | 'food-reagents'
  | 'enzyme-kinetics'
  | 'cell-organelles'
  | 'membrane-transport'
  | 'taxonomy-domains'
  | 'turkey-biodiversity';

export interface LessonScene {
  id: string;
  kind: LessonSceneKind;
  stepTitle: string;
  durationSec: number;
  narration: string;
  subtitle: string;
  visualPreset: LessonVisualPreset;
  visualFocus: string;
  onScreenTerms: string[];
  keyTakeaways: string[];
}

/* ------------------------------------------------------------------ */
/* 9. sınıf animasyonlu konu videosu (çift ses + sahne zaman çizelgesi) */
/* ------------------------------------------------------------------ */

export type LessonVideoSceneKind =
  | 'hook'
  | 'daily'
  | 'core'
  | 'visual'
  | 'quiz'
  | 'fact'
  | 'summary';

export type LessonVideoVisual =
  | 'timeline'
  | 'method'
  | 'virus'
  | 'water'
  | 'molecule'
  | 'dna'
  | 'enzyme'
  | 'cell'
  | 'membrane'
  | 'taxonomy'
  | 'biodiversity'
  | 'ethics'
  | 'comparison';

export interface LessonVideoQuiz {
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface LessonVideoScene {
  id: string;
  kind: LessonVideoSceneKind;
  title: string;
  /** Türkçe TTS için fonetik olarak düzenlenmiş anlatım metni. */
  narration: string;
  /** Ekranda gösterilen düzgün yazımlı altyazı. */
  caption: string;
  visual: LessonVideoVisual;
  terms: string[];
  takeaway: string;
  quiz?: LessonVideoQuiz;
}

export interface Grade9LessonVideoScript {
  lessonId: string;
  title: string;
  subtitle: string;
  accent: 'aqua' | 'cyan' | 'violet' | 'lime' | 'amber' | 'rose';
  scenes: LessonVideoScene[];
}

export type LessonVoiceId = 'erkek' | 'kadin';

export interface LessonAudioSceneCue {
  id: string;
  start: number;
  duration: number;
}

export interface LessonAudioTrack {
  src: string;
  duration: number;
  provider: 'elevenlabs' | 'edge' | 'local' | 'mixed' | 'missing';
  voiceName?: string;
  scenes: LessonAudioSceneCue[];
}

export interface Grade9LessonAudioEntry {
  erkek: LessonAudioTrack;
  kadin: LessonAudioTrack;
}

export interface Grade9AudioManifest {
  generatedAt: string;
  provider: string;
  lessons: Record<string, Grade9LessonAudioEntry>;
}

export interface LessonMiniCheck {
  id: string;
  question: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: string;
}

export interface Grade9Lesson {
  id: string;
  outcomeId: Grade9OutcomeId;
  themeId: Grade9ThemeId;
  examSlotId: Grade9ExamSlotId;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  objectives: string[];
  keyConcepts: Array<{ term: string; definition: string }>;
  commonMistakes: Array<{ mistake: string; correction: string }>;
  examTips: string[];
  studyNotes: string[];
  relatedActivityIds: string[];
  scenes: LessonScene[];
  miniChecks: LessonMiniCheck[];
}

export type WrittenQuestionType =
  | 'acik-uclu'
  | 'karsilastirma'
  | 'neden-sonuc'
  | 'grafik-yorumlama'
  | 'deney-cikarimi'
  | 'sema-isimlendirme'
  | 'bilimsel-aciklama'
  | 'tablo-doldurma'
  | 'hipotez-kurma'
  | 'durum-degerlendirme';

export type ExamVisualPayload =
  | {
      kind: 'enzyme-curve';
      title: string;
      xAxisLabel: string;
      yAxisLabel: string;
      points: Array<{ x: number; y: number; label?: string }>;
      optimumLabel: string;
    }
  | {
      kind: 'osmosis-beaker';
      title: string;
      leftLabel: string;
      leftConcentration: string;
      rightLabel: string;
      rightConcentration: string;
      membraneNote: string;
      directionHint: string;
    }
  | {
      kind: 'data-table';
      title: string;
      headers: string[];
      rows: string[][];
    }
  | {
      kind: 'experiment-tubes';
      title: string;
      tubes: Array<{ label: string; contents: string; condition: string; resultColor: string }>;
    }
  | {
      kind: 'taxonomy-ladder';
      title: string;
      organismA: string;
      organismB: string;
      sharedUntilRank: string;
      ranks: Array<{ rank: string; aValue: string; bValue: string }>;
    };

export interface WrittenQuestion {
  id: string;
  questionNumber: number;
  outcomeId: Grade9OutcomeId;
  type: WrittenQuestionType;
  points: number;
  scenarioContext?: string;
  prompt: string;
  visualData?: ExamVisualPayload;
  modelAnswer: string;
  keyPoints: string[];
  partialCreditRubric: {
    full: string;
    partial: string;
    zero: string;
  };
}

export interface WrittenExamPaper {
  id: string;
  examSlotId: Grade9ExamSlotId;
  paperNumber: 1 | 2 | 3;
  title: string;
  scenarioNote: string;
  durationMinutes: number;
  totalPoints: 100;
  coveredOutcomes: Grade9OutcomeId[];
  questions: WrittenQuestion[];
}

export type Grade9Difficulty = 'easy' | 'medium' | 'hard';

export type Grade9TestOptionIndex = 0 | 1 | 2 | 3 | 4;

export interface Grade9TestQuestion {
  id: string;
  outcomeId: Grade9OutcomeId;
  topicTitle: string;
  difficulty: Grade9Difficulty;
  question: string;
  /** Beş seçenekli çoktan seçmeli soru. */
  options: [string, string, string, string, string];
  correctIndex: Grade9TestOptionIndex;
  explanation: string;
  recommendedLessonId: string;
}

export interface Grade9TestAttempt {
  id: string;
  dateIso: string;
  outcomeFilter: Grade9OutcomeId | 'all' | Grade9ThemeId;
  difficultyFilter: Grade9Difficulty | 'mixed';
  totalCount: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  percentage: number;
  durationSeconds: number;
  weakOutcomes: Grade9OutcomeId[];
  questionIds: string[];
}

export interface WrittenExamAttemptRecord {
  paperId: string;
  examSlotId: Grade9ExamSlotId;
  updatedAtIso: string;
  answers: Record<string, string>;
  rubricScores: Record<string, number>;
  totalScore: number;
  completed: boolean;
}

export interface GeneralReviewPackage {
  examSlotId: Grade9ExamSlotId;
  title: string;
  subtitle: string;
  outcomes: Grade9OutcomeId[];
  summaryHighlights: Array<{ topic: string; outcomeId: Grade9OutcomeId; points: string[] }>;
  comparisonTables: Array<{
    title: string;
    headers: string[];
    rows: string[][];
  }>;
  confusedPairs: Array<{
    pairTitle: string;
    leftLabel: string;
    leftFact: string;
    rightLabel: string;
    rightFact: string;
  }>;
  examWarnings: string[];
  solvedExamples: Array<{
    title: string;
    question: string;
    solutionSteps: string[];
    finalTakeaway: string;
  }>;
  quickRecallCards: Array<{ id: string; front: string; back: string }>;
}

export interface Grade9Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  targetSubSection: Grade9SubSectionId;
  conditionType: 'lesson-count' | 'test-count' | 'activity-count' | 'written-count' | 'accuracy-75';
  targetValue: number;
}

export interface Grade9Badge {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
  category: 'cell' | 'molecule' | 'detective' | 'enzyme' | 'taxonomy' | 'biodiversity';
  requiredActivityIds?: string[];
  requiredOutcomeIds?: Grade9OutcomeId[];
  minScore?: number;
}

export interface Grade9ProgressState {
  watchedLessonIds: string[];
  lessonLastScene: Record<string, number>;
  completedMiniChecks: string[];
  completedActivityIds: string[];
  testSolvedIds: string[];
  testHistory: Grade9TestAttempt[];
  writtenAttempts: Record<string, WrittenExamAttemptRecord>;
  claimedQuestIds: string[];
  xp: number;
}
