import React, { useMemo, useState } from 'react';
import {
  Award,
  BookCheck,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileText,
  Info,
  RotateCcw,
} from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { EXAM_SLOT_GUIDES, OUTCOME_MAP } from '../../data/grade9/curriculum';
import { WRITTEN_EXAMS_BY_SLOT } from '../../data/grade9/writtenExams';
import type { Grade9ExamSlotId, WrittenQuestionType } from '../../types/grade9';
import { computeWrittenExamScore } from '../../utils/grade9Engine';
import { ExamVisualRenderer } from './ExamVisualRenderer';

const TYPE_LABELS: Record<WrittenQuestionType, string> = {
  'acik-uclu': 'Açık Uçlu',
  karsilastirma: 'Karşılaştırma',
  'neden-sonuc': 'Neden–Sonuç',
  'grafik-yorumlama': 'Grafik Yorumlama',
  'deney-cikarimi': 'Deney Çıkarımı',
  'sema-isimlendirme': 'Şema & Yapı',
  'bilimsel-aciklama': 'Bilimsel Açıklama',
  'tablo-doldurma': 'Tablo Tamamlama',
  'hipotez-kurma': 'Hipotez & Tahmin',
  'durum-degerlendirme': 'Durum Değerlendirme',
};

interface Grade9WrittenExamsViewProps {
  examSlotId: Grade9ExamSlotId;
  onJumpToReview: (slotId: Grade9ExamSlotId) => void;
}

export const Grade9WrittenExamsView: React.FC<Grade9WrittenExamsViewProps> = ({
  examSlotId,
  onJumpToReview,
}) => {
  const { grade9Progress, updateGrade9Progress, showToast } = useBioverse();
  const [selectedPaperNum, setSelectedPaperNum] = useState<1 | 2 | 3>(1);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  const guide = EXAM_SLOT_GUIDES[examSlotId];
  const papers = WRITTEN_EXAMS_BY_SLOT[examSlotId];
  const activePaper = useMemo(
    () => papers.find((p) => p.paperNumber === selectedPaperNum) ?? papers[0],
    [papers, selectedPaperNum],
  );

  const savedAttempt = grade9Progress.writtenAttempts[activePaper.id];
  const answers = savedAttempt?.answers ?? {};
  const rubricScores = savedAttempt?.rubricScores ?? {};

  const scoreSummary = useMemo(
    () => computeWrittenExamScore(activePaper, rubricScores),
    [activePaper, rubricScores],
  );

  const handleAnswerChange = (qId: string, text: string) => {
    updateGrade9Progress((prev) => {
      const existing = prev.writtenAttempts[activePaper.id] ?? {
        paperId: activePaper.id,
        examSlotId,
        updatedAtIso: new Date().toISOString(),
        answers: {},
        rubricScores: {},
        totalScore: 0,
        completed: false,
      };
      const nextAnswers = { ...existing.answers, [qId]: text };
      return {
        ...prev,
        writtenAttempts: {
          ...prev.writtenAttempts,
          [activePaper.id]: {
            ...existing,
            updatedAtIso: new Date().toISOString(),
            answers: nextAnswers,
          },
        },
      };
    });
  };

  const handleSetRubricScore = (qId: string, pts: number) => {
    updateGrade9Progress((prev) => {
      const existing = prev.writtenAttempts[activePaper.id] ?? {
        paperId: activePaper.id,
        examSlotId,
        updatedAtIso: new Date().toISOString(),
        answers: {},
        rubricScores: {},
        totalScore: 0,
        completed: false,
      };
      const nextRubric = { ...existing.rubricScores, [qId]: pts };
      const computed = computeWrittenExamScore(activePaper, nextRubric);
      return {
        ...prev,
        writtenAttempts: {
          ...prev.writtenAttempts,
          [activePaper.id]: {
            ...existing,
            updatedAtIso: new Date().toISOString(),
            rubricScores: nextRubric,
            totalScore: computed.totalScore,
          },
        },
      };
    });
  };

  const handleFinalizeExam = () => {
    const computed = computeWrittenExamScore(activePaper, rubricScores);
    updateGrade9Progress((prev) => {
      const existing = prev.writtenAttempts[activePaper.id] ?? {
        paperId: activePaper.id,
        examSlotId,
        updatedAtIso: new Date().toISOString(),
        answers: {},
        rubricScores: {},
        totalScore: 0,
        completed: false,
      };
      const firstCompletion = !existing.completed;
      return {
        ...prev,
        writtenAttempts: {
          ...prev.writtenAttempts,
          [activePaper.id]: {
            ...existing,
            updatedAtIso: new Date().toISOString(),
            totalScore: computed.totalScore,
            completed: true,
          },
        },
        xp: firstCompletion ? prev.xp + 60 : prev.xp,
      };
    });
    showToast(`Yazılı değerlendirmesi kaydedildi: ${computed.totalScore} / 100 Puan`);
  };

  const handleResetPaper = () => {
    updateGrade9Progress((prev) => {
      const next = { ...prev.writtenAttempts };
      delete next[activePaper.id];
      return { ...prev, writtenAttempts: next };
    });
    setRevealedMap({});
    setShowAllAnswers(false);
    showToast('Yazılı kağıdı temizlendi');
  };

  return (
    <div className="space-y-5">
      {/* Official Guide & Scope Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              {guide.termLabel} · Açık Uçlu Yazılı Simülasyonu
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{guide.title}</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {guide.themeSummary}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpToReview(examSlotId)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
          >
            <BookCheck className="w-4 h-4 text-emerald-600" />
            Bu Yazılının Genel Tekrarına Git
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              Kapsanan Kazanımlar
            </div>
            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
              {guide.coveredOutcomes.map((oid) => (
                <li key={oid}>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">{OUTCOME_MAP[oid].codeLabel}:</span>{' '}
                  {OUTCOME_MAP[oid].title}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              Sınav Odak İpuçları
            </div>
            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc ps-4">
              {guide.focusTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2 rounded-lg border border-blue-200 dark:border-blue-900/50 bg-blue-50/60 dark:bg-blue-950/20 px-3 py-2 text-[11px] text-blue-900 dark:text-blue-200">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{guide.practiceDisclaimer} Tamamı açık uçlu 20 sorudan oluşur; şıklı test sorusu içermez.</span>
        </div>
      </div>

      {/* Paper Selector (Deneme 1 / 2 / 3) & Live Score Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {papers.map((p) => {
            const active = p.paperNumber === selectedPaperNum;
            const rec = grade9Progress.writtenAttempts[p.id];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedPaperNum(p.paperNumber);
                  setRevealedMap({});
                  setShowAllAnswers(false);
                }}
                className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition flex items-center gap-2 ${
                  active
                    ? 'border-slate-900 dark:border-emerald-500 bg-slate-900 dark:bg-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{p.paperNumber}. Deneme (20 Soru)</span>
                {rec && (
                  <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-black/15 dark:bg-black/30 tabular-nums">
                    {rec.totalScore}/100
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs tabular-nums">
            Puan: <strong className="text-emerald-600 dark:text-emerald-400">{scoreSummary.totalScore} / 100</strong>{' '}
            <span className="text-slate-500">({scoreSummary.gradedCount}/20 rubrik)</span>
          </div>
          <button
            type="button"
            onClick={() => setShowAllAnswers((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showAllAnswers ? 'Tüm Cevapları Gizle' : 'Tüm Cevapları Göster'}
          </button>
          <button
            type="button"
            onClick={handleResetPaper}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Sıfırla
          </button>
        </div>
      </div>

      {/* 20 Open-Ended Exam Questions */}
      <div className="space-y-4">
        {activePaper.questions.map((q) => {
          const isOpen = showAllAnswers || Boolean(revealedMap[q.id]);
          const myScore = rubricScores[q.id];
          const partialPts = Math.round((q.points / 2) * 10) / 10;
          return (
            <article
              key={q.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    Soru {q.questionNumber} / 20
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    {q.outcomeId.replace('BIY.', 'BİY.')}
                  </span>
                  <span className="text-slate-600 dark:text-slate-300 font-medium">
                    · {TYPE_LABELS[q.type]}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {q.points} Puan
                </span>
              </div>

              {q.scenarioContext && (
                <div className="mt-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 italic">
                  {q.scenarioContext}
                </div>
              )}

              <p className="mt-3 text-sm font-medium text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
                {q.prompt}
              </p>

              {q.visualData && <ExamVisualRenderer visual={q.visualData} />}

              <div className="mt-3">
                <label htmlFor={`ans-${q.id}`} className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Öğrenci Yanıt Alanı (Açık Uçlu Cevabınızı Yazınız)
                </label>
                <textarea
                  id={`ans-${q.id}`}
                  rows={3}
                  value={answers[q.id] ?? ''}
                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                  placeholder="Bilimsel gerekçeleriyle yanıtınızı buraya yazınız..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setRevealedMap((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {isOpen ? 'Model Cevabı Gizle' : 'Model Cevap & Puanlama Rubriğini Göster'}
                </button>

                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 me-1">Öz Değerlendirme:</span>
                  {[
                    { label: '0 P', val: 0 },
                    { label: `Kısmi (${partialPts})`, val: partialPts },
                    { label: `Tam (${q.points})`, val: q.points },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSetRubricScore(q.id, opt.val)}
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-mono tabular-nums transition ${
                        myScore === opt.val
                          ? 'border-emerald-600 bg-emerald-600 text-white font-semibold'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {isOpen && (
                <div className="mt-3 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/25 p-3.5 space-y-2 text-xs">
                  <div>
                    <div className="font-bold text-emerald-900 dark:text-emerald-300 mb-0.5">
                      Örnek Tam Puan Cevabı:
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">{q.modelAnswer}</p>
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                      Anahtar Puanlama Noktaları:
                    </div>
                    <ul className="list-disc ps-4 text-slate-700 dark:text-slate-300 space-y-0.5">
                      {q.keyPoints.map((kp) => (
                        <li key={kp}>{kp}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-1 border-t border-emerald-200/70 dark:border-emerald-900/50 text-[11px] text-slate-600 dark:text-slate-400">
                    <div><strong>Tam:</strong> {q.partialCreditRubric.full}</div>
                    <div><strong>Kısmi:</strong> {q.partialCreditRubric.partial}</div>
                    <div><strong>Sıfır:</strong> {q.partialCreditRubric.zero}</div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom Finalize Banner */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </span>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {activePaper.title} — Puan: {scoreSummary.totalScore} / 100
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {scoreSummary.gradedCount} / 20 soru rubrik üzerinden puanlandı. Kaydettiğinizde Öğrenme İlerlemesi ekranına işlenir.
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleFinalizeExam}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition"
        >
          <ClipboardCheck className="w-4 h-4" />
          {savedAttempt?.completed ? 'Puanı Güncelle' : 'Yazılıyı Tamamla & Kaydet (+60 XP)'}
        </button>
      </div>
    </div>
  );
};
