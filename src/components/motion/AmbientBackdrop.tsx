import { useEffect, useRef } from 'react';

export function AmbientBackdrop() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el || typeof window === 'undefined') return;

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      // Direct DOM transform update: zero React re-renders, zero inherited CSS vars
      el.style.transform = `translate3d(${e.clientX - 130}px, ${e.clientY - 130}px, 0)`;
      if (el.style.opacity !== '1') {
        el.style.opacity = '1';
      }
    };

    const handleLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 overflow-hidden pointer-events-none z-0"
    >
      {/* Slow-breathing Ladies & Gentlewomen signature sage-blush-rose atmosphere */}
      <div
        className="ambient-blob-1 absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(176, 194, 170, 0.52) 0%, rgba(176, 194, 170, 0) 68%)',
          filter: 'blur(36px)',
        }}
      />
      <div
        className="ambient-blob-2 absolute top-1/3 -right-28 w-[440px] h-[440px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(242, 184, 190, 0.5) 0%, rgba(242, 184, 190, 0) 68%)',
          filter: 'blur(38px)',
        }}
      />
      <div
        className="ambient-blob-3 absolute -bottom-28 left-1/4 w-[380px] h-[380px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 212, 200, 0.54) 0%, rgba(245, 212, 200, 0) 68%)',
          filter: 'blur(36px)',
        }}
      />

      {/* Desktop-only soft cursor light */}
      <div ref={glowRef} className="pointer-glow" />
    </div>
  );
}
