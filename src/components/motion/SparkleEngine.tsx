import React, { useEffect, useState } from 'react';

export type SparkleKind = 'tap' | 'celebrate';

interface BurstPayload {
  id: number;
  x: number;
  y: number;
  kind: SparkleKind;
}

type Listener = (burst: BurstPayload) => void;
const listeners = new Set<Listener>();

/**
 * Emits a lightweight tap-bloom or milestone celebration sparkle burst.
 * Automatically skipped when prefers-reduced-motion is enabled.
 */
export function emitSparkle(
  kind: SparkleKind,
  coords?: { x: number; y: number }
) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const x = coords?.x ?? Math.round(window.innerWidth / 2);
  const y = coords?.y ?? Math.round(Math.min(window.innerHeight * 0.28, 220));

  const payload: BurstPayload = {
    id: Date.now() + Math.floor(Math.random() * 10000),
    x,
    y,
    kind,
  };
  listeners.forEach((fn) => fn(payload));
}

export function emitSparkleFromEvent(
  e: React.MouseEvent | React.PointerEvent,
  kind: SparkleKind = 'tap'
) {
  if (e.clientX > 0 || e.clientY > 0) {
    emitSparkle(kind, { x: e.clientX, y: e.clientY });
  }
}

const TAP_VECTORS = [
  { tx: '-24px', ty: '-22px', size: 11, color: '#6E2B36', delay: '0ms' },
  { tx: '26px', ty: '-18px', size: 9, color: '#D98A8A', delay: '40ms' },
  { tx: '6px', ty: '-30px', size: 8, color: '#5D7057', delay: '70ms' },
];

const CELEBRATE_VECTORS = [
  { tx: '-58px', ty: '-34px', size: 15, color: '#6E2B36', delay: '0ms' },
  { tx: '58px', ty: '-38px', size: 14, color: '#D98A8A', delay: '35ms' },
  { tx: '-34px', ty: '-62px', size: 11, color: '#5D7057', delay: '65ms' },
  { tx: '34px', ty: '-60px', size: 12, color: '#6E2B36', delay: '85ms' },
  { tx: '0px', ty: '-72px', size: 14, color: '#D98A8A', delay: '50ms' },
  { tx: '-64px', ty: '10px', size: 10, color: '#5D7057', delay: '100ms' },
  { tx: '66px', ty: '12px', size: 10, color: '#D98A8A', delay: '110ms' },
  { tx: '12px', ty: '34px', size: 9, color: '#6E2B36', delay: '125ms' },
];

export function SparkleOverlay() {
  const [bursts, setBursts] = useState<BurstPayload[]>([]);

  useEffect(() => {
    const handler: Listener = (burst) => {
      setBursts((prev) => [...prev.slice(-3), burst]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== burst.id));
      }, 820);
    };
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 pointer-events-none z-50 overflow-hidden"
    >
      {bursts.map((burst) => {
        const vectors =
          burst.kind === 'celebrate' ? CELEBRATE_VECTORS : TAP_VECTORS;
        return (
          <div key={burst.id}>
            <span
              className="tap-bloom-ring"
              style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
            />
            {vectors.map((v, idx) => (
              <svg
                key={idx}
                width={v.size}
                height={v.size}
                viewBox="0 0 16 16"
                fill="none"
                className="sparkle-particle"
                style={
                  {
                    left: `${burst.x}px`,
                    top: `${burst.y}px`,
                    animationDelay: v.delay,
                    '--tx': v.tx,
                    '--ty': v.ty,
                  } as React.CSSProperties
                }
              >
                <path
                  d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z"
                  fill={v.color}
                />
              </svg>
            ))}
          </div>
        );
      })}
    </div>
  );
}
