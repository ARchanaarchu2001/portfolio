"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);
CustomEase.create("doorOpen", "0.76, 0, 0.24, 1");

interface LoaderProps {
  onComplete: () => void;
}



export default function Loader({ onComplete }: LoaderProps) {
  const wrapRef    = useRef<HTMLDivElement>(null);
  const numRef     = useRef<HTMLDivElement>(null);
  const barRef     = useRef<HTMLDivElement>(null);
  const panelLRef  = useRef<HTMLDivElement>(null);
  const panelRRef  = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const glitchRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const prog = { v: 0 };

    const tl = gsap.timeline({ onComplete: revealSite });

    tl.to(prog, {
      v: 100,
      duration: 2.6,
      ease: "power2.inOut",
      onUpdate() {
        const n = Math.round(prog.v);
        if (numRef.current) numRef.current.textContent = String(n).padStart(2, "0");
        if (barRef.current) barRef.current.style.width = n + "%";
      },
    })
    // Glitch flash at 100
    .to(glitchRef.current, { opacity: 1, duration: 0.06 }, "-=0.12")
    .to(glitchRef.current, { opacity: 0, duration: 0.06 })
    .to(glitchRef.current, { opacity: 1, duration: 0.04 })
    .to(glitchRef.current, { opacity: 0, duration: 0.04 })
    // Fade content out
    .to(contentRef.current, {
      opacity: 0, y: -24, duration: 0.5, ease: "power3.in",
    }, "-=0.05");

    function revealSite() {

      gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          if (wrapRef.current) wrapRef.current.style.display = "none";
          onComplete();
        },
      })
      // ── LEFT door slides slowly to the left ──
      .to(panelLRef.current, {
        x:        "-100%",
        duration: 1.9,
        ease:     "doorOpen",
      }, 0)
      // ── RIGHT door slides slowly to the right ──
      .to(panelRRef.current, {
        x:        "100%",
        duration: 1.9,
        ease:     "doorOpen",
        delay:    0.1,
      }, 0)
      .to(wrapRef.current, {
        opacity: 0, duration: 0.3, pointerEvents: "none",
      }, "-=0.4");
    }

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <>
      <style>{`
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
      `}</style>

      <div
        ref={wrapRef}
        style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "transparent",
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden", pointerEvents: "all",
        }}
      >
        {/* ══════════════════════════════
            DOOR PANELS
        ══════════════════════════════ */}
        <div style={{
          position: "absolute", inset: 0,
          display: "grid", gridTemplateColumns: "1fr 1fr",
          zIndex: 0, pointerEvents: "none",
        }}>
          {/* LEFT door */}
          <div ref={panelLRef} style={{
            background: "var(--bg, #0a0a09)",
            willChange: "transform", position: "relative", overflow: "hidden",
          }}>
            <CodeRain />
            {/* Seam glow */}
            <div style={{
              position: "absolute", top: 0, right: 0, bottom: 0, width: "1px",
              background: "linear-gradient(to bottom, transparent 0%, rgba(200,169,126,0.35) 35%, rgba(200,169,126,0.35) 65%, transparent 100%)",
            }} />
          </div>

          {/* RIGHT door */}
          <div ref={panelRRef} style={{
            background: "var(--bg, #0a0a09)",
            willChange: "transform", position: "relative", overflow: "hidden",
          }}>
            <CodeRain />
            {/* Seam glow */}
            <div style={{
              position: "absolute", top: 0, left: 0, bottom: 0, width: "1px",
              background: "linear-gradient(to bottom, transparent 0%, rgba(200,169,126,0.35) 35%, rgba(200,169,126,0.35) 65%, transparent 100%)",
            }} />
          </div>
        </div>

        {/* Scanline sweep */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", left: 0, right: 0, height: "2px",
            background: "linear-gradient(to right, transparent, rgba(200,169,126,0.12), transparent)",
            animation: "scanline 3s linear infinite",
          }} />
        </div>

        {/* Glitch flash */}
        <div ref={glitchRef} style={{
          position: "absolute", inset: 0, zIndex: 2,
          opacity: 0, background: "rgba(200,169,126,0.07)",
          pointerEvents: "none", mixBlendMode: "screen",
        }} />

        {/* ══════════════════════════════
            CONTENT
        ══════════════════════════════ */}
        <div
          ref={contentRef}
          style={{
            position: "relative", zIndex: 3,
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: "36px", pointerEvents: "none",
            width: "clamp(280px, 48vw, 560px)",
          }}
        >
          {/* ── Big counter ── */}
          <div
            ref={numRef}
            style={{
              fontFamily: "var(--font-display, 'Cormorant Garamond', Georgia, serif)",
              fontSize: "clamp(80px, 16vw, 200px)",
              lineHeight: 1, fontWeight: "300",
              color: "var(--cream, #f0ece0)",
              letterSpacing: "-0.03em",
              userSelect: "none",
            }}
          >
            00
          </div>

          {/* ── Progress bar ── */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{
              width: "100%", height: "1px",
              background: "rgba(240,236,224,0.08)",
              position: "relative", overflow: "visible",
            }}>
              <div ref={barRef} style={{
                height: "100%", width: "0%",
                background: "linear-gradient(to right, transparent, var(--accent, #c8a97e))",
                position: "relative",
              }}>
                {/* Glowing tip */}
                <div style={{
                  position: "absolute", right: 0, top: "50%",
                  transform: "translate(50%,-50%)",
                  width: "5px", height: "5px", borderRadius: "50%",
                  background: "var(--accent, #c8a97e)",
                  boxShadow: "0 0 12px 4px rgba(200,169,126,0.7)",
                }} />
              </div>
            </div>

            <div style={{
              display: "flex", justifyContent: "space-between",
              fontFamily: "var(--font-sans, monospace)",
              fontSize: "9px", letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--muted, rgba(240,236,224,0.3))",
            }}>
              <span>Loading</span>
              <span>Portfolio v1.0</span>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: "1px", background: "var(--border, rgba(240,236,224,0.08))",
          zIndex: 1, pointerEvents: "none",
        }} />
      </div>
    </>
  );
}

/* ══════════════════════════════
   CODE RAIN — canvas falling chars
══════════════════════════════ */
function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const CHARS = "01{}[]()<>/=+;:,.ReactNextNodeAPI".split("");
    const COL_W = 20;
    const cols  = Math.ceil(canvas.width / COL_W);
    const drops = Array.from({ length: cols }, () => Math.random() * -80);

    let frame = 0;
    let raf: number;

    const draw = () => {
      frame++;
      // Draw every 4th frame — slow, ghostly feel
      if (frame % 4 !== 0) { raf = requestAnimationFrame(draw); return; }

      ctx.fillStyle = "rgba(10,10,9,0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = "11px 'DM Mono', monospace";

      drops.forEach((y, i) => {
        const char  = CHARS[Math.floor(Math.random() * CHARS.length)];
        const alpha = Math.random() * 0.09 + 0.02;
        ctx.fillStyle = `rgba(200,169,126,${alpha})`;
        ctx.fillText(char, i * COL_W + 4, y * 16);
        if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        else drops[i] += 0.35;
      });

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{
      position: "absolute", inset: 0,
      width: "100%", height: "100%", opacity: 0.55,
    }} />
  );
}