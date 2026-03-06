"use client";

import { useEffect, useRef, useCallback } from "react";

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos     = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });
  const rafRef  = useRef<number>(0);

  /* ── Track mouse ── */
  const onMouseMove = useCallback((e: MouseEvent) => {
    pos.current.mx = e.clientX;
    pos.current.my = e.clientY;
    if (dotRef.current) {
      dotRef.current.style.left = e.clientX + "px";
      dotRef.current.style.top  = e.clientY + "px";
    }
  }, []);

  /* ── Lerp ring ── */
  const animateRing = useCallback(() => {
    const { mx, my, rx, ry } = pos.current;
    pos.current.rx = rx + (mx - rx) * 0.1;
    pos.current.ry = ry + (my - ry) * 0.1;
    if (ringRef.current) {
      ringRef.current.style.left = pos.current.rx + "px";
      ringRef.current.style.top  = pos.current.ry + "px";
    }
    rafRef.current = requestAnimationFrame(animateRing);
  }, []);

  /* ── Hover state ── */
  const setHover = useCallback((on: boolean) => {
    const d = dotRef.current;
    const r = ringRef.current;
    if (!d || !r) return;
    if (on) {
      d.style.width  = "14px";
      d.style.height = "14px";
      d.style.background = "var(--accent)";
      r.style.width  = "60px";
      r.style.height = "60px";
      r.style.opacity = "0.5";
      r.style.borderColor = "var(--accent)";
    } else {
      d.style.width  = "8px";
      d.style.height = "8px";
      d.style.background = "var(--cream)";
      r.style.width  = "40px";
      r.style.height = "40px";
      r.style.opacity = "1";
      r.style.borderColor = "rgba(240,236,224,0.4)";
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    rafRef.current = requestAnimationFrame(animateRing);

    const hoverEls = document.querySelectorAll<HTMLElement>(
      "a, button, [data-cursor-hover]"
    );
    hoverEls.forEach((el) => {
      el.addEventListener("mouseenter", () => setHover(true));
      el.addEventListener("mouseleave", () => setHover(false));
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [onMouseMove, animateRing, setHover]);

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position:       "fixed",
          width:          "8px",
          height:         "8px",
          background:     "var(--cream)",
          borderRadius:   "50%",
          pointerEvents:  "none",
          zIndex:         9999,
          transform:      "translate(-50%, -50%)",
          mixBlendMode:   "difference",
          transition:     "width .2s, height .2s, background .2s",
        }}
      />
      <div
        ref={ringRef}
        style={{
          position:      "fixed",
          width:         "40px",
          height:        "40px",
          border:        "1px solid rgba(240,236,224,0.4)",
          borderRadius:  "50%",
          pointerEvents: "none",
          zIndex:        9998,
          transform:     "translate(-50%, -50%)",
          transition:    "width .4s cubic-bezier(.23,1,.32,1), height .4s cubic-bezier(.23,1,.32,1), opacity .3s, border-color .3s",
        }}
      />
    </>
  );
}
