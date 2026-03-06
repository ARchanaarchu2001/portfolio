"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import type { AboutData } from "@/types";
import { useBgScene } from "@/components/CinematicBackground";

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  data: AboutData;
  bgScene?: number;
}

/* ─── SERVICE ROW (accordion style) ─── */
function ServiceRow({
  service,
  index,
  total,
}: {
  service: { name: string; tag: string };
  index: number;
  total: number;
}) {
  const [open, setOpen] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const numStr = String(index + 1).padStart(2, "0");

  /* Scroll entrance */
  useEffect(() => {
    gsap.fromTo(
      rowRef.current,
      { x: -24, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power3.out",
        delay: index * 0.08,
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 88%",
          once: true,
        },
      }
    );
  }, [index]);

  return (
    <div
      ref={rowRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      style={{
        borderBottom:
          index === total - 1
            ? "none"
            : "1px solid rgba(240,236,224,0.06)",
        position: "relative",
        cursor: "none",
        opacity: 0, // starts hidden; GSAP reveals
      }}
    >
      {/* Hover fill */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(240,236,224,0.025)",
          opacity: open ? 1 : 0,
          transition: "opacity 0.35s",
          pointerEvents: "none",
        }}
      />

      {/* Amber left accent */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 2,
          background: "var(--accent, #D4A853)",
          transform: open ? "scaleY(1)" : "scaleY(0)",
          transformOrigin: "bottom",
          transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "clamp(40px,4vw,64px) 1fr auto clamp(80px,10vw,140px)",
          alignItems: "center",
          gap: "clamp(12px,2.5vw,36px)",
          padding:
            "clamp(22px,3vh,36px) clamp(20px,3vw,40px) clamp(22px,3vh,36px) clamp(18px,2.5vw,32px)",
        }}
      >
        {/* Index */}
        <span
          style={{
            fontFamily: "var(--font-serif,'Cormorant Garamond',Georgia,serif)",
            fontStyle: "italic",
            fontSize: "clamp(11px,0.9vw,13px)",
            color: open
              ? "rgba(212,168,83,0.7)"
              : "rgba(240,236,224,0.2)",
            transition: "color 0.35s",
            letterSpacing: "0.05em",
            userSelect: "none",
          }}
        >
          {numStr}
        </span>

        {/* Name */}
        <span
          style={{
            fontFamily:
              "var(--font-serif,'Cormorant Garamond',Georgia,serif)",
            fontWeight: 300,
            fontSize: "clamp(26px,4vw,64px)",
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: open ? "var(--cream, #f0ece0)" : "rgba(240,236,224,0.4)",
            transform: open ? "translateX(8px)" : "translateX(0)",
            transition:
              "color 0.4s cubic-bezier(0.16,1,0.3,1), transform 0.45s cubic-bezier(0.16,1,0.3,1)",
            display: "block",
            willChange: "transform,color",
          }}
        >
          {service.name}
        </span>

        {/* Tag pill — slides in on hover */}
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(7px,0.6vw,9px)",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(212,168,83,0.75)",
            padding: "5px 13px",
            border: "1px solid rgba(212,168,83,0.22)",
            background: "rgba(212,168,83,0.05)",
            opacity: open ? 1 : 0,
            transform: open ? "translateY(0)" : "translateY(6px)",
            transition: "opacity 0.3s, transform 0.3s",
            whiteSpace: "nowrap",
          }}
        >
          {service.tag}
        </span>

        {/* Arrow */}
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(9px,0.75vw,11px)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: open
              ? "rgba(212,168,83,0.6)"
              : "rgba(240,236,224,0.12)",
            transition: "color 0.35s",
            textAlign: "right",
            justifySelf: "end",
          }}
        >
          {open ? "↗" : "→"}
        </span>
      </div>
    </div>
  );
}

export default function About({ data, bgScene = 1 }: AboutProps) {
  const sectionRef  = useRef<HTMLElement>(null);
  const headingRef  = useRef<HTMLHeadingElement>(null);
  const body1Ref    = useRef<HTMLParagraphElement>(null);
  const body2Ref    = useRef<HTMLParagraphElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);
  const svcRef      = useRef<HTMLDivElement>(null);
  const svcLabelRef = useRef<HTMLDivElement>(null);

  useBgScene(bgScene, sectionRef);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Heading lines */
      const headLines =
        headingRef.current?.querySelectorAll(".h-line-inner");
      if (headLines?.length) {
        gsap.from(headLines, {
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
          },
          y: "110%",
          rotate: 4,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.13,
        });
      }

      /* Body copy */
      gsap.from([body1Ref.current, body2Ref.current], {
        scrollTrigger: {
          trigger: body1Ref.current,
          start: "top 88%",
        },
        clipPath: "inset(0 0 100% 0)",
        y: 20,
        opacity: 0,
        duration: 1.0,
        ease: "expo.out",
        stagger: 0.2,
      });

      /* Stat cards */
      const statCards =
        statsRef.current?.querySelectorAll<HTMLElement>(".stat-card");
      statCards?.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 82%",
          },
          scale: 0.8,
          opacity: 0,
          duration: 0.95,
          ease: "back.out(1.8)",
          delay: i * 0.11,
          onComplete: () => {
            const numEl =
              card.querySelector<HTMLSpanElement>(".stat-num");
            const target = parseInt(card.dataset.val ?? "0", 10);
            if (!numEl) return;
            const dur = 1600;
            const t0 = performance.now();
            const tick = (now: number) => {
              const p = Math.min((now - t0) / dur, 1);
              numEl.textContent = String(
                Math.round((1 - Math.pow(1 - p, 4)) * target)
              );
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          },
        });

        const onEnter = () =>
          gsap.to(card, { y: -8, duration: 0.35, ease: "power2.out" });
        const onLeave = () =>
          gsap.to(card, { y: 0, duration: 0.4, ease: "power2.inOut" });
        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        (card as any).__cleanup = () => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        };
      });

      /* Services label */
      gsap.from(svcLabelRef.current, {
        scrollTrigger: {
          trigger: svcLabelRef.current,
          start: "top 88%",
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      /* Services block entrance */
      gsap.fromTo(
        svcRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: svcRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => {
      statsRef.current
        ?.querySelectorAll<HTMLElement>(".stat-card")
        .forEach((c) => (c as any).__cleanup?.());
      ctx.revert();
    };
  }, []);

  return (
    <>
      <style>{`
        #about { background: transparent; }

        .h-line { display:block; overflow:hidden; }
        .h-line-inner { display:block; will-change:transform; }

        /* ── stat cards ── */
        .stat-card {
          background: rgba(10,10,8,0.78);
          padding: clamp(28px,3vw,44px) clamp(20px,2.5vw,36px);
          position: relative; overflow: hidden;
          cursor: none; will-change: transform;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          transition: background 0.35s;
        }
        .stat-card:hover { background: rgba(17,17,16,0.82); }
        .stat-card::after {
          content:''; position:absolute; bottom:0; left:0;
          width:100%; height:2px; background:var(--accent);
          transform:scaleX(0); transform-origin:left;
          transition:transform 0.5s cubic-bezier(0.76,0,0.24,1);
        }
        .stat-card:hover::after { transform:scaleX(1); }
        .stat-num-wrap {
          font-family: var(--font-serif,'Cormorant Garamond',Georgia,serif);
          font-size: clamp(48px,4.5vw,76px); font-weight: 300;
          color: var(--cream); line-height: 1; margin-bottom: 10px;
          display:flex; align-items:baseline; gap:2px; transition: text-shadow 0.4s;
        }
        .stat-card:hover .stat-num-wrap { text-shadow: 0 0 40px rgba(212,168,83,0.22); }
        .stat-num-wrap sup { font-size:clamp(20px,2vw,30px); color:var(--accent); }
        .stat-lbl {
          font-family: var(--font-sans); font-size:9px;
          letter-spacing:0.22em; text-transform:uppercase; color:var(--muted);
          transition: letter-spacing 0.4s, color 0.3s;
        }
        .stat-card:hover .stat-lbl { letter-spacing:0.3em; color:rgba(240,236,224,0.6); }

        /* ── services ── */
        .svc-block {
          border: 1px solid rgba(240,236,224,0.07);
          background: rgba(8,8,6,0.45);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          overflow: hidden;
        }
        .svc-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: clamp(16px,2.2vh,24px) clamp(20px,3vw,40px) clamp(16px,2.2vh,24px) clamp(18px,2.5vw,32px);
          border-bottom: 1px solid rgba(240,236,224,0.06);
        }
        .svc-header-lbl {
          font-family: var(--font-sans);
          font-size: 8px; letter-spacing:.28em; text-transform:uppercase;
          color: rgba(240,236,224,0.18);
        }
        .svc-header-count {
          font-family: var(--font-serif,'Cormorant Garamond',serif);
          font-style: italic;
          font-size: clamp(11px,0.9vw,13px);
          color: rgba(240,236,224,0.16);
          letter-spacing:0.06em;
        }

        @media (max-width: 700px) {
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .svc-row-name { font-size: clamp(20px,5vw,36px) !important; }
        }
      `}</style>

      <section
        id="about"
        ref={sectionRef}
        style={{
          position: "relative",
          zIndex: 5,
          background: "transparent",
          padding:
            "clamp(80px,12vh,160px) clamp(24px,4vw,48px)",
        }}
      >
        {/* ── Text + Body ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "48px 80px",
            alignItems: "start",
            marginBottom: "80px",
          }}
        >
          <div>
            <SectionLabel text="About me" />
            <h2
              ref={headingRef}
              style={{
                fontFamily:
                  "var(--font-serif,'Cormorant Garamond',Georgia,serif)",
                fontSize: "clamp(42px,5vw,80px)",
                lineHeight: "1.05",
                fontWeight: "300",
                color: "var(--cream)",
                letterSpacing: "-0.02em",
              }}
            >
              <span className="h-line">
                <span className="h-line-inner">
                  {data.headingLine1}&nbsp;
                  <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                    {data.headingItalicWord}
                  </em>
                </span>
              </span>
              <span className="h-line">
                <span className="h-line-inner">{data.headingLine2}</span>
              </span>
              <span className="h-line">
                <span className="h-line-inner">{data.headingLine3}</span>
              </span>
            </h2>
          </div>

          <div style={{ paddingTop: "80px" }}>
            <p ref={body1Ref} style={bodyStyle}>
              I&apos;m{" "}
              <strong
                style={{ color: "var(--cream)", fontWeight: "400" }}
              >
                Archana
              </strong>
              {data.body1}
            </p>
            <p
              ref={body2Ref}
              style={{ ...bodyStyle, marginTop: "18px" }}
            >
              {data.body2}
            </p>
          </div>
        </div>

        {/* ── Stats ── */}
        <div
          ref={statsRef}
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px",
            background: "var(--border)",
            border: "1px solid var(--border)",
            marginBottom: "80px",
          }}
        >
          {data.stats.map((s) => (
            <div
              key={s.label}
              className="stat-card"
              data-val={String(s.value)}
            >
              <div className="stat-num-wrap">
                <span className="stat-num">0</span>
                <sup>{s.suffix}</sup>
              </div>
              <div className="stat-lbl">{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Services ── */}
        <div>
          <div ref={svcLabelRef}>
            <SectionLabel text="Services" />
          </div>

          <div ref={svcRef} className="svc-block" style={{ opacity: 0 }}>
            {/* Header row */}
            <div className="svc-header">
              <span className="svc-header-lbl">Core Capabilities</span>
              <span className="svc-header-count">
                {String(data.services.length).padStart(2, "0")} Services
              </span>
            </div>

            {/* Service rows */}
            {data.services.map((svc, i) => (
              <ServiceRow
                key={svc.name}
                service={svc}
                index={i}
                total={data.services.length}
              />
            ))}

            {/* Footer row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding:
                  "clamp(13px,1.8vh,20px) clamp(20px,3vw,40px) clamp(13px,1.8vh,20px) clamp(18px,2.5vw,32px)",
                borderTop: "1px solid rgba(240,236,224,0.05)",
              }}
            >
             
              <a
                href="#contact"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "9px",
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  color: "var(--accent, #D4A853)",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "gap 0.3s",
                  cursor: "none",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.gap = "14px")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.gap = "8px")
                }
              >
                Let&apos;s work together <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: "10px",
        letterSpacing: "0.28em",
        textTransform: "uppercase",
        color: "var(--muted)",
        marginBottom: "40px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
      }}
    >
      <span
        style={{
          display: "block",
          width: "28px",
          height: "1px",
          background: "var(--accent)",
        }}
      />
      {text}
    </div>
  );
}

const bodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontSize: "clamp(14px,1.05vw,16px)",
  lineHeight: "1.8",
  color: "rgba(240,236,224,0.45)",
};