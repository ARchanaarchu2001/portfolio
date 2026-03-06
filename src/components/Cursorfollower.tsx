"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

// ─── Config ───────────────────────────────────────────────────────────────────
// Each "follower" is a layer that trails the cursor with increasing lag.
// The frontmost (index 0) is the sharpest image, the rest are ghost clones.
const LAYERS = [
  { size: 220, lag: 0.10, zIndex: 30, opacity: 1.0,  blur: 0,   scale: 1.00 },
  { size: 200, lag: 0.07, zIndex: 29, opacity: 0.55,  blur: 1,   scale: 0.96 },
  { size: 185, lag: 0.05, zIndex: 28, opacity: 0.28, blur: 2,   scale: 0.91 },
];

export default function CursorFollower() {
  const sectionRef  = useRef<HTMLElement>(null);
  const layerRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const posRef      = useRef<{ x: number; y: number }[]>(
    LAYERS.map(() => ({ x: -500, y: -500 }))
  );
  const mouseRef    = useRef({ x: -500, y: -500 });
  const rafRef      = useRef<number>(0);
  const [visible, setVisible] = useState(false);
  const [isHoveringText, setIsHoveringText] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // ── smooth lerp loop ──────────────────────────────────────────────────
    const tick = () => {
      LAYERS.forEach((layer, i) => {
        const prev = posRef.current[i];
        const target = i === 0 ? mouseRef.current : posRef.current[i - 1];
        prev.x += (target.x - prev.x) * layer.lag * 1.6;
        prev.y += (target.y - prev.y) * layer.lag * 1.6;

        const el = layerRefs.current[i];
        if (el) {
          el.style.transform = `translate(${prev.x - layer.size / 2}px, ${prev.y - layer.size / 2}px)`;
        }
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    // ── mouse tracking ────────────────────────────────────────────────────
    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onEnter = () => {
      setVisible(true);
      layerRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          opacity: LAYERS[i].opacity,
          scale:   LAYERS[i].scale,
          duration: 0.5,
          ease: "power3.out",
          delay: i * 0.04,
        });
      });
    };

    const onLeave = () => {
      layerRefs.current.forEach((el) => {
        if (!el) return;
        gsap.to(el, { opacity: 0, scale: 0.85, duration: 0.4, ease: "power2.in" });
      });
      setTimeout(() => setVisible(false), 420);
    };

    section.addEventListener("mousemove",  onMove);
    section.addEventListener("mouseenter", onEnter);
    section.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      section.removeEventListener("mousemove",  onMove);
      section.removeEventListener("mouseenter", onEnter);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // ── cursor scale on hover over links/headings ─────────────────────────────
  useEffect(() => {
    layerRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.to(el, {
        scale:    isHoveringText ? LAYERS[i].scale * 0.6 : LAYERS[i].scale,
        duration: 0.4,
        ease:     "power3.out",
      });
    });
  }, [isHoveringText]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0b0f14] text-white overflow-hidden"
      style={{
        minHeight:    "100svh",
        cursor:       "none",
        paddingTop:   "clamp(80px,12vh,140px)",
        paddingBottom:"clamp(80px,12vh,140px)",
        paddingLeft:  "clamp(24px,6vw,100px)",
        paddingRight: "clamp(24px,6vw,100px)",
      }}
    >
      {/* ── background glow ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(255,255,255,0.03), transparent)",
        }}
      />

      {/* ── cursor dot (custom cursor) ── */}
      <CustomCursor sectionRef={sectionRef} isHovering={isHoveringText} />

      {/* ── floating image layers ── */}
      {LAYERS.map((layer, i) => (
        <div
          key={i}
          ref={(el) => { layerRefs.current[i] = el; }}
          style={{
            position:     "absolute",
            top:          0,
            left:         0,
            width:        layer.size,
            height:       layer.size,
            borderRadius: "50%",
            overflow:     "hidden",
            opacity:      0,
            zIndex:       layer.zIndex,
            pointerEvents:"none",
            willChange:   "transform, opacity",
            filter:       layer.blur ? `blur(${layer.blur}px)` : undefined,
            boxShadow:    i === 0 ? "0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)" : undefined,
          }}
        >
          <Image
            src="/hero.jpg"
            alt=""
            fill
            priority={i === 0}
            className="object-cover"
            sizes="220px"
            style={{
              // counter-rotate slightly per layer for parallax feel
              transform: `scale(1.15)`,
            }}
          />
          {/* inner vignette */}
          <div
            style={{
              position:  "absolute",
              inset:     0,
              borderRadius: "50%",
              background: "radial-gradient(circle, transparent 55%, rgba(0,0,0,0.35) 100%)",
            }}
          />
        </div>
      ))}

      {/* ── main content ── */}
      <div className="relative z-20 max-w-[900px]">
        {/* eyebrow */}
        <p
          style={{
            fontSize:      11,
            letterSpacing: "0.32em",
            fontWeight:    600,
            textTransform: "uppercase",
            color:         "rgba(255,255,255,0.3)",
            marginBottom:  32,
          }}
        >
          About me
        </p>

        {/* Large headline — split into lines */}
        <h2
          onMouseEnter={() => setIsHoveringText(true)}
          onMouseLeave={() => setIsHoveringText(false)}
          style={{
            fontFamily:    "ui-serif, Georgia, 'Times New Roman', serif",
            fontSize:      "clamp(42px, 6.5vw, 100px)",
            fontWeight:    400,
            lineHeight:    1.0,
            letterSpacing: "-0.025em",
            color:         "#f5f3c7",
            marginBottom:  "clamp(32px, 5vh, 64px)",
          }}
        >
          I build digital
          <br />
          experiences that
          <br />
          <em style={{ fontStyle: "italic", color: "rgba(245,243,199,0.55)" }}>
            feel alive.
          </em>
        </h2>

        {/* Body copy */}
        <div
          className="grid md:grid-cols-2 gap-8"
          style={{ maxWidth: 720 }}
          onMouseEnter={() => setIsHoveringText(true)}
          onMouseLeave={() => setIsHoveringText(false)}
        >
          <p
            style={{
              fontSize:   "clamp(14px, 1.4vw, 17px)",
              color:      "rgba(255,255,255,0.5)",
              lineHeight: 1.75,
              fontWeight: 400,
            }}
          >
            I&apos;m Archana — a full-stack developer with a passion for
            motion, interaction and beautifully engineered interfaces. I care
            deeply about the space between design and code.
          </p>
          <p
            style={{
              fontSize:   "clamp(14px, 1.4vw, 17px)",
              color:      "rgba(255,255,255,0.35)",
              lineHeight: 1.75,
              fontWeight: 400,
            }}
          >
            Based remotely. Available for freelance projects, long-term
            collaborations and the occasional impossible deadline.
          </p>
        </div>

        {/* CTA row */}
        <div
          className="flex items-center gap-8 flex-wrap"
          style={{ marginTop: "clamp(40px, 6vh, 80px)" }}
        >
          <a
            href="#work"
            onMouseEnter={() => setIsHoveringText(true)}
            onMouseLeave={() => setIsHoveringText(false)}
            style={{
              display:       "inline-flex",
              alignItems:    "center",
              gap:           10,
              fontSize:      13,
              fontWeight:    600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color:         "#f5f3c7",
              textDecoration:"none",
              borderBottom:  "1px solid rgba(245,243,199,0.3)",
              paddingBottom: 4,
              transition:    "border-color 0.25s, color 0.25s",
            }}
          >
            View my work
            <span style={{ fontSize: 16, display: "inline-block" }}>→</span>
          </a>

          <a
            href="#contact"
            onMouseEnter={() => setIsHoveringText(true)}
            onMouseLeave={() => setIsHoveringText(false)}
            style={{
              fontSize:      13,
              fontWeight:    500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color:         "rgba(255,255,255,0.3)",
              textDecoration:"none",
              transition:    "color 0.25s",
            }}
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* ── stats row bottom ── */}
      <div
        className="relative z-20 flex flex-wrap gap-10 md:gap-16"
        style={{ marginTop: "clamp(60px, 10vh, 120px)" }}
      >
        {[
          { n: "6+",  label: "Years experience" },
          { n: "40+", label: "Projects shipped" },
          { n: "20+", label: "Happy clients"    },
        ].map(({ n, label }) => (
          <div
            key={label}
            onMouseEnter={() => setIsHoveringText(true)}
            onMouseLeave={() => setIsHoveringText(false)}
          >
            <div
              style={{
                fontFamily:    "ui-serif, Georgia, serif",
                fontSize:      "clamp(32px, 4vw, 56px)",
                fontWeight:    400,
                color:         "rgba(255,255,255,0.12)",
                lineHeight:    1,
                letterSpacing: "-0.02em",
              }}
            >
              {n}
            </div>
            <div
              style={{
                fontSize:      11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color:         "rgba(255,255,255,0.25)",
                fontWeight:    600,
                marginTop:     6,
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Custom cursor dot ────────────────────────────────────────────────────────
function CustomCursor({
  sectionRef,
  isHovering,
}: {
  sectionRef: React.RefObject<HTMLElement>;
  isHovering: boolean;
}) {
  const dotRef  = useRef<HTMLDivElement>(null);
  const posRef  = useRef({ x: -100, y: -100 });
  const rafRef  = useRef<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      posRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    section.addEventListener("mousemove", onMove);

    const tick = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${posRef.current.x - 4}px, ${posRef.current.y - 4}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      section.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [sectionRef]);

  return (
    <div
      ref={dotRef}
      style={{
        position:     "absolute",
        top:          0,
        left:         0,
        width:        8,
        height:       8,
        borderRadius: "50%",
        background:   isHovering ? "#f5f3c7" : "rgba(255,255,255,0.6)",
        zIndex:       100,
        pointerEvents:"none",
        willChange:   "transform",
        transition:   "background 0.2s, width 0.2s, height 0.2s",
        mixBlendMode: "difference" as any,
      }}
    />
  );
}