import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  RotateCcw,
} from 'lucide-react';
import { getFiqhNode } from '../utils/cycleLogic';

interface FiqhTrackViewProps {
  fiqhHistory: string[];
  onSelectOption: (nextKey: string) => void;
  onStepBack: () => void;
  onReset: () => void;
  onOpenCareTab: () => void;
}

export function FiqhTrackView({
  fiqhHistory,
  onSelectOption,
  onStepBack,
  onReset,
  onOpenCareTab,
}: FiqhTrackViewProps) {
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const currentFiqhKey = fiqhHistory[fiqhHistory.length - 1] || 'start';
  const currentFiqhNode = getFiqhNode(currentFiqhKey);
  const canGoBack = fiqhHistory.length > 1;

  const handleSelect = (nextKey: string) => {
    setDirection('forward');
    onSelectOption(nextKey);
  };

  const handleBack = () => {
    setDirection('backward');
    onStepBack();
  };

  const handleRestart = () => {
    setDirection('backward');
    onReset();
  };

  const animClass =
    direction === 'forward' ? 'step-enter-forward' : 'step-enter-backward';

  return (
    <div className="surface-panel rounded-[16px] p-5 sm:p-7 space-y-6 panel-enter">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[rgba(94,33,43,0.12)]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle text-ink-secondary text-xs font-bold">
              Jalur Opsional · Perspektif Spiritual
            </span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary">
            Simulasi Pemetaan Darah Wanita (Fikih Haid &amp; Istihadhah)
          </h3>
          <p className="text-xs sm:text-sm text-ink-secondary prose-measure leading-relaxed">
            Menjawab kebutuhan sensitivitas keagamaan di komunitas (Bagian 24.1) secara berdampingan dengan batas keselamatan klinis FIGO.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="pressable min-h-[42px] px-4 py-2 rounded-[10px] bg-surface-subtle hover:bg-accent-blush text-ink-primary border border-[rgba(94,33,43,0.16)] text-xs font-semibold shrink-0 self-start inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Mulai Ulang</span>
        </button>
      </div>

      <div aria-live="polite" className="overflow-x-clip">
        {currentFiqhNode.isResult ? (
          <div
            key={currentFiqhKey}
            className={`${animClass} editorial-wash rounded-[14px] p-5 sm:p-6 space-y-4`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                  currentFiqhNode.statusTone === 'burgundy'
                    ? 'bg-accent-primary text-[#FFFDFC]'
                    : 'bg-accent-sage text-accent-sageText border border-[rgba(61,85,56,0.28)]'
                }`}
              >
                {currentFiqhNode.statusBadge}
              </span>

              <button
                type="button"
                onClick={handleBack}
                className="pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-surface-elevated hover:bg-surface-subtle text-ink-primary border border-[rgba(94,33,43,0.16)] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Langkah Sebelumnya</span>
              </button>
            </div>

            <h4 className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary">
              {currentFiqhNode.headline}
            </h4>

            <div className="bg-surface-elevated rounded-[12px] p-4 sm:p-5 border border-[rgba(94,33,43,0.12)] space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-primary">
                Panduan Praktis Ibadah &amp; Bersuci:
              </p>
              <ul className="space-y-2 prose-measure">
                {currentFiqhNode.guidance.map((line, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent-primary mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {currentFiqhNode.clinicalNote && (
              <div className="alert-enter rounded-[12px] p-4 bg-status-alertBg border border-[rgba(140,29,46,0.26)] space-y-2.5">
                <p className="text-xs sm:text-sm text-status-alertText font-medium flex items-start gap-2 leading-relaxed">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{currentFiqhNode.clinicalNote}</span>
                </p>
                <button
                  type="button"
                  onClick={onOpenCareTab}
                  className="pressable min-h-[38px] px-3.5 py-1.5 rounded-[10px] bg-status-alertText text-[#FFFDFC] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Siapkan Kartu Konsultasi Medis</span>
                </button>
              </div>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={handleRestart}
                className="pressable min-h-[42px] px-5 py-2 rounded-[10px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs sm:text-sm font-semibold whitespace-nowrap"
              >
                Mulai Simulasi Baru
              </button>
            </div>
          </div>
        ) : (
          <div key={currentFiqhKey} className={`${animClass} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-accent-sage text-accent-sageText text-xs font-bold tabular-nums">
                {currentFiqhNode.stepLabel}
              </span>
              {canGoBack && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="pressable min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-surface-subtle hover:bg-accent-blush text-ink-primary text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kembali</span>
                </button>
              )}
            </div>

            <h4 className="font-serif text-2xl sm:text-[26px] font-bold text-ink-primary leading-snug prose-measure">
              {currentFiqhNode.question}
            </h4>

            <div className="space-y-3 pt-1">
              {currentFiqhNode.options.map((opt) => (
                <button
                  key={opt.next}
                  type="button"
                  onClick={() => handleSelect(opt.next)}
                  className="pressable hover-lift-child w-full min-h-[64px] p-4 sm:p-5 rounded-[14px] border border-[rgba(94,33,43,0.16)] bg-surface-elevated hover:bg-accent-blush/55 hover:border-accent-primary text-left flex items-center justify-between gap-4 group"
                >
                  <div className="lift-target space-y-1">
                    <span className="block text-sm sm:text-base font-bold text-ink-primary group-hover:text-accent-primary">
                      {opt.title}
                    </span>
                    <span className="block text-xs text-ink-secondary leading-relaxed">
                      {opt.desc}
                    </span>
                  </div>
                  <span
                    className="w-9 h-9 rounded-[10px] bg-surface-subtle group-hover:bg-accent-primary group-hover:text-[#FFFDFC] text-accent-primary flex items-center justify-center shrink-0 ui-transition"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="surface-tinted rounded-[12px] p-4 text-xs text-ink-secondary leading-relaxed prose-measure">
        <strong className="text-ink-primary">Catatan Keseimbangan Fikih &amp; Medis:</strong>{' '}
        Simulasi ini merujuk kaidah umum fikih darah wanita (minimal 24 jam akumulatif, maksimal 15 hari 15 malam) sebagai panduan belajar opsional. Untuk kasus hukum fikih khusus silakan berkonsultasi dengan ustadzah/pembimbing agama yang berkompeten, dan untuk perdarahan &gt; 8 hari tetap lakukan evaluasi ke tenaga medis.
      </div>
    </div>
  );
}
