import { PhaseKey } from '../types/lms';
import { CycleStatus, describeArc } from '../utils/cycleLogic';

interface CycleRingProps {
  status: CycleStatus;
  activePhaseKey: PhaseKey;
  cycleLength: number;
  previewPhaseKey: PhaseKey | null;
}

const SEGMENT_COLORS: Record<PhaseKey, string> = {
  menstrual: '#6E2B36',
  follicular: '#7F9678',
  ovulatory: '#3D5538',
  luteal: '#D48082',
};

export function CycleRing({
  status,
  activePhaseKey,
  cycleLength,
  previewPhaseKey,
}: CycleRingProps) {
  const { ranges } = status;
  const gapDeg = 3.5;

  const segments: Array<{ key: PhaseKey; start: number; end: number }> = [
    { key: 'menstrual', ...ranges.menstrual },
    { key: 'follicular', ...ranges.follicular },
    { key: 'ovulatory', ...ranges.ovulatory },
    { key: 'luteal', ...ranges.luteal },
  ];

  let markerDay = status.cycleDay || 1;
  if (previewPhaseKey) {
    const r = ranges[previewPhaseKey];
    markerDay = Math.round((r.start + r.end) / 2);
  }
  const safeTotal = Math.max(21, cycleLength);
  const clampedMarker = Math.min(safeTotal, Math.max(1, markerDay));
  const markerAngle = ((clampedMarker - 0.5) / safeTotal) * 360;

  const activeRange = ranges[activePhaseKey];
  const readoutKey = `${activePhaseKey}-${previewPhaseKey ? 'preview' : status.cycleDay}`;

  return (
    <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
      <svg
        className="w-full h-full -rotate-90 overflow-visible"
        viewBox="0 0 240 240"
        role="img"
        aria-label="Diagram lingkaran 4 fase siklus menstruasi"
      >
        <circle
          cx="120"
          cy="120"
          r="94"
          fill="none"
          stroke="rgba(94, 33, 43, 0.085)"
          strokeWidth="18"
        />

        {segments.map((seg) => {
          if (seg.end < seg.start) return null;
          const startDeg = ((seg.start - 1) / safeTotal) * 360 + gapDeg / 2;
          const endDeg = (seg.end / safeTotal) * 360 - gapDeg / 2;
          if (endDeg <= startDeg) return null;

          const isSelected = seg.key === activePhaseKey;
          const pathD = describeArc(120, 120, 94, startDeg, endDeg);

          return (
            <path
              key={seg.key}
              d={pathD}
              fill="none"
              stroke={SEGMENT_COLORS[seg.key]}
              strokeWidth={isSelected ? 21 : 14}
              strokeLinecap="round"
              opacity={isSelected ? 1 : 0.4}
              className="cycle-arc-segment"
            />
          );
        })}

        {/* Authored Focal Motion: Orbital indicator gliding smoothly along circumference via GPU rotation */}
        <g
          className="cycle-orbit-rotor"
          style={{ transform: `rotate(${markerAngle.toFixed(2)}deg)` }}
        >
          {!previewPhaseKey && (
            <circle
              cx="214"
              cy="120"
              r="14"
              fill={SEGMENT_COLORS[activePhaseKey]}
              className="orbit-halo"
            />
          )}
          <circle
            cx="214"
            cy="120"
            r="11"
            fill="#FFFDFC"
            stroke="#3A141B"
            strokeWidth="3"
          />
          <circle
            cx="214"
            cy="120"
            r="4.2"
            fill={SEGMENT_COLORS[activePhaseKey]}
          />
        </g>
      </svg>

      {/* Center Readout with soft blur-masked crossfade on phase/day swap */}
      <div
        key={readoutKey}
        className="readout-swap absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
          {previewPhaseKey ? 'Simulasi Fase' : 'Hari Siklus'}
        </span>
        <span
          data-testid="cycle-day-display"
          className="font-serif text-[30px] sm:text-[36px] font-bold text-ink-primary leading-none my-1 tabular-nums whitespace-nowrap"
        >
          {previewPhaseKey
            ? `Hari ${activeRange.start}–${activeRange.end}`
            : `Hari ke-${status.cycleDay}`}
        </span>
        <span className="text-xs font-medium text-ink-secondary tabular-nums">
          dari {cycleLength} hari
        </span>
        <span className="mt-2 px-2.5 py-0.5 rounded-full bg-surface-elevated border border-[rgba(94,33,43,0.14)] text-[11px] font-semibold text-accent-primary tabular-nums whitespace-nowrap">
          {previewPhaseKey
            ? 'Mode Pratinjau'
            : status.daysUntilNext === 0
              ? 'Estimasi haid hari ini'
              : `${status.daysUntilNext} hari menuju haid`}
        </span>
      </div>
    </div>
  );
}
