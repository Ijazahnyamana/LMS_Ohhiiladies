import { useState } from 'react';
import { Building2, Calendar, ClipboardList } from 'lucide-react';

interface FannedCardStackProps {
  averageCycleLength: number;
  latestDuration: number;
  facilityShortName: string;
  questionCount: number;
}

export function FannedCardStack({
  averageCycleLength,
  latestDuration,
  facilityShortName,
  questionCount,
}: FannedCardStackProps) {
  const [opened, setOpened] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpened((v) => !v)}
      aria-label="Pratinjau tumpukan 3 lembar Kartu Konsultasi"
      aria-pressed={opened}
      className="fanned-stack group relative w-60 h-36 mx-auto flex items-center justify-center focus-visible:outline-none cursor-pointer"
      data-open={opened}
    >
      {/* Left sheet: Riwayat Siklus */}
      <div className="fanned-sheet fanned-sheet-left absolute w-36 h-28 rounded-[12px] bg-accent-sage border border-[rgba(61,85,56,0.24)] p-3 text-left flex flex-col justify-between shadow-[0_6px_16px_-8px_rgba(58,20,27,0.18)]">
        <div className="flex items-center gap-1.5 text-accent-sageText">
          <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="text-[10px] font-bold uppercase tracking-wider">
            Riwayat
          </span>
        </div>
        <div>
          <p className="font-serif text-lg font-bold text-ink-primary leading-none tabular-nums">
            {averageCycleLength} hr
          </p>
          <p className="text-[10px] text-ink-secondary mt-1 tabular-nums">
            Haid {latestDuration} hari
          </p>
        </div>
      </div>

      {/* Right sheet: Peta Layanan */}
      <div className="fanned-sheet fanned-sheet-right absolute w-36 h-28 rounded-[12px] bg-accent-blush border border-[rgba(110,43,54,0.22)] p-3 text-left flex flex-col justify-between shadow-[0_6px_16px_-8px_rgba(58,20,27,0.18)]">
        <div className="flex items-center gap-1.5 text-accent-primary">
          <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="text-[10px] font-bold uppercase tracking-wider">
            Layanan
          </span>
        </div>
        <div>
          <p className="text-xs font-bold text-ink-primary leading-snug line-clamp-2">
            {facilityShortName}
          </p>
          <p className="text-[10px] text-ink-secondary mt-0.5">
            Siap dibawa periksa
          </p>
        </div>
      </div>

      {/* Center hero sheet: Kartu Konsultasi */}
      <div className="fanned-sheet fanned-sheet-center relative z-10 w-40 h-32 rounded-[14px] bg-surface-elevated border border-[rgba(94,33,43,0.2)] p-3.5 text-left flex flex-col justify-between shadow-[0_12px_24px_-12px_rgba(58,20,27,0.24)]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent-primary">
            <ClipboardList className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Kartu Siap</span>
          </span>
          <span className="w-2 h-2 rounded-full bg-accent-sageText" aria-hidden="true" />
        </div>
        <div>
          <p className="font-serif text-base font-bold text-ink-primary leading-tight">
            Kartu Konsultasi
          </p>
          <p className="text-[10px] text-ink-secondary mt-1 tabular-nums">
            {questionCount} pertanyaan prioritas · Cetak/Salin
          </p>
        </div>
      </div>
    </button>
  );
}
