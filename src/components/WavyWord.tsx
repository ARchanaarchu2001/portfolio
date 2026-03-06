"use client";

import React, { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";

type Props = {
  text: string;
  className?: string;
  amp?: number;
  rot?: number;
  speed?: number;
  delay?: number;
  wave?: boolean;
  // 3D hover options
  depth?: number;       // z-depth intensity for 3D pop
  glowColor?: string;   // glow color on hover
  perspective?: number; // CSS perspective value
};

export default function WavyWord({
  text,
  className = "",
  amp = 12,
  rot = 10,
  speed = 1,
  delay = 0.04,
  wave = true,
  depth = 40,
  glowColor = "#a78bfa",
  perspective = 600,
}: Props) {
  const chars = Array.from(text);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const containerRef = useRef<HTMLSpanElement>(null);
  const hoverTweens = useRef<gsap.core.Tween[]>([]);
  const isHovered = useRef(false);

  // ── ambient wave ──────────────────────────────────────────────
  useEffect(() => {
    if (!wave) return;

    const validLetters = lettersRef.current.filter(
      (ref, index) => ref !== null && chars[index] !== " "
    );
    if (validLetters.length === 0) return;

    gsap.killTweensOf(validLetters);

    validLetters.forEach((letter, i) => {
      const originalIndex = lettersRef.current.findIndex(
        (ref, idx) => ref === letter && chars[idx] !== " "
      );
      const rotOffset = Math.sin(originalIndex * 0.6) * rot;

      gsap.to(letter, {
        y: `+=${amp * 0.8}`,
        rotation: rotOffset * 0.5,
        duration: 1.5 / speed,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * delay,
      });

      gsap.to(letter, {
        rotation: rotOffset * 0.3,
        scale: 1.02,
        duration: 2 / speed,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * delay * 0.5,
      });
    });

    return () => {
      gsap.killTweensOf(validLetters);
    };
  }, [amp, rot, speed, delay, wave, chars, text]);

  // ── 3D hover helpers ──────────────────────────────────────────
  const killHoverTweens = useCallback(() => {
    hoverTweens.current.forEach((t) => t.kill());
    hoverTweens.current = [];
  }, []);

  const onMouseEnter = useCallback(() => {
    if (isHovered.current) return;
    isHovered.current = true;
    killHoverTweens();

    lettersRef.current.forEach((el, i) => {
      if (!el || chars[i] === " ") return;

      // Stagger-in: each letter pops out in 3D
      const t = gsap.to(el, {
        z: depth,
        rotateX: gsap.utils.random(-18, 18),
        rotateY: gsap.utils.random(-22, 22),
        scale: 1.25,
        color: glowColor,
        textShadow: `
          0 0 8px ${glowColor}99,
          0 0 20px ${glowColor}66,
          2px 4px 0px rgba(0,0,0,0.45),
          4px 8px 0px rgba(0,0,0,0.25)
        `,
        duration: 0.45,
        delay: i * 0.035,
        ease: "back.out(1.7)",
        overwrite: "auto",
      });

      hoverTweens.current.push(t);

      // Subtle continuous 3D wobble while hovered
      const wobble = gsap.to(el, {
        rotateX: `+=${gsap.utils.random(8, 14)}`,
        rotateY: `+=${gsap.utils.random(8, 14)}`,
        duration: gsap.utils.random(1.2, 2),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.035 + 0.45,
        overwrite: false,
      });

      hoverTweens.current.push(wobble);
    });
  }, [chars, depth, glowColor, killHoverTweens]);

  const onMouseLeave = useCallback(() => {
    if (!isHovered.current) return;
    isHovered.current = false;
    killHoverTweens();

    lettersRef.current.forEach((el, i) => {
      if (!el || chars[i] === " ") return;

      const t = gsap.to(el, {
        z: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        color: "inherit",
        textShadow: "none",
        duration: 0.55,
        delay: i * 0.025,
        ease: "elastic.out(1, 0.6)",
        overwrite: "auto",
      });

      hoverTweens.current.push(t);
    });
  }, [chars, killHoverTweens]);

  // ── per-letter mouse proximity tilt ──────────────────────────
  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLSpanElement>) => {
      if (!isHovered.current) return;

      lettersRef.current.forEach((el, i) => {
        if (!el || chars[i] === " ") return;

        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / rect.width;   // -1 … 1
        const dy = (e.clientY - cy) / rect.height;

        gsap.to(el, {
          rotateY: dx * 30,
          rotateX: -dy * 20,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    },
    [chars]
  );

  return (
    <span
      ref={containerRef}
      className={`inline-flex items-end leading-none ${className}`}
      style={{
        display: "inline-flex",
        flexWrap: "nowrap",
        whiteSpace: "nowrap",
        perspective: `${perspective}px`,
        perspectiveOrigin: "50% 50%",
        cursor: "default",
        userSelect: "none",
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseMove={onMouseMove}
    >
      {chars.map((ch, i) => {
        if (ch === " ") {
          return <span key={i} style={{ width: "0.3em" }} />;
        }

        if (ch === "-") {
          return (
            <span
              key={i}
              className="inline-block"
              style={{ transform: "translateY(-0.1em)" }}
            >
              {ch}
            </span>
          );
        }

        return (
          <span
            key={i}
            ref={(el) => {
              lettersRef.current[i] = el;
            }}
            className="inline-block will-change-transform"
            style={{
              transformOrigin: "50% 80%",
              display: "inline-block",
              transformStyle: "preserve-3d",
              transition: "color 0.3s ease",
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}