import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { AssessmentState } from '../types/lms';
import { PRE_POST_TEST_QUESTIONS } from '../data/curriculumData';

interface PrePostTestPanelProps {
  assessment: AssessmentState;
  onSubmitTest: (mode: 'pre' | 'post', answers: Record<string, number>, score: number) => void;
  onResetTest: (mode: 'pre' | 'post') => void;
}

export function PrePostTestPanel({
  assessment,
  onSubmitTest,
  onResetTest,
}: PrePostTestPanelProps) {
  const [mode, setMode] = useState<'pre' | 'post'>(
    assessment.preTestCompleted && !assessment.postTestCompleted ? 'post' : 'pre'
  );
  const [draftAnswers, setDraftAnswers] = useState<Record<string, number>>(
    mode === 'pre' ? assessment.preTestAnswers : assessment.postTestAnswers
  );

  const isCompleted =
    mode === 'pre' ? assessment.preTestCompleted : assessment.postTestCompleted;
  const savedAnswers =
    mode === 'pre' ? assessment.preTestAnswers : assessment.postTestAnswers;
  const savedScore =
    mode === 'pre' ? assessment.preTestScore : assessment.postTestScore;

  const activeAnswers = isCompleted ? savedAnswers : draftAnswers;
  const answeredCount = Object.keys(activeAnswers).length;
  const totalQ = PRE_POST_TEST_QUESTIONS.length;

  const switchMode = (nextMode: 'pre' | 'post') => {
    setMode(nextMode);
    setDraftAnswers(
      nextMode === 'pre' ? assessment.preTestAnswers : assessment.postTestAnswers
    );
  };

  const handleSelectOption = (qId: string, optionIdx: number) => {
    if (isCompleted) return;
    setDraftAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleFinish = () => {
    let score = 0;
    for (const q of PRE_POST_TEST_QUESTIONS) {
      if (draftAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    }
    onSubmitTest(mode, draftAnswers, score);
  };

  const handleRetake = () => {
    setDraftAnswers({});
    onResetTest(mode);
  };

  const scoreDelta =
    assessment.preTestScore !== null && assessment.postTestScore !== null
      ? assessment.postTestScore - assessment.preTestScore
      : null;

  return (
    <div className="surface-panel rounded-[16px] p-5 sm:p-7 space-y-6 panel-enter">
      {/* Header + Pre/Post Comparison Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[rgba(94,33,43,0.12)]">
        <div className="space-y-1">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary">
            Evaluasi Pembelajaran · Pre-Test &amp; Post-Test (10 Soal Identik)
          </h3>
          <p className="text-xs sm:text-sm text-ink-secondary prose-measure leading-relaxed">
            Mengukur peningkatan pemahaman nyata dari Pekan 0 hingga akhir kohor (Evaluasi Tingkat 2 Kirkpatrick) pada 4 parameter siklus, tanda bahaya, fact-check, gizi, dan KB.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => switchMode('pre')}
            aria-pressed={mode === 'pre'}
            className={`pressable min-h-[42px] px-4 py-2 rounded-[10px] text-xs font-bold border whitespace-nowrap ${
              mode === 'pre'
                ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                : 'bg-surface-subtle text-ink-primary border-[rgba(94,33,43,0.15)] hover:bg-accent-blush'
            }`}
          >
            Pre-Test {assessment.preTestScore !== null ? `(${assessment.preTestScore}/${totalQ})` : ''}
          </button>
          <button
            type="button"
            onClick={() => switchMode('post')}
            aria-pressed={mode === 'post'}
            className={`pressable min-h-[42px] px-4 py-2 rounded-[10px] text-xs font-bold border whitespace-nowrap ${
              mode === 'post'
                ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                : 'bg-surface-subtle text-ink-primary border-[rgba(94,33,43,0.15)] hover:bg-accent-blush'
            }`}
          >
            Post-Test {assessment.postTestScore !== null ? `(${assessment.postTestScore}/${totalQ})` : ''}
          </button>
        </div>
      </div>

      {/* Score Delta Summary when both completed */}
      {(assessment.preTestScore !== null || assessment.postTestScore !== null) && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="surface-tinted rounded-[12px] p-4">
            <span className="text-xs font-semibold text-ink-muted block">Skor Pre-Test (Baseline)</span>
            <p className="font-serif text-3xl font-bold text-ink-primary tabular-nums mt-1">
              {assessment.preTestScore !== null
                ? `${assessment.preTestScore}/${totalQ} (${assessment.preTestScore * 10}%)`
                : 'Belum diisi'}
            </p>
          </div>
          <div className="surface-tinted rounded-[12px] p-4">
            <span className="text-xs font-semibold text-ink-muted block">Skor Post-Test (Akhir)</span>
            <p className="font-serif text-3xl font-bold text-accent-primary tabular-nums mt-1">
              {assessment.postTestScore !== null
                ? `${assessment.postTestScore}/${totalQ} (${assessment.postTestScore * 10}%)`
                : 'Belum diisi'}
            </p>
          </div>
          <div className="rounded-[12px] p-4 bg-accent-sage/75 border border-[rgba(61,85,56,0.22)]">
            <span className="text-xs font-semibold text-accent-sageText inline-flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              Peningkatan Pemahaman
            </span>
            <p className="font-serif text-3xl font-bold text-accent-sageText tabular-nums mt-1">
              {scoreDelta !== null
                ? `${scoreDelta >= 0 ? '+' : ''}${scoreDelta * 10}%`
                : 'Menunggu kedua tes'}
            </p>
          </div>
        </div>
      )}

      {/* Result Banner if current mode is completed */}
      {isCompleted && savedScore !== null && (
        <div className="editorial-wash rounded-[14px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Award className="w-6 h-6 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-ink-primary">
                {mode === 'pre' ? 'Baseline Pre-Test Tercatat' : 'Post-Test Akhir Selesai'}:{' '}
                <span className="text-accent-primary tabular-nums">
                  {savedScore} dari {totalQ} benar ({savedScore * 10}%)
                </span>
              </p>
              <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
                {mode === 'pre'
                  ? 'Bagus! Sekarang pelajari Modul 1–6 & Fact-check Corner, lalu kerjakan Post-Test untuk melihat perkembanganmu.'
                  : 'Target penguasaan usulan pilot adalah ≥ 75–80%. Tinjau kembali pembahasan di bawah untuk soal yang masih keliru.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRetake}
            className="pressable min-h-[40px] px-3.5 py-2 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs font-semibold text-ink-primary inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ulangi {mode === 'pre' ? 'Pre-Test' : 'Post-Test'}</span>
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {PRE_POST_TEST_QUESTIONS.map((q, idx) => {
          const chosen = activeAnswers[q.id];
          const isCorrect = isCompleted && chosen === q.correctIndex;
          return (
            <div
              key={q.id}
              className="pt-4 first:pt-0 border-t first:border-t-0 border-[rgba(94,33,43,0.12)] space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-accent-sageText bg-accent-sage px-2.5 py-1 rounded-full">
                  Soal {idx + 1}/{totalQ} · {q.loTag}
                </span>
                {isCompleted && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      isCorrect ? 'text-accent-sageText' : 'text-status-alertText'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Perlu ditinjau</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base font-semibold text-ink-primary leading-relaxed prose-measure">
                {q.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = chosen === optIdx;
                  const showRight = isCompleted && optIdx === q.correctIndex;
                  const showWrong = isCompleted && isPicked && optIdx !== q.correctIndex;

                  let style =
                    'border-[rgba(94,33,43,0.15)] bg-surface-elevated hover:bg-surface-subtle text-ink-secondary';
                  if (showRight) {
                    style = 'border-accent-sageText bg-accent-sage text-accent-sageText font-semibold';
                  } else if (showWrong) {
                    style = 'border-status-alertText bg-status-alertBg text-status-alertText font-semibold';
                  } else if (isPicked) {
                    style = 'border-accent-primary bg-accent-blush text-ink-primary font-semibold';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isCompleted}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      aria-pressed={isPicked}
                      className={`pressable min-h-[44px] px-3.5 py-2.5 rounded-[12px] border text-left text-xs sm:text-sm leading-snug ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isCompleted && (
                <div className="surface-tinted rounded-[12px] p-3.5 text-xs text-ink-secondary leading-relaxed prose-measure">
                  <strong className="text-ink-primary">Pembahasan:</strong> {q.rationale}{' '}
                  <span className="text-ink-muted">({q.source})</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Bar */}
      {!isCompleted && (
        <div className="pt-4 border-t border-[rgba(94,33,43,0.12)] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-ink-secondary tabular-nums">
            Terjawab: {answeredCount} dari {totalQ} soal
          </span>
          <button
            type="button"
            disabled={answeredCount < totalQ}
            onClick={handleFinish}
            className="pressable min-h-[44px] px-5 py-2.5 rounded-[12px] bg-accent-primary hover:bg-accent-primaryHover disabled:opacity-45 disabled:cursor-not-allowed text-[#FFFDFC] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            <span>
              Kumpulkan {mode === 'pre' ? 'Pre-Test' : 'Post-Test'} &amp; Lihat Pembahasan
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
