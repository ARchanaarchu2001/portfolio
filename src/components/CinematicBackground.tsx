"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CinematicBackgroundProps {
  images?: string[];
  overlayOpacity?: number;
  fadeDuration?: number;
}

/* ── Fallback images — developer portfolio themed ── */
const FALLBACK_IMAGES = [
  // Hero — dark moody coding setup, single monitor glow in the dark
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&q=85&auto=format&fit=crop",
  // About — close-up keyboard with bokeh, warm amber desk light
  "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=1920&q=85&auto=format&fit=crop",
  // Work — dual monitors showing code, dark room blue/amber glow
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=85&auto=format&fit=crop",
  // Contact — minimal dark desk, notebook + laptop, moody side light
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&q=85&auto=format&fit=crop",
];

export default function CinematicBackground({
  images,
  overlayOpacity = 0.62,
  fadeDuration   = 1.8,
}: CinematicBackgroundProps) {
  const layerRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const resolvedImages = images?.length ? images : FALLBACK_IMAGES;

  useEffect(() => {
    /* Scene 0 starts visible, all others hidden */
    layerRefs.current.forEach((el, i) => {
      if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0 });
    });

    const triggers: ScrollTrigger[] = [];
    const scenes = document.querySelectorAll<HTMLElement>("[data-bg-scene]");

    scenes.forEach((el) => {
      const sceneIdx = parseInt(el.getAttribute("data-bg-scene") ?? "0", 10);
      const st = ScrollTrigger.create({
        trigger:     el,
        start:       "top 60%",
        onEnter:     () => crossFadeTo(sceneIdx),
        onEnterBack: () => crossFadeTo(sceneIdx),
      });
      triggers.push(st);
    });

    function crossFadeTo(targetIdx: number) {
      layerRefs.current.forEach((layer, j) => {
        if (!layer) return;
        gsap.to(layer, {
          opacity:   j === targetIdx ? 1 : 0,
          duration:  fadeDuration,
          ease:      "power2.inOut",
          overwrite: "auto",
        });
      });
    }

    return () => triggers.forEach((t) => t.kill());
  }, [resolvedImages.length, fadeDuration]);

  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    >
      {resolvedImages.map((src, i) => (
        <div
          key={i}
          ref={(el) => { layerRefs.current[i] = el; }}
          style={{
            position:             "absolute",
            inset:                0,
            backgroundImage:      `url("${src}")`,
            backgroundSize:       "cover",
            backgroundPosition:   "center",
            backgroundAttachment: "fixed",
            willChange:           "opacity",
          }}
        >
          {/* Dark overlay */}
          <div style={{
            position:   "absolute",
            inset:      0,
            background: `rgba(6,5,4,${overlayOpacity})`,
          }} />
          {/* Amber warmth */}
          <div style={{
            position:   "absolute",
            inset:      0,
            background: "radial-gradient(ellipse at 30% 45%, rgba(212,168,83,0.07) 0%, transparent 60%)",
          }} />
          {/* Edge vignette */}
          <div style={{
            position:   "absolute",
            inset:      0,
            background: "radial-gradient(ellipse at 50% 50%, transparent 28%, rgba(0,0,0,0.5) 100%)",
          }} />
        </div>
      ))}

      {/* Film grain — always on top */}
      <div style={{
        position:        "absolute",
        inset:           0,
        zIndex:          10,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize:  "160px",
        opacity:         0.022,
        animation:       "cbg-grain 0.12s steps(1) infinite",
      }} />

      <style>{`
        @keyframes cbg-grain {
          0%,100% { opacity: .018; }
          50%      { opacity: .030; }
        }
      `}</style>
    </div>
  );
}

/**
 * useBgScene — call inside any section component to set data-bg-scene
 * on its root element without adding it manually to JSX.
 *
 * Usage:
 *   const sectionRef = useRef<HTMLElement>(null);
 *   useBgScene(1, sectionRef);
 *   return <section ref={sectionRef}>...</section>
 */
export function useBgScene(
  sceneIndex: number,
  ref: React.RefObject<HTMLElement>
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.setAttribute("data-bg-scene", String(sceneIndex));
    return () => el.removeAttribute("data-bg-scene");
  }, [sceneIndex, ref]);
}