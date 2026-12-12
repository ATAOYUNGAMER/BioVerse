import type {
  Grade9Badge,
  Grade9Difficulty,
  Grade9OutcomeId,
  Grade9ProgressState,
  Grade9Quest,
  Grade9TestAttempt,
  Grade9TestQuestion,
  Grade9ThemeId,
  WrittenExamPaper,
} from '../types/grade9';
import { OUTCOME_MAP } from '../data/grade9/curriculum';

export interface Grade9TestSelectionOptions {
  pool: Grade9TestQuestion[];
  outcomeFilter: Grade9OutcomeId | 'all' | Grade9ThemeId;
  difficultyFilter: Grade9Difficulty | 'mixed';
  requestedSize: number;
  solvedIds: string[];
  randomFn?: () => number;
}

export interface Grade9TestSelectionResult {
  questions: Grade9TestQuestion[];
  poolExhaustedReset: boolean;
  totalMatchingCount: number;
  remainingUnseenCount: number;
}

export function filterGrade9TestPool(
  pool: Grade9TestQuestion[],
  outcomeFilter: Grade9OutcomeId | 'all' | Grade9ThemeId,
  difficultyFilter: Grade9Difficulty | 'mixed',
): Grade9TestQuestion[] {
  return pool.filter((q) => {
    if (outcomeFilter === 'yasam' || outcomeFilter === 'organizasyon') {
      const outcome = OUTCOME_MAP[q.outcomeId];
      if (!outcome || outcome.themeId !== outcomeFilter) return false;
    } else if (outcomeFilter !== 'all' && q.outcomeId !== outcomeFilter) {
      return false;
    }
    if (difficultyFilter !== 'mixed' && q.difficulty !== difficultyFilter) {
      return false;
    }
    return true;
  });
}

function shuffleWithRng<T>(items: T[], randomFn: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function selectGrade9TestQuestions(
  options: Grade9TestSelectionOptions,
): Grade9TestSelectionResult {
  const rng = options.randomFn ?? Math.random;
  const matching = filterGrade9TestPool(
    options.pool,
    options.outcomeFilter,
    options.difficultyFilter,
  );
  if (matching.length === 0) {
    return {
      questions: [],
      poolExhaustedReset: false,
      totalMatchingCount: 0,
      remainingUnseenCount: 0,
    };
  }

  const solvedSet = new Set(options.solvedIds);
  const unseen = matching.filter((q) => !solvedSet.has(q.id));
  const seen = matching.filter((q) => solvedSet.has(q.id));
  const targetCount = Math.max(1, Math.min(options.requestedSize, matching.length));

  if (unseen.length >= targetCount) {
    const chosen = shuffleWithRng(unseen, rng).slice(0, targetCount);
    return {
      questions: chosen,
      poolExhaustedReset: false,
      totalMatchingCount: matching.length,
      remainingUnseenCount: unseen.length - chosen.length,
    };
  }

  // Pull all unseen first, then top up from seen without duplicate IDs
  const shuffledUnseen = shuffleWithRng(unseen, rng);
  const neededFromSeen = Math.max(0, targetCount - shuffledUnseen.length);
  const shuffledSeen = shuffleWithRng(seen, rng).slice(0, neededFromSeen);
  const chosen = [...shuffledUnseen, ...shuffledSeen];

  return {
    questions: chosen,
    poolExhaustedReset: unseen.length < targetCount,
    totalMatchingCount: matching.length,
    remainingUnseenCount: 0,
  };
}

export interface Grade9TestEvaluation {
  attempt: Grade9TestAttempt;
  outcomeBreakdown: Array<{
    outcomeId: Grade9OutcomeId;
    total: number;
    correct: number;
    wrong: number;
    blank: number;
    accuracyPct: number;
  }>;
  recommendedLessons: Array<{
    outcomeId: Grade9OutcomeId;
    lessonId: string;
    accuracyPct: number;
  }>;
}

export function evaluateGrade9Test(params: {
  questions: Grade9TestQuestion[];
  answers: Record<string, number>;
  outcomeFilter: Grade9OutcomeId | 'all' | Grade9ThemeId;
  difficultyFilter: Grade9Difficulty | 'mixed';
  durationSeconds: number;
}): Grade9TestEvaluation {
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const byOutcome = new Map<
    Grade9OutcomeId,
    { total: number; correct: number; wrong: number; blank: number; lessonId: string }
  >();

  for (const q of params.questions) {
    const picked = params.answers[q.id];
    const bucket = byOutcome.get(q.outcomeId) ?? {
      total: 0,
      correct: 0,
      wrong: 0,
      blank: 0,
      lessonId: q.recommendedLessonId,
    };
    bucket.total += 1;

    if (picked === undefined || picked < 0 || picked > 3) {
      blankCount += 1;
      bucket.blank += 1;
    } else if (picked === q.correctIndex) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      wrongCount += 1;
      bucket.wrong += 1;
    }
    byOutcome.set(q.outcomeId, bucket);
  }

  const totalCount = params.questions.length;
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const outcomeBreakdown = Array.from(byOutcome.entries()).map(([outcomeId, stats]) => ({
    outcomeId,
    total: stats.total,
    correct: stats.correct,
    wrong: stats.wrong,
    blank: stats.blank,
    accuracyPct: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
  }));

  const weakOutcomes = outcomeBreakdown
    .filter((o) => o.accuracyPct < 70 || o.wrong > 0)
    .sort((a, b) => a.accuracyPct - b.accuracyPct)
    .map((o) => o.outcomeId);

  const recommendedLessons = outcomeBreakdown
    .filter((o) => o.accuracyPct < 80)
    .sort((a, b) => a.accuracyPct - b.accuracyPct)
    .map((o) => ({
      outcomeId: o.outcomeId,
      lessonId: byOutcome.get(o.outcomeId)?.lessonId ?? 'lesson-9-1-1',
      accuracyPct: o.accuracyPct,
    }));

  const attempt: Grade9TestAttempt = {
    id: `g9test-${Date.now()}`,
    dateIso: new Date().toISOString(),
    outcomeFilter: params.outcomeFilter,
    difficultyFilter: params.difficultyFilter,
    totalCount,
    correctCount,
    wrongCount,
    blankCount,
    percentage,
    durationSeconds: Math.max(1, Math.round(params.durationSeconds)),
    weakOutcomes,
    questionIds: params.questions.map((q) => q.id),
  };

  return {
    attempt,
    outcomeBreakdown,
    recommendedLessons,
  };
}

export function computeWrittenExamScore(
  paper: WrittenExamPaper,
  rubricScores: Record<string, number>,
): { totalScore: number; gradedCount: number; maxScore: number } {
  let totalScore = 0;
  let gradedCount = 0;
  let maxScore = 0;

  for (const q of paper.questions) {
    maxScore += q.points;
    const raw = rubricScores[q.id];
    if (typeof raw === 'number' && !Number.isNaN(raw)) {
      gradedCount += 1;
      totalScore += Math.max(0, Math.min(q.points, raw));
    }
  }

  return {
    totalScore: Math.round(totalScore * 10) / 10,
    gradedCount,
    maxScore,
  };
}

export interface LevelStatus {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPct: number;
}

const LEVEL_THRESHOLDS = [
  { level: 1, minXp: 0, title: 'Gözlemci Çırağı' },
  { level: 2, minXp: 150, title: 'Mikroskop Araştırmacısı' },
  { level: 3, minXp: 350, title: 'Molekül Çözümleyicisi' },
  { level: 4, minXp: 650, title: 'Hücre Mimarı' },
  { level: 5, minXp: 1050, title: 'Taksonomi Kâşifi' },
  { level: 6, minXp: 1550, title: 'Biyoloji Uzmanı' },
];

export function computeLevelFromXp(xp: number): LevelStatus {
  const safeXp = Math.max(0, Math.floor(xp));
  let current = LEVEL_THRESHOLDS[0];
  let next = LEVEL_THRESHOLDS[1];

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (safeXp >= LEVEL_THRESHOLDS[i].minXp) {
      current = LEVEL_THRESHOLDS[i];
      next = LEVEL_THRESHOLDS[i + 1] ?? {
        level: current.level + 1,
        minXp: current.minXp + 500,
        title: 'Maarif Bilim Elçisi',
      };
    }
  }

  const span = Math.max(1, next.minXp - current.minXp);
  const progressInLevel = Math.max(0, safeXp - current.minXp);
  const progressPct = Math.min(100, Math.round((progressInLevel / span) * 100));

  return {
    level: current.level,
    title: current.title,
    currentLevelXp: progressInLevel,
    nextLevelXp: span,
    progressPct,
  };
}

export function getQuestProgress(
  quest: Grade9Quest,
  progress: Grade9ProgressState,
): { currentValue: number; targetValue: number; completed: boolean; claimed: boolean } {
  let currentValue = 0;
  switch (quest.conditionType) {
    case 'lesson-count':
      currentValue = progress.watchedLessonIds.length;
      break;
    case 'activity-count':
      currentValue = progress.completedActivityIds.length;
      break;
    case 'test-count':
      currentValue = progress.testHistory.length;
      break;
    case 'written-count':
      currentValue = Object.values(progress.writtenAttempts).filter((a) => a.completed).length;
      break;
    case 'accuracy-75':
      currentValue = progress.testHistory.some((t) => t.percentage >= 75) ? 1 : 0;
      break;
  }

  return {
    currentValue: Math.min(currentValue, quest.targetValue),
    targetValue: quest.targetValue,
    completed: currentValue >= quest.targetValue,
    claimed: progress.claimedQuestIds.includes(quest.id),
  };
}

export function evaluateEarnedBadges(
  badges: Grade9Badge[],
  progress: Grade9ProgressState,
): Array<Grade9Badge & { earned: boolean }> {
  const completedActivities = new Set(progress.completedActivityIds);
  const watchedCount = progress.watchedLessonIds.length;
  const maxTestPct = progress.testHistory.reduce((acc, t) => Math.max(acc, t.percentage), 0);
  const completedWrittens = Object.values(progress.writtenAttempts).filter((w) => w.completed).length;

  return badges.map((badge) => {
    let earned = false;
    if (badge.requiredActivityIds && badge.requiredActivityIds.length > 0) {
      earned = badge.requiredActivityIds.every((id) => completedActivities.has(id));
    }
    if (!earned && badge.category === 'detective') {
      earned =
        completedActivities.has('act-scientific-method') &&
        (maxTestPct >= (badge.minScore ?? 70) || completedWrittens >= 1);
    }
    if (!earned && badge.category === 'cell' && watchedCount >= 5 && completedActivities.has('act-cells-3d')) {
      earned = true;
    }
    return {
      ...badge,
      earned,
    };
  });
}

export function validateWrittenExamPaper(paper: WrittenExamPaper): {
  questionCount: number;
  sumPoints: number;
  uniquePromptCount: number;
  hasMultipleChoiceLeak: boolean;
} {
  const sumPoints = paper.questions.reduce((acc, q) => acc + q.points, 0);
  const uniquePrompts = new Set(paper.questions.map((q) => q.prompt.trim().toLowerCase()));
  const hasMultipleChoiceLeak = paper.questions.some(
    (q) =>
      /\bA\)\s.+\bB\)\s.+\bC\)\s.+\bD\)/.test(q.prompt) ||
      q.prompt.toLowerCase().includes('aşağıdakilerden hangisi doğrudur'),
  );

  return {
    questionCount: paper.questions.length,
    sumPoints,
    uniquePromptCount: uniquePrompts.size,
    hasMultipleChoiceLeak,
  };
}
