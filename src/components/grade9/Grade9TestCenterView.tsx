import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Flame,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { OUTCOME_MAP, TYMM_CURRICULUM_OUTCOMES } from '../../data/grade9/curriculum';
import { GRADE9_TEST_POOL } from '../../data/grade9/topicTests';
import type { Grade9Difficulty, Grade9OutcomeId, Grade9TestQuestion, Grade9ThemeId } from '../../types/grade9';
import { evaluateGrade9Test, filterGrade9TestPool, selectGrade9TestQuestions } from '../../utils/grade9Engine';

interface Grade9TestCenterViewProps {
  onJumpToLesson: (lessonId: string) => void;
}

export const Grade9TestCenterView: React.FC<Grade9TestCenterViewProps> = ({ onJumpToLesson }) => {
  const { settings, grade9Progress, updateGrade9Progress, showToast } = useBioverse();

  const [outcomeFilter, setOutcomeFilter] = useState<Grade9OutcomeId | 'all' | Grade9ThemeId>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<Grade9Difficulty | 'mixed'>(
    settings.defaultTestDifficulty ?? 'mixed',
  );
  const [requestedSize, setRequestedSize] = useState<number>(settings.defaultTestSize ?? 10);

  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [questions, setQuestions] = useState<Grade9TestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [poolResetNotified, setPoolResetNotified] = useState(false);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  const matchingPool = useMemo(
    () => filterGrade9TestPool(GRADE9_TEST_POOL, outcomeFilter, difficultyFilter),
    [outcomeFilter, difficultyFilter],
  );

  useEffect(() => {
    if (phase !== 'running') return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  const startTest = () => {
    const selection = selectGrade9TestQuestions({
      pool: GRADE9_TEST_POOL,
      outcomeFilter,
      difficultyFilter,
      requestedSize,
      solvedIds: grade9Progress.testSolvedIds,
    });
    if (selection.questions.length === 0) {
      showToast('Bu filtreye uygun soru bulunamadı.');
      return;
    }
    setQuestions(selection.questions);
    setCurrentIndex(0);
    setAnswers({});
    setElapsedSec(0);
    setPoolResetNotified(selection.poolExhaustedReset);
    setStreak(0);
    setMaxStreak(0);
    setPhase('running');
  };

  const finishTest = () => {
    const evaluation = evaluateGrade9Test({
      questions,
      answers,
      outcomeFilter,
      difficultyFilter,
      durationSeconds: elapsedSec,
    });
    updateGrade9Progress((prev) => {
      const mergedSolved = Array.from(
        new Set([...prev.testSolvedIds, ...questions.map((q) => q.id)]),
      );
      const earnedXp = Math.max(15, evaluation.attempt.correctCount * 8);
      return {
        ...prev,
        testSolvedIds: mergedSolved,
        testHistory: [evaluation.attempt, ...prev.testHistory].slice(0, 30),
        xp: prev.xp + earnedXp,
      };
    });
    setPhase('result');
    showToast(`Test tamamlandı! Doğruluk: %${evaluation.attempt.percentage}`);
  };

  const evaluation = useMemo(() => {
    if (phase !== 'result') return null;
    return evaluateGrade9Test({
      questions,
      answers,
      outcomeFilter,
      difficultyFilter,
      durationSeconds: elapsedSec,
    });
  }, [phase, questions, answers, outcomeFilter, difficultyFilter, elapsedSec]);

  if (phase === 'setup') {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-emerald-600" />
                9. Sınıf Test Çözme Merkezi
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                14 kazanım havuzundan ({GRADE9_TEST_POOL.length} soru) seçtiğin konu ve zorlukta, tekrar etmeyen akıllı sıralamayla test oluştur.
              </p>
            </div>
            <div className="font-mono text-xs px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 tabular-nums">
              Uygun Havuz: <strong>{matchingPool.length}</strong> Soru
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Topic / Outcome Select */}
            <div className="md:col-span-2">
              <label htmlFor="test-outcome-select" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Konu / Kazanım Filtresi
              </label>
              <select
                id="test-outcome-select"
                value={outcomeFilter}
                onChange={(e) => setOutcomeFilter(e.target.value as typeof outcomeFilter)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="all">Tüm 9. Sınıf Biyoloji (14 Kazanım Karma)</option>
                <option value="yasam">1. Tema: Yaşam (BİY.9.1.1 – BİY.9.1.8)</option>
                <option value="organizasyon">2. Tema: Organizasyon (BİY.9.2.1 – BİY.9.2.6)</option>
                {TYMM_CURRICULUM_OUTCOMES.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.codeLabel} — {o.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty & Size */}
            <div className="space-y-3">
              <div>
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Zorluk Düzeyi</div>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { id: 'mixed', label: 'Karma' },
                    { id: 'easy', label: 'Kolay' },
                    { id: 'medium', label: 'Orta' },
                    { id: 'hard', label: 'Zor' },
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDifficultyFilter(d.id as typeof difficultyFilter)}
                      className={`py-1.5 rounded-lg border text-xs font-semibold transition ${
                        difficultyFilter === d.id
                          ? 'border-slate-900 dark:border-emerald-500 bg-slate-900 dark:bg-emerald-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Soru Sayısı</div>
                <div className="grid grid-cols-4 gap-1">
                  {[5, 10, 15, 20].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setRequestedSize(sz)}
                      className={`py-1.5 rounded-lg border font-mono text-xs font-semibold tabular-nums transition ${
                        requestedSize === sz
                          ? 'border-slate-900 dark:border-emerald-500 bg-slate-900 dark:bg-emerald-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Çözülen benzersiz soru sayısı: <strong className="font-mono text-slate-800 dark:text-slate-200">{grade9Progress.testSolvedIds.length}</strong> / {GRADE9_TEST_POOL.length}
            </div>
            <button
              type="button"
              onClick={startTest}
              disabled={matchingPool.length === 0}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 transition"
            >
              <Play className="w-4 h-4" />
              Testi Başlat
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'running') {
    const q = questions[currentIndex];
    const picked = answers[q.id];
    const answered = picked !== undefined;
    const correctSoFar = questions.filter((qq) => answers[qq.id] === qq.correctIndex).length;
    const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded tabular-nums">
              Soru {currentIndex + 1} / {questions.length}
            </span>
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
              {q.outcomeId.replace('BIY.', 'BİY.')}
            </span>
            <span className="text-slate-500">· {q.topicTitle}</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Timer className="w-3.5 h-3.5" /> {elapsedSec} sn
            </span>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="text-slate-500 hover:text-slate-800 dark:hover:text-white underline"
            >
              Çık
            </button>
          </div>
        </div>

        {poolResetNotified && currentIndex === 0 && (
          <div className="text-xs rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-amber-900 dark:text-amber-200">
            Bu filtredeki tüm çözülmemiş sorular tamamlandığı için havuzdaki önceki sorularla karma yenileme yapıldı.
          </div>
        )}

        {/* Oyunlaştırılmış HUD */}
        <div className="rounded-2xl border border-white/10 bg-white/40 dark:bg-white/[0.04] px-3.5 py-3 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" /> {correctSoFar} doğru
            </span>
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg transition ${
              streak >= 3
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 shadow-[0_0_18px_-4px_rgba(249,181,54,0.7)]'
                : 'bg-white/60 dark:bg-white/5 text-slate-600 dark:text-slate-300'
            }`}>
              <Flame className={`w-3.5 h-3.5 ${streak >= 3 ? 'text-amber-500' : ''}`} /> {streak} seri
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300">
              <Trophy className="w-3.5 h-3.5" /> En iyi: {maxStreak}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300">
              <Zap className="w-3.5 h-3.5" /> +{correctSoFar * 8} XP
            </span>
            <span className="ms-auto font-mono text-slate-500 dark:text-slate-400 tabular-nums">%{progressPct}</span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-violet-400 transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">{q.question}</p>

        <div className="grid grid-cols-1 gap-2.5">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correctIndex;
            const isPicked = picked === idx;
            let cls =
              'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800';
            if (answered) {
              if (isCorrect) {
                cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100 font-semibold';
              } else if (isPicked) {
                cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => {
                  setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                  if (idx === q.correctIndex) {
                    const next = streak + 1;
                    setStreak(next);
                    setMaxStreak((m) => Math.max(m, next));
                  } else {
                    setStreak(0);
                  }
                }}
                className={`text-start px-4 py-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 transition ${cls}`}
              >
                <span>
                  <strong className="font-mono me-2">{String.fromCharCode(65 + idx)})</strong>
                  {opt}
                </span>
                {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {answered && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            <strong>Bilimsel Açıklama:</strong> {q.explanation}
          </div>
        )}

        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Önceki
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold"
            >
              Sonraki <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={finishTest}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
            >
              Testi Bitir ve Analizi Gör
            </button>
          )}
        </div>
      </div>
    );
  }

  // Result Analysis Phase
  return (
    <div className="space-y-5">
      {evaluation && (
        <>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                  Test Sonuç Raporu
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  Başarı Oranı: %{evaluation.attempt.percentage}
                </h2>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300">
                    <Flame className="w-3.5 h-3.5" /> En uzun seri: {maxStreak}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-500/15 text-violet-700 dark:text-violet-300">
                    <Zap className="w-3.5 h-3.5" /> Kazanılan XP: +{Math.max(15, evaluation.attempt.correctCount * 8)}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Yeni Test Oluştur
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Doğru</div>
                <div className="text-xl font-bold font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {evaluation.attempt.correctCount}
                </div>
              </div>
              <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50/60 dark:bg-rose-950/30 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Yanlış</div>
                <div className="text-xl font-bold font-mono text-rose-700 dark:text-rose-400 tabular-nums">
                  {evaluation.attempt.wrongCount}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Boş</div>
                <div className="text-xl font-bold font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                  {evaluation.attempt.blankCount}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Süre</div>
                <div className="text-xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                  {evaluation.attempt.durationSeconds} sn
                </div>
              </div>
            </div>
          </div>

          {evaluation.recommendedLessons.length > 0 && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-300 mb-3">
                <AlertCircle className="w-4 h-4" />
                Geliştirilmesi Gereken Kazanımlar ve Çalışma Önerisi
              </div>
              <div className="space-y-2.5">
                {evaluation.recommendedLessons.map((rec) => (
                  <div
                    key={rec.outcomeId}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-3"
                  >
                    <div className="text-xs">
                      <span className="font-mono font-bold text-slate-900 dark:text-white">
                        {OUTCOME_MAP[rec.outcomeId]?.codeLabel}
                      </span>{' '}
                      — {OUTCOME_MAP[rec.outcomeId]?.title}{' '}
                      <span className="font-mono text-rose-600 dark:text-rose-400 ms-1 tabular-nums">
                        (%{rec.accuracyPct} doğruluk)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(rec.lessonId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Konuyu Çalış
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
