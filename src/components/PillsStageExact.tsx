"use client";

import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

// ─── Types ────────────────────────────────────────────────────────────────────
type PillColor = "green" | "blue" | "orange" | "pink" | "gray";
type Tab = "CORE CAPABILITIES" | "TECH STACKS" | "SERVICES";

type PillItem = {
  kind: "pill";
  id: string;
  label: string;
  color: PillColor;
  x: number;
  y: number;
  r?: number;
};
type BubbleItem = {
  kind: "bubble";
  id: string;
  emoji: string;
  bg: string;
  shadow: string;
  x: number;
  y: number;
  r?: number;
};
type Item = PillItem | BubbleItem;
type Scene = { tab: Tab; items: Item[] };

// ─── THEME (edit these to match your Navbar + Hero) ───────────────────────────
const THEME = {
  pageBg: "#0b0f14", // outer section background
  cardBg: "#0b0f14", // main card background
  cardInner: "#0b0f14", // subtle inner shade
  border: "rgba(255,255,255,0.10)",
  shadow: "0 30px 90px rgba(0,0,0,0.60)",
  tabActive: "rgba(255,255,255,0.88)",
  tabIdle: "rgba(255,255,255,0.40)",
  tabUnderline: "rgba(34,211,238,0.65)", // cyan underline (accent)
  vignette: "rgba(0,0,0,0.55)",
  glow1: "rgba(34,211,238,0.18)", // teal/cyan glow
  glow2: "rgba(168,85,247,0.12)", // violet glow
  monoFont: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
};

// ─── 3D color palette (updated for dark theme harmony) ────────────────────────
// top face / bottom extrusion / text
const PILL_3D: Record<PillColor, { top: string; bottom: string; text: string }> =
  {
    green: { top: "#34d399", bottom: "#0f8a62", text: "#06120C" }, // mint
    blue: { top: "#60a5fa", bottom: "#1d4ed8", text: "#07111e" }, // sky
    orange: { top: "#fb923c", bottom: "#c2410c", text: "#1a0b02" }, // amber
    pink: { top: "#f472b6", bottom: "#be185d", text: "#1b0812" }, // rose
    gray: { top: "#e5e7eb", bottom: "#9ca3af", text: "#111827" }, // neutral
  };

// ─── Scenes ───────────────────────────────────────────────────────────────────
const SCENES: Scene[] = [
  {
    tab: "CORE CAPABILITIES",
    items: [
      { kind: "pill", id: "performance", label: "Performance", color: "gray", x: 2, y: 64, r: -6 },
      { kind: "pill", id: "nocode", label: "No code", color: "blue", x: 30, y: 59, r: -15 },
      { kind: "pill", id: "creative", label: "Creative frontend", color: "orange", x: 26, y: 72, r: -15 },
      { kind: "pill", id: "headless", label: "Headless CMS", color: "blue", x: 13, y: 80, r: -20 },
      { kind: "pill", id: "webapps", label: "Web apps", color: "orange", x: 2, y: 87 },
      { kind: "pill", id: "lesscode", label: "Less code", color: "pink", x: 50, y: 67, r: 90 },
      { kind: "pill", id: "motion", label: "Motion & Interaction", color: "green", x: 57, y: 59 },
      { kind: "pill", id: "fullstack", label: "Full-stack", color: "gray", x: 57, y: 72 },
      { kind: "pill", id: "ecom", label: "eCommerce", color: "green", x: 57, y: 85 },
      { kind: "pill", id: "ai", label: "AI", color: "pink", x: 87, y: 69, r: 90 },
      { kind: "pill", id: "seo", label: "SEO", color: "orange", x: 92, y: 58, r: 90 },

      { kind: "bubble", id: "b-fist", emoji: "✊", bg: "#f472b6", shadow: "#be185d", x: 2, y: 52 },
      { kind: "bubble", id: "b-brain", emoji: "🧠", bg: "#fb923c", shadow: "#c2410c", x: 9, y: 52 },
      { kind: "bubble", id: "b-pc", emoji: "🖥️", bg: "#fb923c", shadow: "#c2410c", x: 7, y: 72 },
      { kind: "bubble", id: "b-target", emoji: "🎯", bg: "#60a5fa", shadow: "#1d4ed8", x: 48, y: 72 },
      { kind: "bubble", id: "b-dev", emoji: "👨🏽‍💻", bg: "#60a5fa", shadow: "#1d4ed8", x: 83, y: 54 },
      { kind: "bubble", id: "b-badge", emoji: "🏅", bg: "#f472b6", shadow: "#be185d", x: 79, y: 71 },
      { kind: "bubble", id: "b-planet", emoji: "🪐", bg: "#f472b6", shadow: "#be185d", x: 80, y: 85 },
      { kind: "bubble", id: "b-puzzle", emoji: "🧩", bg: "#34d399", shadow: "#0f8a62", x: 60, y: 90 },
      { kind: "bubble", id: "b-game", emoji: "🎮", bg: "#fb923c", shadow: "#c2410c", x: 88, y: 86 },
      { kind: "bubble", id: "b-ghost", emoji: "👻", bg: "#34d399", shadow: "#0f8a62", x: 94, y: 86 },
    ],
  },
  {
    tab: "TECH STACKS",
    items: [
      { kind: "pill", id: "webflow", label: "Webflow", color: "green", x: 2, y: 69, r: 90 },
      { kind: "pill", id: "gsap", label: "GSAP", color: "gray", x: 9, y: 85 },
      { kind: "pill", id: "css", label: "CSS", color: "pink", x: 16, y: 79, r: 78 },
      { kind: "pill", id: "html", label: "HTML", color: "green", x: 21, y: 69, r: 65 },
      { kind: "pill", id: "framer", label: "Framer", color: "pink", x: 30, y: 65, r: -12 },
      { kind: "pill", id: "asp", label: "ASP.net", color: "orange", x: 29, y: 52 },
      { kind: "pill", id: "next", label: "Next.js", color: "orange", x: 42, y: 79 },
      { kind: "pill", id: "sanity", label: "Sanity CMS", color: "blue", x: 43, y: 91 },
      { kind: "pill", id: "js", label: "Javascript", color: "orange", x: 60, y: 91 },
      { kind: "pill", id: "supabase", label: "Supabase", color: "blue", x: 63, y: 71 },
      { kind: "pill", id: "shopify", label: "Shopify", color: "gray", x: 73, y: 61, r: -18 },
      { kind: "pill", id: "react", label: "React.js", color: "blue", x: 83, y: 71 },

      { kind: "bubble", id: "s-brick", emoji: "🧱", bg: "#60a5fa", shadow: "#1d4ed8", x: 53, y: 85 },
      { kind: "bubble", id: "s-box", emoji: "📦", bg: "#fb923c", shadow: "#c2410c", x: 73, y: 86 },
      { kind: "bubble", id: "s-brain", emoji: "🧠", bg: "#e5e7eb", shadow: "#9ca3af", x: 83, y: 88 },
      { kind: "bubble", id: "s-art", emoji: "🎨", bg: "#f472b6", shadow: "#be185d", x: 20, y: 92 },
    ],
  },
  {
    tab: "SERVICES",
    items: [
      { kind: "pill", id: "booking", label: "Booking platforms", color: "orange", x: 14, y: 20 },
      { kind: "pill", id: "saas", label: "SaaS & Web apps", color: "pink", x: 16, y: 38 },
      { kind: "pill", id: "landing", label: "Landing pages", color: "gray", x: 70, y: 24, r: -18 },
      { kind: "pill", id: "brand", label: "Brand sites", color: "blue", x: 74, y: 42, r: -18 },
      { kind: "pill", id: "business", label: "Business sites", color: "gray", x: 63, y: 60, r: -18 },
      { kind: "pill", id: "campaign", label: "Campaign sites", color: "green", x: 8, y: 58 },
      { kind: "pill", id: "portfolio", label: "Portfolio sites", color: "orange", x: 38, y: 70 },
      { kind: "pill", id: "corp", label: "Corporate sites", color: "blue", x: 35, y: 50 },

      { kind: "bubble", id: "sv-target", emoji: "🎯", bg: "#34d399", shadow: "#0f8a62", x: 32, y: 64 },
      { kind: "bubble", id: "sv-dev", emoji: "🧑‍💻", bg: "#34d399", shadow: "#0f8a62", x: 75, y: 64 },
      { kind: "bubble", id: "sv-spark", emoji: "✨", bg: "#f472b6", shadow: "#be185d", x: 87, y: 74 },
    ],
  },
];

// ─── Color helpers ────────────────────────────────────────────────────────────
function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return { r, g, b };
}
function rgbToHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((v) =>
        Math.min(255, Math.max(0, Math.round(v)))
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  );
}
function lighten(hex: string, amt: number) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + amt, g + amt, b + amt);
}
function darken(hex: string, amt: number) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r - amt, g - amt, b - amt);
}

// ─── 3-D Pill ─────────────────────────────────────────────────────────────────
function Pill3D({
  label,
  color,
  scale,
}: {
  label: string;
  color: PillColor;
  scale: number;
}) {
  const c = PILL_3D[color];
  const h = Math.round(44 * scale);
  const ext = Math.round(7 * scale);
  const px = Math.round(22 * scale);
  const fs = Math.round(17 * scale);
  const br = h / 2;

  return (
    <div style={{ position: "relative", display: "inline-flex" }}>
      <div
        style={{
          position: "absolute",
          bottom: -ext,
          left: 0,
          right: 0,
          height: h,
          borderRadius: br,
          background: c.bottom,
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "relative",
          height: h,
          padding: `0 ${px}px`,
          borderRadius: br,
          background: `linear-gradient(160deg, ${lighten(
            c.top,
            18
          )} 0%, ${c.top} 55%, ${darken(c.top, 8)} 100%)`,
          color: c.text,
          fontSize: fs,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          display: "flex",
          alignItems: "center",
          whiteSpace: "nowrap",
          zIndex: 1,
          userSelect: "none",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.38), inset 0 -1px 0 rgba(0,0,0,0.14)",
        }}
      >
        {label}
      </div>
    </div>
  );
}

// ─── 3-D Bubble ───────────────────────────────────────────────────────────────
function Bubble3D({
  emoji,
  bg,
  shadow,
  scale,
}: {
  emoji: string;
  bg: string;
  shadow: string;
  scale: number;
}) {
  const sz = Math.round(52 * scale);
  const ext = Math.round(6 * scale);
  const fs = Math.round(24 * scale);

  return (
    <div style={{ position: "relative", display: "inline-flex" }}>
      <div
        style={{
          position: "absolute",
          bottom: -ext,
          left: 0,
          right: 0,
          height: sz,
          borderRadius: "50%",
          background: shadow,
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "relative",
          width: sz,
          height: sz,
          borderRadius: "50%",
          background: `radial-gradient(circle at 38% 32%, ${lighten(
            bg,
            22
          )} 0%, ${bg} 55%, ${darken(bg, 10)} 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: fs,
          zIndex: 1,
          userSelect: "none",
          boxShadow:
            "inset 0 2px 0 rgba(255,255,255,0.48), inset 0 -2px 0 rgba(0,0,0,0.12)",
        }}
      >
        {emoji}
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function PillsStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const floatRef = useRef<gsap.core.Tween[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const activeIdxRef = useRef(0);

  const [tabIdx, setTabIdx] = useState(0);
  const [scale, setScale] = useState(1);

  const allItems = useMemo(() => {
    const map = new Map<string, Item>();
    SCENES.forEach((s) => s.items.forEach((it) => map.set(it.id, it)));
    return Array.from(map.values());
  }, []);

  // smaller baseline width -> makes everything “smaller”
  const BASE = 980;

  const getScale = () => {
    const w = stageRef.current?.offsetWidth ?? BASE;
    return Math.min(1, Math.max(0.34, w / BASE));
  };

  const killFloats = () => {
    floatRef.current.forEach((t) => t.kill());
    floatRef.current = [];
  };

  const startFloats = (idx: number) => {
    killFloats();
    const ids = new Set(SCENES[idx].items.map((it) => it.id));
    itemRefs.current.forEach((el, id) => {
      if (!ids.has(id)) return;
      floatRef.current.push(
        gsap.to(el, {
          y: `+=${gsap.utils.random(8, 18)}`,
          x: `+=${gsap.utils.random(-6, 6)}`,
          rotate: `+=${gsap.utils.random(-2, 2)}`,
          duration: gsap.utils.random(2.6, 4.2),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: gsap.utils.random(0, 0.9),
        })
      );
    });
  };

  const getPos = (idx: number, id: string) => {
    const stage = stageRef.current;
    if (!stage) return null;
    const cfg = SCENES[idx].items.find((it) => it.id === id);
    if (!cfg) return null;
    return {
      x: (cfg.x / 100) * stage.offsetWidth,
      y: (cfg.y / 100) * stage.offsetHeight,
    };
  };

  const transitionTo = (nextIdx: number) => {
    if (nextIdx === activeIdxRef.current) return;

    tlRef.current?.kill();
    killFloats();

    const prevIds = new Set(SCENES[activeIdxRef.current].items.map((it) => it.id));
    const nextScene = SCENES[nextIdx];
    const sf = getScale();

    activeIdxRef.current = nextIdx;
    setTabIdx(nextIdx);

    const tl = gsap.timeline({ onComplete: () => startFloats(nextIdx) });
    tlRef.current = tl;

    // OUT
    prevIds.forEach((id) => {
      const el = itemRefs.current.get(id);
      if (!el) return;
      tl.to(
        el,
        {
          y: `+=${gsap.utils.random(70, 130)}`,
          opacity: 0,
          scale: sf * 0.82,
          filter: "blur(6px)",
          duration: 0.38 + gsap.utils.random(0, 0.16),
          ease: "power2.in",
        },
        0
      );
    });

    // Prep IN
    tl.add(() => {
      nextScene.items.forEach((cfg) => {
        const el = itemRefs.current.get(cfg.id);
        const pos = getPos(nextIdx, cfg.id);
        if (!el || !pos) return;

        gsap.set(el, {
          x: pos.x + gsap.utils.random(-50, 50),
          y: -gsap.utils.random(40, 180),
          rotate: (cfg.r ?? 0) + gsap.utils.random(-18, 18),
          scale: sf * 0.88,
          opacity: 0,
          filter: "blur(4px)",
        });
      });
    }, 0.28);

    // IN
    tl.add(() => {
      nextScene.items.forEach((cfg, i) => {
        const el = itemRefs.current.get(cfg.id);
        const pos = getPos(nextIdx, cfg.id);
        if (!el || !pos) return;

        gsap.to(el, {
          x: pos.x,
          y: pos.y,
          rotate: cfg.r ?? 0,
          scale: sf,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.62 + gsap.utils.random(0, 0.22),
          ease: "power3.out",
          delay: i * 0.026,
        });
      });
    }, 0.34);
  };

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const sf = getScale();
    setScale(sf);

    itemRefs.current.forEach((el) => gsap.set(el, { x: -9999, y: -9999, opacity: 0 }));

    // initial
    SCENES[0].items.forEach((cfg, i) => {
      const el = itemRefs.current.get(cfg.id);
      const pos = getPos(0, cfg.id);
      if (!el || !pos) return;

      gsap.set(el, {
        x: pos.x + gsap.utils.random(-35, 35),
        y: -gsap.utils.random(40, 160),
        rotate: (cfg.r ?? 0) + gsap.utils.random(-14, 14),
        scale: sf * 0.88,
        opacity: 0,
        filter: "blur(4px)",
      });

      gsap.to(el, {
        x: pos.x,
        y: pos.y,
        rotate: cfg.r ?? 0,
        scale: sf,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.7,
        ease: "power3.out",
        delay: 0.06 + i * 0.03,
      });
    });

    const t0 = setTimeout(() => startFloats(0), 1000);

    const onResize = () => {
      const sf2 = getScale();
      setScale(sf2);
      killFloats();

      const idx = activeIdxRef.current;
      SCENES[idx].items.forEach((cfg) => {
        const el = itemRefs.current.get(cfg.id);
        const pos = getPos(idx, cfg.id);
        if (!el || !pos) return;
        gsap.set(el, { x: pos.x, y: pos.y, scale: sf2, rotate: cfg.r ?? 0 });
      });

      setTimeout(() => startFloats(idx), 60);
    };

    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t0);
      window.removeEventListener("resize", onResize);
      tlRef.current?.kill();
      killFloats();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      className="min-h-screen w-full flex items-center justify-center px-4 py-14"
      style={{ background: THEME.pageBg }}
    >
      <div
        ref={stageRef}
        style={{
          position: "relative",
          width: "100%",
          // ✅ smaller card
          maxWidth: 1120,
          aspectRatio: "16 / 9",
          borderRadius: 26,
          background: THEME.cardBg,
          overflow: "hidden",
          border: `1px solid ${THEME.border}`,
          boxShadow: THEME.shadow,
        }}
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            inset: -100,
            pointerEvents: "none",
            background: `
              radial-gradient(circle at 25% 0%, ${THEME.glow1} 0%, transparent 45%),
              radial-gradient(circle at 85% 20%, ${THEME.glow2} 0%, transparent 55%)
            `,
          }}
        />

        {/* subtle inner shade */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(ellipse 85% 70% at 50% 15%, rgba(255,255,255,0.10) 0%, ${THEME.cardInner} 70%)`,
          }}
        />

        {/* Tabs */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: "clamp(14px,3.5vw,44px)",
            padding: "clamp(12px,2.2vw,22px) 0 0",
            zIndex: 30,
          }}
        >
          {SCENES.map((s, i) => {
            const active = tabIdx === i;
            return (
              <button
                key={s.tab}
                onClick={() => transitionTo(i)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "clamp(9px, 1vw, 12px)",
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: active ? THEME.tabActive : THEME.tabIdle,
                  borderBottom: active
                    ? `2px solid ${THEME.tabUnderline}`
                    : "2px solid transparent",
                  paddingBottom: 4,
                  transition: "color .25s, border-color .25s",
                  fontFamily: THEME.monoFont,
                }}
              >
                {active ? `( ${s.tab} )` : s.tab}
              </button>
            );
          })}
        </div>

        {/* Items */}
        {allItems.map((it) => (
          <div
            key={it.id}
            ref={(el) => {
              if (el) itemRefs.current.set(it.id, el);
              else itemRefs.current.delete(it.id);
            }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              willChange: "transform,opacity,filter",
            }}
          >
            {it.kind === "pill" ? (
              <Pill3D label={it.label} color={it.color} scale={scale} />
            ) : (
              <Bubble3D
                emoji={it.emoji}
                bg={it.bg}
                shadow={it.shadow}
                scale={scale}
              />
            )}
          </div>
        ))}

        {/* vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(80% 75% at 50% 55%, transparent 55%, ${THEME.vignette} 100%)`,
          }}
        />
      </div>
    </section>
  );
}