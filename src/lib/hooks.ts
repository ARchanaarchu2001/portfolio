"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";

/**
 * Returns a ref that reports whether the element is in the viewport.
 * Fires `onEnter` once when it crosses the threshold.
 */
export function useInView(
  onEnter: () => void,
  options?: IntersectionObserverInit
) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onEnter();
          obs.unobserve(el);
        }
      },
      { threshold: 0.15, ...options }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [onEnter, options]);

  return ref as RefObject<HTMLElement>;
}

/**
 * Lightweight counter animation driven by requestAnimationFrame.
 * Returns a setter so the caller can trigger it lazily (on scroll enter).
 */
export function useCountUp(
  target: number,
  duration = 1800
): (el: HTMLElement) => void {
  return (el: HTMLElement) => {
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // ease-out-cubic
      const eased = 1 - Math.pow(1 - p, 3);
      el.dataset.current = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };
}
