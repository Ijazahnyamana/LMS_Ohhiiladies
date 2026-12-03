import { useEffect, useRef } from 'react';

export function AmbientBackdrop() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    let rafId: number | null = null;
    let fadeTimerId: number | null = null;
    let currentX = -999;
    let currentY = -999;
    let targetX = -999;
    let targetY = -999;
    let currentScale = 1;
    let targetScale = 1;
    let ease = 0.16;
    let active = false;
    let hasPosition = false;

    const clearFadeTimer = () => {
      if (fadeTimerId !== null) {
        window.clearTimeout(fadeTimerId);
        fadeTimerId = null;
      }
    };

    const applyTransform = () => {
      const half = (el.offsetWidth || 280) / 2;
      el.style.transform = `translate3d(${(currentX - half).toFixed(1)}px, ${(
        currentY - half
      ).toFixed(1)}px, 0) scale(${currentScale.toFixed(3)})`;
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const ds = targetScale - currentScale;

      currentX += dx * ease;
      currentY += dy * ease;
      currentScale += ds * 0.2;

      applyTransform();

      if (
        Math.abs(dx) > 0.35 ||
        Math.abs(dy) > 0.35 ||
        Math.abs(ds) > 0.004
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        currentScale = targetScale;
        applyTransform();
        rafId = null;
      }
    };

    const ensureTicking = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const showGlow = (
      x: number,
      y: number,
      options: { snap?: boolean; touch?: boolean; scale?: number } = {}
    ) => {
      clearFadeTimer();
      targetX = x;
      targetY = y;
      ease = options.touch ? 0.28 : 0.16;
      targetScale = options.scale ?? 1;

      if (!hasPosition || options.snap) {
        currentX = x;
        currentY = y;
        currentScale = targetScale;
        hasPosition = true;
        applyTransform();
      }

      if (!active) {
        active = true;
        el.dataset.active = 'true';
      }
      el.dataset.mode = options.touch ? 'touch' : 'mouse';

      ensureTicking();
    };

    const hideGlow = (delayMs = 0) => {
      clearFadeTimer();
      const doHide = () => {
        active = false;
        el.dataset.active = 'false';
        targetScale = 0.88;
        ensureTicking();
      };

      if (delayMs > 0) {
        fadeTimerId = window.setTimeout(doHide, delayMs);
      } else {
        doHide();
      }
    };

    // Desktop mouse + stylus / hybrid pointer tracking
    const handlePointerMove = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch';
      showGlow(e.clientX, e.clientY, {
        snap: false,
        touch: isTouch,
        scale: 1,
      });
    };

    const handlePointerDown = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch';
      showGlow(e.clientX, e.clientY, {
        snap: isTouch,
        touch: isTouch,
        scale: isTouch ? 1.08 : 1.12,
      });
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        targetScale = 0.96;
        ensureTicking();
        hideGlow(560);
      } else {
        targetScale = 1;
        ensureTicking();
      }
    };

    const handlePointerLeave = () => {
      hideGlow(0);
    };

    // Native passive touch events so mobile scrolling tracks finger smoothly at 60fps
    const handleTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      showGlow(t.clientX, t.clientY, {
        snap: true,
        touch: true,
        scale: 1.08,
      });
    };

    const handleTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      showGlow(t.clientX, t.clientY, {
        snap: false,
        touch: true,
        scale: 1,
      });
    };

    const handleTouchEnd = () => {
      targetScale = 0.94;
      ensureTicking();
      hideGlow(580);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave, {
      passive: true,
    });
    window.addEventListener('blur', handlePointerLeave, { passive: true });

    return () => {
      clearFadeTimer();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return (
    <>
      {/* Layer 1 (z-0): Zero-WebGL CSS Aurora Mesh + Soft Paper Grain */}
      <div
        aria-hidden="true"
        className="no-print fixed inset-0 overflow-hidden pointer-events-none z-0"
      >
        <div className="ambient-mesh absolute -inset-[12%]" />

        {/* Multi-stop radial orbs (zero filter:blur pass for cool 60fps mobile scrolling) */}
        <div
          className="ambient-blob-1 absolute -top-36 -left-28 w-[520px] h-[520px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(170, 194, 162, 0.36) 0%, rgba(188, 206, 180, 0.18) 36%, rgba(188, 206, 180, 0) 70%)',
          }}
        />
        <div
          className="ambient-blob-2 absolute top-[22%] -right-32 w-[540px] h-[540px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(236, 166, 178, 0.34) 0%, rgba(244, 198, 204, 0.16) 38%, rgba(244, 198, 204, 0) 70%)',
          }}
        />
        <div
          className="ambient-blob-3 absolute -bottom-36 left-[12%] w-[500px] h-[500px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(242, 198, 182, 0.36) 0%, rgba(246, 218, 204, 0.16) 38%, rgba(246, 218, 204, 0) 70%)',
          }}
        />
        <div
          className="ambient-blob-4 absolute top-[55%] left-[42%] w-[440px] h-[440px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(214, 158, 172, 0.20) 0%, rgba(228, 192, 200, 0.08) 40%, rgba(228, 192, 200, 0) 70%)',
          }}
        />

        {/* Static tactile editorial paper grain (0 animation cost) */}
        <div className="editorial-grain absolute inset-0" />
      </div>

      {/* Layer 2 (z-20): Cross-device luminous cursor & fingertip glow over content cards */}
      <div
        aria-hidden="true"
        className="no-print fixed inset-0 overflow-hidden pointer-events-none z-20"
      >
        <div
          ref={glowRef}
          data-active="false"
          data-mode="mouse"
          className="pointer-glow"
        />
      </div>
    </>
  );
}
