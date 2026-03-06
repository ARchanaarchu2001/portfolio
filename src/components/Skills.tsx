"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Data ─────────────────────────────────────────────────────────────────────
const SKILLS = [
  { name: "React",       color: "#61DAFB", ring: 0 },
  { name: "Next.js",     color: "#ffffff", ring: 0 },
  { name: "TypeScript",  color: "#3178C6", ring: 0 },
  { name: "Node.js",     color: "#6DA55F", ring: 0 },
  { name: "TailwindCSS", color: "#38BDF8", ring: 0 },
  { name: "PostgreSQL",  color: "#336791", ring: 1 },
  { name: "Prisma",      color: "#a78bfa", ring: 1 },
  { name: "GraphQL",     color: "#E535AB", ring: 1 },
  { name: "Redis",       color: "#DC382D", ring: 1 },
  { name: "Docker",      color: "#2496ED", ring: 1 },
  { name: "AWS",         color: "#FF9900", ring: 1 },
  { name: "Figma",       color: "#F24E1E", ring: 1 },
];

const INNER = SKILLS.filter((s) => s.ring === 0);
const OUTER = SKILLS.filter((s) => s.ring === 1);

export default function Skills() {
  const sectionRef   = useRef<HTMLElement>(null);
  const arenaRef     = useRef<HTMLDivElement>(null);
  const pillsRef     = useRef<(HTMLDivElement | null)[]>([]);
  const floatTweens  = useRef<gsap.core.Tween[]>([]);

  // ── place pills in orbit ────────────────────────────────────────────────────
  const layoutPills = useCallback(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const W  = arena.offsetWidth;
    const H  = arena.offsetHeight;
    const cx = W / 2;
    const cy = H / 2;

    const isMobile = W < 640;
    const r0 = isMobile ? 110 : 155;
    const r1 = isMobile ? 195 : 275;

    // Kill old floats so they don't fight the new positions
    floatTweens.current.forEach((t) => t.kill());
    floatTweens.current = [];

    SKILLS.forEach((skill, i) => {
      const pill = pillsRef.current[i];
      if (!pill) return;

      const isInner  = skill.ring === 0;
      const group    = isInner ? INNER : OUTER;
      const localIdx = group.indexOf(skill);
      const radius   = isInner ? r0 : r1;
      const offset   = isInner ? -Math.PI / 2 : -Math.PI / 2 + Math.PI / group.length;
      const angle    = (localIdx / group.length) * Math.PI * 2 + offset;

      const x = cx + Math.cos(angle) * radius - pill.offsetWidth  / 2;
      const y = cy + Math.sin(angle) * radius - pill.offsetHeight / 2;

      gsap.set(pill, { x, y, y });

      // Idle float — unique phase per pill
      const tween = gsap.to(pill, {
        y: `+=${6 + (i % 3) * 4}`,
        x: `+=${(i % 2 === 0 ? 1 : -1) * 4}`,
        duration: 2.2 + i * 0.18,
        ease:     "sine.inOut",
        repeat:   -1,
        yoyo:     true,
        delay:    i * 0.12,
      });

      floatTweens.current.push(tween);
    });
  }, []);

  // ── entrance + scroll reveal ────────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set pills invisible to start
      gsap.set(pillsRef.current, { opacity: 0, scale: 0.6 });

      // Layout first
      layoutPills();

      // Staggered entrance triggered by scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start:   "top 75%",
        once:    true,
        onEnter: () => {
          gsap.to(pillsRef.current, {
            opacity:  1,
            scale:    1,
            duration: 0.6,
            stagger:  0.06,
            ease:     "back.out(1.4)",
          });
        },
      });
    }, sectionRef);

    window.addEventListener("resize", layoutPills);
    return () => {
      ctx.revert();
      floatTweens.current.forEach((t) => t.kill());
      window.removeEventListener("resize", layoutPills);
    };
  }, [layoutPills]);

  // ── hover ───────────────────────────────────────────────────────────────────
  const onEnter = (i: number) =>
    gsap.to(pillsRef.current[i], { scale: 1.18, duration: 0.3, ease: "back.out(2)" });

  const onLeave = (i: number) =>
    gsap.to(pillsRef.current[i], { scale: 1,    duration: 0.3, ease: "power2.out" });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0b0f14] text-white overflow-hidden"
      style={{ paddingTop: "clamp(72px,10vh,120px)", paddingBottom: "clamp(72px,10vh,120px)" }}
    >
      {/* ── ambient glow ── */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width:      "min(560px,80vw)",
          height:     "min(560px,80vw)",
          background: "radial-gradient(circle, rgba(255,255,255,0.035) 0%, transparent 70%)",
        }}
      />

      {/* ── heading ── */}
      <div className="relative z-10 text-center px-6">
        <p style={{ fontSize:11, letterSpacing:"0.3em", fontWeight:600,
                    textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:10 }}>
          Expertise
        </p>
        <h2 style={{ fontFamily:"ui-serif,Georgia,serif", fontSize:"clamp(38px,5.5vw,84px)",
                     fontWeight:400, lineHeight:0.9, letterSpacing:"-0.02em", color:"#f5f3c7" }}>
          Tech Stack
        </h2>
      </div>

      {/* ── orbit arena ── */}
      <div
        ref={arenaRef}
        className="relative w-full"
        style={{ height:"clamp(480px,65vw,680px)", marginTop:"-clamp(20px,3vw,40px)" }}
      >
        {/* decorative rings */}
        {[155, 275].map((r) => (
          <div
            key={r}
            className="pointer-events-none absolute left-1/2 top-1/2 rounded-full"
            style={{
              width:       r * 2,
              height:      r * 2,
              marginLeft:  -r,
              marginTop:   -r,
              border:      "1px solid rgba(255,255,255,0.045)",
            }}
          />
        ))}

        {/* center node */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center"
          style={{
            width:        76,
            height:       76,
            borderRadius: "50%",
            background:   "rgba(255,255,255,0.055)",
            border:       "1px solid rgba(255,255,255,0.12)",
            backdropFilter:"blur(16px)",
            boxShadow:    "0 0 48px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          <span style={{ fontSize:26 }}>⚡</span>
          <span style={{ fontSize:8, color:"rgba(255,255,255,0.35)", letterSpacing:"0.18em",
                         fontWeight:700, textTransform:"uppercase", marginTop:2 }}>
            Dev
          </span>
        </div>

        {/* skill pills */}
        {SKILLS.map((skill, i) => (
          <div
            key={skill.name}
            ref={(el) => { pillsRef.current[i] = el; }}
            onMouseEnter={() => onEnter(i)}
            onMouseLeave={() => onLeave(i)}
            style={{
              position:       "absolute",
              top:            0,
              left:           0,
              display:        "flex",
              alignItems:     "center",
              gap:            7,
              padding:        "7px 15px",
              borderRadius:   99,
              background:     "rgba(255,255,255,0.05)",
              backdropFilter: "blur(14px)",
              border:         "1px solid rgba(255,255,255,0.09)",
              boxShadow:      `0 4px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.07)`,
              cursor:         "default",
              userSelect:     "none",
              whiteSpace:     "nowrap",
              willChange:     "transform, opacity",
              zIndex:         20,
            }}
          >
            <span
              style={{
                width:        7,
                height:       7,
                borderRadius: "50%",
                background:   skill.color,
                boxShadow:    `0 0 7px ${skill.color}99`,
                flexShrink:   0,
              }}
            />
            <span
              style={{
                fontSize:    11.5,
                fontWeight:  500,
                color:       "rgba(255,255,255,0.82)",
                letterSpacing:"0.04em",
                fontFamily:  "ui-monospace,'Cascadia Code',monospace",
              }}
            >
              {skill.name}
            </span>
          </div>
        ))}
      </div>

      {/* ── bottom stat strip ── */}
      <div className="relative z-10 flex justify-center gap-10 px-6" style={{ marginTop:-16 }}>
        {[["Frontend","05"],["Backend","04"],["DevOps","03"]].map(([label,count])=>(
          <div key={label} className="text-center">
            <div style={{ fontFamily:"ui-serif,Georgia,serif",
                          fontSize:"clamp(30px,4vw,52px)",
                          color:"rgba(255,255,255,0.12)", lineHeight:1 }}>
              {count}
            </div>
            <div style={{ fontSize:10, letterSpacing:"0.22em", textTransform:"uppercase",
                          color:"rgba(255,255,255,0.28)", fontWeight:600, marginTop:4 }}>
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}