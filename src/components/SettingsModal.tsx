import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Shield, X } from 'lucide-react';
import { AgeGroup, CycleSettings } from '../types/lms';
import { validateCycleSettings } from '../utils/cycleLogic';

interface SettingsModalProps {
  isOpen: boolean;
  initialSettings: CycleSettings;
  onClose: () => void;
  onSave: (settings: CycleSettings) => void;
  onResetAllData: () => void;
}

const AGE_GROUPS: Array<{ value: AgeGroup; label: string; hint: string }> = [
  { value: '18-25', label: '18–25 tahun', hint: 'Batas keteraturan FIGO ≤ 9 hari' },
  { value: '26-41', label: '26–41 tahun', hint: 'Batas keteraturan FIGO ≤ 7 hari' },
  { value: '42-45', label: '42–45 tahun', hint: 'Batas keteraturan FIGO ≤ 9 hari' },
];

export function SettingsModal({
  isOpen,
  initialSettings,
  onClose,
  onSave,
  onResetAllData,
}: SettingsModalProps) {
  const [rendered, setRendered] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  const [userName, setUserName] = useState(initialSettings.userName);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(initialSettings.ageGroup);
  const [lastPeriodStart, setLastPeriodStart] = useState(
    initialSettings.lastPeriodStart
  );
  const [periodDuration, setPeriodDuration] = useState(
    String(initialSettings.periodDuration)
  );
  const [cycleLength, setCycleLength] = useState(
    String(initialSettings.cycleLength)
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const initialRef = useRef(initialSettings);
  initialRef.current = initialSettings;

  const requestClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (isOpen) {
      const init = initialRef.current;
      setRendered(true);
      setClosing(false);
      setUserName(init.userName);
      setAgeGroup(init.ageGroup);
      setLastPeriodStart(init.lastPeriodStart);
      setPeriodDuration(String(init.periodDuration));
      setCycleLength(String(init.cycleLength));
      setErrorMsg(null);
      setConfirmReset(false);
      window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 40);
    } else {
      setRendered((currentlyRendered) => {
        if (!currentlyRendered) return false;
        setClosing(true);
        closeTimerRef.current = window.setTimeout(() => {
          setClosing(false);
          setRendered(false);
          closeTimerRef.current = null;
        }, 170);
        return true;
      });
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!rendered) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [rendered, requestClose]);

  if (!rendered) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCycleSettings({
      userName,
      ageGroup,
      lastPeriodStart,
      periodDuration: parseInt(periodDuration, 10),
      cycleLength: parseInt(cycleLength, 10),
    });

    if (!validation.valid || !validation.sanitized) {
      setErrorMsg(validation.error || 'Periksa kembali data siklusmu.');
      return;
    }

    onSave(validation.sanitized);
  };

  return (
    <div
      data-closing={closing}
      className="modal-backdrop fixed inset-0 z-50 bg-[rgba(58,20,27,0.48)] backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto scroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="setup-modal-title"
        data-closing={closing}
        className="modal-surface bg-canvas rounded-[18px] max-w-lg w-full p-6 border border-[rgba(94,33,43,0.18)] my-auto"
      >
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h2
              id="setup-modal-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary"
            >
              Atur Siklus &amp; Profil
            </h2>
            <p className="text-xs text-ink-secondary mt-1">
              Data ini dipakai buat menghitung hari siklus dan membandingkan polamu dengan rujukan FIGO 2018 &amp; ACOG 2015.
            </p>
          </div>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Tutup dialog pengaturan siklus"
            className="pressable btn-close-spin min-h-[44px] min-w-[44px] rounded-[12px] bg-surface-subtle hover:bg-accent-blush text-ink-primary flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="field-user-name"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                Nama Panggilan
              </label>
              <input
                ref={nameInputRef}
                id="field-user-name"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
                maxLength={32}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.22)] text-sm text-ink-primary"
              />
            </div>

            <div>
              <label
                htmlFor="field-age-group"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                Kelompok Usia (Rujukan FIGO)
              </label>
              <select
                id="field-age-group"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.22)] text-sm text-ink-primary"
              >
                {AGE_GROUPS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.hint.replace('Batas keteraturan FIGO ', '')})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="field-last-period"
              className="block text-xs font-bold text-ink-primary mb-1.5"
            >
              Tanggal Hari Pertama Haid Terakhir (HPHT)
            </label>
            <input
              id="field-last-period"
              type="date"
              value={lastPeriodStart}
              onChange={(e) => setLastPeriodStart(e.target.value)}
              required
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.22)] text-sm text-ink-primary tabular-nums"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="field-period-duration"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                Durasi Haid Terakhir
              </label>
              <div className="relative">
                <input
                  id="field-period-duration"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={45}
                  value={periodDuration}
                  onChange={(e) => setPeriodDuration(e.target.value)}
                  required
                  className="w-full min-h-[44px] pl-3.5 pr-12 py-2.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.22)] text-sm text-ink-primary tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-ink-muted pointer-events-none">
                  hari
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="field-cycle-length"
                className="block text-xs font-bold text-ink-primary mb-1.5"
              >
                Estimasi Panjang Siklus
              </label>
              <div className="relative">
                <input
                  id="field-cycle-length"
                  type="number"
                  inputMode="numeric"
                  min={15}
                  max={120}
                  value={cycleLength}
                  onChange={(e) => setCycleLength(e.target.value)}
                  required
                  className="w-full min-h-[44px] pl-3.5 pr-12 py-2.5 rounded-[12px] bg-surface-elevated border border-[rgba(94,33,43,0.22)] text-sm text-ink-primary tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-ink-muted pointer-events-none">
                  hari
                </span>
              </div>
            </div>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="alert-enter text-xs font-medium text-status-alertText bg-status-alertBg border border-[rgba(140,29,46,0.28)] rounded-[12px] px-3.5 py-2.5"
            >
              {errorMsg}
            </p>
          )}

          <div className="surface-tinted rounded-[12px] p-3.5 text-xs text-ink-secondary leading-relaxed space-y-1.5">
            <p>
              <strong className="text-ink-primary">Rujukan transparan:</strong>{' '}
              FIGO 2018 menetapkan panjang siklus normal{' '}
              <span className="font-semibold text-ink-primary tabular-nums">24–38 hari</span>{' '}
              &amp; durasi <span className="font-semibold text-ink-primary tabular-nums">≤ 8 hari</span>; ACOG 2015 dewasa memakai{' '}
              <span className="font-semibold text-ink-primary tabular-nums">21–35 hari</span>.
              Kamu tetap dapat mencatat durasi &gt; 8 hari atau siklus &gt; 38 hari agar deteksi tanda bahaya bekerja akurat.
            </p>
            <p className="flex items-start gap-1.5 text-[11px] text-ink-muted">
              <Shield className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent-sageText" aria-hidden="true" />
              <span>
                Privasi UU PDP No. 27/2022: Seluruh catatan kesehatanmu tersimpan lokal hanya di peramban perangkat ini.
              </span>
            </p>
          </div>

          <div className="pt-1 flex items-center gap-3">
            <button
              type="button"
              onClick={requestClose}
              className="pressable flex-1 min-h-[44px] px-4 py-2.5 rounded-[12px] bg-surface-elevated hover:bg-surface-subtle text-ink-primary border border-[rgba(94,33,43,0.22)] text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              Batal
            </button>
            <button
              type="submit"
              className="pressable btn-halo flex-1 min-h-[44px] px-4 py-2.5 rounded-[12px] bg-accent-primary hover:bg-accent-primaryHover text-[#FFFDFC] text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              Simpan Perubahan
            </button>
          </div>

          <div className="pt-3 border-t border-[rgba(94,33,43,0.12)] flex items-center justify-between gap-2">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs font-medium text-ink-muted hover:text-status-alertText inline-flex items-center gap-1.5 ui-transition"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset seluruh data lokal ke awal</span>
              </button>
            ) : (
              <div className="alert-enter w-full flex flex-wrap items-center justify-between gap-2 bg-status-alertBg border border-[rgba(140,29,46,0.24)] rounded-[12px] px-3 py-2">
                <span className="text-xs font-semibold text-status-alertText">
                  Hapus semua catatan &amp; progres lokal?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="pressable px-2.5 py-1 rounded-[8px] bg-surface-elevated text-xs font-semibold text-ink-primary border border-[rgba(94,33,43,0.18)]"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAllData();
                      requestClose();
                    }}
                    className="pressable px-2.5 py-1 rounded-[8px] bg-status-alertText text-[#FFFDFC] text-xs font-semibold"
                  >
                    Ya, Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
