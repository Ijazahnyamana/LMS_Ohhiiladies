interface RangeGaugeProps {
  value: number;
  min: number;
  max: number;
  normalStart: number;
  normalEnd: number;
  secondaryStart?: number;
  secondaryEnd?: number;
  leftLabel: string;
  normalLabel: string;
  rightLabel: string;
  isAlert?: boolean;
}

export function RangeGauge({
  value,
  min,
  max,
  normalStart,
  normalEnd,
  secondaryStart,
  secondaryEnd,
  leftLabel,
  normalLabel,
  rightLabel,
  isAlert = false,
}: RangeGaugeProps) {
  const clampPct = (v: number) =>
    Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100));

  const normalLeft = clampPct(normalStart);
  const normalWidth = Math.max(4, clampPct(normalEnd) - normalLeft);
  const markerPos = clampPct(value);

  const hasSecondary =
    typeof secondaryStart === 'number' && typeof secondaryEnd === 'number';
  const secLeft = hasSecondary ? clampPct(secondaryStart) : 0;
  const secWidth = hasSecondary
    ? Math.max(2, clampPct(secondaryEnd) - secLeft)
    : 0;

  return (
    <div className="pt-2 space-y-1.5" aria-hidden="true">
      <div className="relative h-2.5 rounded-full bg-surface-subtle overflow-visible">
        {/* FIGO Normal Shaded Zone */}
        <div
          className="absolute top-0 bottom-0 rounded-full bg-accent-sage border border-[rgba(61,85,56,0.3)]"
          style={{ left: `${normalLeft}%`, width: `${normalWidth}%` }}
        />

        {/* Optional ACOG inner reference line */}
        {hasSecondary && (
          <div
            className="absolute top-[3px] bottom-[3px] rounded-full bg-accent-sageText/35"
            style={{ left: `${secLeft}%`, width: `${secWidth}%` }}
          />
        )}

        {/* User Current Value Marker */}
        <span
          className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#FFFDFC] transition-transform duration-300 ${
            isAlert ? 'bg-status-alertText' : 'bg-accent-primary'
          }`}
          style={{ left: `${markerPos}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[10px] text-ink-muted tabular-nums leading-none">
        <span>{leftLabel}</span>
        <span className="font-semibold text-accent-sageText">{normalLabel}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
}
