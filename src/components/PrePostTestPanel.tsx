import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  RotateCcw,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { AssessmentState } from '../types/lms';
import { PRE_POST_TEST_QUESTIONS } from '../data/curriculumData';

interface PrePostTestPanelProps {
  assessment: AssessmentState;
  onSubmitTest: (
    mode: 'pre' | 'post',
    answers: Record<string, number>,
    score: number
  ) => void;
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
  const [currentIdx, setCurrentIdx] = useState(0);
  const [stepDir, setStepDir] = useState<'forward' | 'backward'>('forward');

  const isCompleted =
    mode === 'pre' ? assessment.preTestCompleted : assessment.postTestCompleted;
  const savedAnswers =
    mode === 'pre' ? assessment.preTestAnswers : assessment.postTestAnswers;
  const savedScore =
    mode === 'pre' ? assessment.preTestScore : assessment.postTestScore;

  const activeAnswers = isCompleted ? savedAnswers : draftAnswers;
  const answeredCount = Object.keys(activeAnswers).length;
  const totalQ = PRE_POST_TEST_QUESTIONS.length;
  const currentQ = PRE_POST_TEST_QUESTIONS[currentIdx];

  const switchMode = (nextMode: 'pre' | 'post') => {
    setMode(nextMode);
    setDraftAnswers(
      nextMode === 'pre' ? assessment.preTestAnswers : assessment.postTestAnswers
    );
    setCurrentIdx(0);
    setStepDir('forward');
  };

  const goToIndex = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalQ) return;
    setStepDir(nextIdx >= currentIdx ? 'forward' : 'backward');
    setCurrentIdx(nextIdx);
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
    setCurrentIdx(0);
    setStepDir('forward');
    onResetTest(mode);
  };

  const scoreDelta =
    assessment.preTestScore !== null && assessment.postTestScore !== null
      ? assessment.postTestScore - assessment.preTestScore
      : null;

  return (
    <div className="surface-panel rounded-[16px] p-5 sm:p-7 space-y-5 panel-enter">
      {/* Header + Mode Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[rgba(94,33,43,0.12)]">
        <div className="space-y-1">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary">
            Cek Pemahaman Awal &amp; Akhir (10 Soal)
          </h3>
          <p className="text-xs sm:text-sm text-ink-secondary prose-measure leading-relaxed">
            1 soal per layar biar ringan dibaca. Isi di awal (Pre-Test) dan akhir kelas (Post-Test) untuk lihat progresmu.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => switchMode('pre')}
            aria-pressed={mode === 'pre'}
            className={`pressable min-h-[40px] px-4 py-1.5 rounded-[10px] text-xs font-bold border whitespace-nowrap ${
              mode === 'pre'
                ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                : 'bg-surface-subtle text-ink-primary border-[rgba(94,33,43,0.15)] hover:bg-accent-blush'
            }`}
          >
            Pre-Test{' '}
            {assessment.preTestScore !== null
              ? `(${assessment.preTestScore}/${totalQ})`
              : ''}
          </button>
          <button
            type="button"
            onClick={() => switchMode('post')}
            aria-pressed={mode === 'post'}
            className={`pressable min-h-[40px] px-4 py-1.5 rounded-[10px] text-xs font-bold border whitespace-nowrap ${
              mode === 'post'
                ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                : 'bg-surface-subtle text-ink-primary border-[rgba(94,33,43,0.15)] hover:bg-accent-blush'
            }`}
          >
            Post-Test{' '}
            {assessment.postTestScore !== null
              ? `(${assessment.postTestScore}/${totalQ})`
              : ''}
          </button>
        </div>
      </div>

      {/* Score Comparison Summary */}
      {(assessment.preTestScore !== null || assessment.postTestScore !== null) && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="surface-tinted rounded-[12px] p-3.5">
            <span className="text-xs font-semibold text-ink-muted block">
              Skor Awal (Pre-Test)
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary tabular-nums mt-0.5">
              {assessment.preTestScore !== null
                ? `${assessment.preTestScore * 10}%`
                : 'Belum diisi'}
            </p>
          </div>
          <div className="surface-tinted rounded-[12px] p-3.5">
            <span className="text-xs font-semibold text-ink-muted block">
              Skor Akhir (Post-Test)
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-accent-primary tabular-nums mt-0.5">
              {assessment.postTestScore !== null
                ? `${assessment.postTestScore * 10}%`
                : 'Belum diisi'}
            </p>
          </div>
          <div className="rounded-[12px] p-3.5 bg-accent-sage/75 border border-[rgba(61,85,56,0.22)]">
            <span className="text-xs font-semibold text-accent-sageText inline-flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              Perkembangan
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-accent-sageText tabular-nums mt-0.5">
              {scoreDelta !== null
                ? `${scoreDelta >= 0 ? '+' : ''}${scoreDelta * 10}%`
                : 'Selesaikan keduanya'}
            </p>
          </div>
        </div>
      )}

      {/* Completed View: Clean Score + Collapsible Review Accordion */}
      {isCompleted && savedScore !== null ? (
        <div className="space-y-4">
          <div className="alert-enter editorial-wash rounded-[14px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Award
                className="w-6 h-6 text-accent-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold text-ink-primary">
                  {mode === 'pre'
                    ? 'Nilai Awal Tersimpan'
                    : 'Cek Pemahaman Akhir Selesai'}
                  :{' '}
                  <span className="text-accent-primary tabular-nums">
                    {savedScore} dari {totalQ} benar ({savedScore * 10}%)
                  </span>
                </p>
                <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
                  {mode === 'pre'
                    ? 'Sip! Sekarang pelajari Modul 1–6 pelan-pelan, lalu cek ulang di Post-Test.'
                    : 'Keren! Buka lipatan di bawah kalau mau lihat pembahasan tiap soal.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRetake}
              className="pressable min-h-[40px] px-3.5 py-2 rounded-[10px] bg-surface-elevated border border-[rgba(94,33,43,0.18)] text-xs font-semibold text-ink-primary inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ulangi</span>
            </button>
          </div>

          <details className="acc-panel">
            <summary className="px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-ink-primary">
              <span>Buka Pembahasan Semua {totalQ} Soal</span>
              <ChevronDown
                className="acc-chevron w-4 h-4 text-ink-muted shrink-0"
                aria-hidden="true"
              />
            </summary>
            <div className="p-4 sm:p-5 space-y-4 divide-y divide-[rgba(94,33,43,0.1)]">
              {PRE_POST_TEST_QUESTIONS.map((q, idx) => {
                const chosen = savedAnswers[q.id];
                const isRight = chosen === q.correctIndex;
                return (
                  <div key={q.id} className="pt-4 first:pt-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-ink-muted">
                        Soal {idx + 1} · {q.loTag}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-bold ${
                          isRight
                            ? 'text-accent-sageText'
                            : 'text-status-alertText'
                        }`}
                      >
                        {isRight ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Benar</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Perlu ditinjau</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-ink-primary">
                      {q.question}
                    </p>
                    <p className="text-xs text-accent-sageText font-semibold">
                      Jawaban tepat: {q.options[q.correctIndex]}
                    </p>
                    <p className="text-xs text-ink-secondary leading-relaxed prose-measure">
                      {q.rationale}{' '}
                      <span className="text-ink-muted">({q.source})</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </details>
        </div>
      ) : (
        /* Active 1-Question-per-Screen Stepper Deck */
        <div className="space-y-4">
          {/* Compact 1..10 Progress Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Navigasi nomor soal"
            >
              {PRE_POST_TEST_QUESTIONS.map((q, idx) => {
                const isCurrent = idx === currentIdx;
                const hasAnswer = draftAnswers[q.id] !== undefined;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`pressable w-8 h-8 rounded-[9px] text-xs font-bold tabular-nums border ${
                      isCurrent
                        ? 'bg-accent-primary text-[#FFFDFC] border-accent-primary'
                        : hasAnswer
                          ? 'bg-accent-sage text-accent-sageText border-[rgba(61,85,56,0.3)]'
                          : 'bg-surface-subtle text-ink-secondary border-[rgba(94,33,43,0.14)]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-semibold text-ink-muted tabular-nums">
              Terjawab {answeredCount}/{totalQ}
            </span>
          </div>

          {/* Single Question Card */}
          <div className="overflow-x-clip">
            <div
              key={`${mode}-${currentQ.id}`}
              className={`${
                stepDir === 'forward'
                  ? 'step-enter-forward'
                  : 'step-enter-backward'
              } editorial-wash rounded-[14px] p-5 sm:p-6 space-y-4`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-accent-sageText bg-accent-sage px-2.5 py-1 rounded-full">
                  Soal {currentIdx + 1} dari {totalQ} · {currentQ.loTag}
                </span>
              </div>

              <p className="font-serif text-xl sm:text-2xl font-bold text-ink-primary leading-snug prose-measure">
                {currentQ.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentQ.options.map((opt, optIdx) => {
                  const isPicked = draftAnswers[currentQ.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(currentQ.id, optIdx)}
                      aria-pressed={isPicked}
                      className={`pressable min-h-[48px] px-4 py-3 rounded-[12px] border text-left text-xs sm:text-sm leading-snug ${
                        isPicked
                          ? 'border-2 border-accent-primary bg-accent-blush text-ink-primary font-semibold'
                          : 'border-[rgba(94,33,43,0.16)] bg-surface-elevated hover:bg-surface-subtle text-ink-secondary'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Stepper Footer Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => goToIndex(currentIdx - 1)}
              className="pressable min-h-[42px] px-4 py-2 rounded-[10px] bg-surface-subtle hover:bg-accent-blush disabled:opacity-40 text-ink-primary text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex items-center gap-2">
              {currentIdx < totalQ - 1 ? (
                <button
                  type="button"
                  onClick={() => goToIndex(currentIdx + 1)}
                  className="pressable min-h-[42px] px-4 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>Soal Berikutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={answeredCount < totalQ}
                  onClick={handleFinish}
                  className="pressable btn-halo min-h-[42px] px-5 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover disabled:opacity-45 disabled:cursor-not-allowed text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Lihat Skor &amp; Pembahasan</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
