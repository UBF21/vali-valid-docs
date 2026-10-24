import {useEffect, useRef, useState} from 'react';

const DURATION_MS = 1100;

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Counts up from 0 to `target` once `trigger` becomes true (meant to be
 * driven by the same once-only IntersectionObserver pattern used elsewhere
 * on this page). Respects `prefers-reduced-motion`: renders the final value
 * immediately, no animation.
 */
export default function useCountUp(target: number, trigger: boolean): number {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!trigger || startedRef.current) return;
    startedRef.current = true;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(target);
      return;
    }

    const start = performance.now();
    let rafId: number;
    const tick = (now: number): void => {
      const progress = Math.min((now - start) / DURATION_MS, 1);
      setValue(Math.round(target * easeOutCubic(progress)));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [trigger, target]);

  return value;
}
