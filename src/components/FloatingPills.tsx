"use client";

import React, { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";

type Pill = {
  id: string;
  label: string;
  color?: "green" | "blue" | "orange" | "pink" | "gray";
  x: number; // % (0..100)
  y: number; // % (0..100)
  r?: number; // rotate deg
  s?: number; // scale
  dot?: boolean;
};

type Scene = { id: string; pills: Pill[] };

const colorMap: Record<NonNullable<Pill["color"]>, string> = {
  green: "bg-emerald-200/70 text-emerald-900",
  blue: "bg-indigo-200/80 text-indigo-900",
  orange: "bg-orange-200/80 text-orange-900",
  pink: "bg-pink-200/80 text-pink-900",
  gray: "bg-zinc-200/80 text-zinc-800",
};

function PillView({ pill }: { pill: Pill }) {
  const cls =
    (colorMap[pill.color ?? "gray"] ?? colorMap.gray) +
    " shadow-sm border border-black/5 backdrop-blur-[2px]";

  return (
    <div
      data-pill
      data-pill-id={pill.id}
      className="absolute left-0 top-0 will-change-transform select-none"
      style={{ transform: "translate(-9999px,-9999px)" }}
    >
      <div className={`flex items-center gap-2 h-9 px-4 rounded-full text-[13px] font-medium tracking-tight ${cls}`}>
        <span className="whitespace-nowrap">{pill.label}</span>
        {pill.dot ? (
          <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/10">
            <span className="h-2 w-2 rounded-full bg-black/40" />
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default function FloatingPillsFullscreen() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const currentSceneRef = useRef(0);
  const floatTweensRef = useRef<gsap.core.Tween[]>([]);
  const swapTlRef = useRef<gsap.core.Timeline | null>(null);

  const scenes: Scene[] = useMemo(
    () => [
      {
        id: "capabilities",
        pills: [
          { id: "fullstack", label: "Full-stack", color: "gray", x: 10, y: 70, r: -55, s: 1 },
          { id: "performance", label: "Performance", color: "gray", x: 18, y: 73, dot: true },
          { id: "motion", label: "Motion & interaction", color: "green", x: 12, y: 82, dot: true },
          { id: "headless", label: "Headless CMS", color: "blue", x: 26, y: 80, r: 90 },
          { id: "creativefe", label: "Creative frontend", color: "orange", x: 34, y: 74, dot: true },
          { id: "lesscode", label: "Less code", color: "pink", x: 38, y: 84, dot: true },
          { id: "webapps", label: "Web apps", color: "orange", x: 36, y: 90, dot: true },
          { id: "ai", label: "AI", color: "gray", x: 46, y: 90, dot: true },
          { id: "nocode", label: "No code", color: "blue", x: 48, y: 76, dot: true },
          { id: "seo", label: "SEO", color: "orange", x: 16, y: 92 },
          { id: "ecom", label: "eCommerce", color: "green", x: 8, y: 92 },
        ],
      },
      {
        id: "tool_stack_top",
        pills: [
          { id: "css", label: "CSS", color: "pink", x: 45, y: 14, r: -12 },
          { id: "next", label: "NextJs", color: "orange", x: 52, y: 13, r: 8 },
          { id: "webflow", label: "Webflow", color: "green", x: 44, y: 22 },
          { id: "gsap", label: "GSAP", color: "gray", x: 52, y: 28 },
          { id: "supabase", label: "Supabase", color: "blue", x: 60, y: 20 },
          { id: "sanity", label: "Sanity CMS", color: "blue", x: 58, y: 30 },
        ],
      },
      {
        id: "tool_stack_bottom",
        pills: [
          { id: "asp", label: "ASP.net", color: "orange", x: 18, y: 76 },
          { id: "framer", label: "Framer", color: "pink", x: 22, y: 84, r: -12 },
          { id: "html", label: "HTML", color: "green", x: 14, y: 88, r: 65 },
          { id: "css2", label: "CSS", color: "pink", x: 12, y: 93, r: 78 },
          { id: "webflow2", label: "Webflow", color: "green", x: 6, y: 88, r: 90 },
          { id: "gsap2", label: "GSAP", color: "gray", x: 8, y: 95 },
          { id: "next2", label: "NextJs", color: "orange", x: 28, y: 91, dot: true },
          { id: "sanity2", label: "Sanity CMS", color: "blue", x: 24, y: 98 },
          { id: "js", label: "Javascript", color: "orange", x: 40, y: 98 },
          { id: "supabase2", label: "Supabase", color: "blue", x: 36, y: 86 },
          { id: "shopify", label: "Shopify", color: "gray", x: 38, y: 80 },
          { id: "react", label: "ReactJs", color: "blue", x: 48, y: 92, r: 12 },
        ],
      },
      {
        id: "services_big",
        pills: [
          { id: "booking", label: "Booking platforms", color: "orange", x: 18, y: 38, s: 1.05 },
          { id: "saas", label: "SaaS & Web apps", color: "pink", x: 16, y: 48, s: 1.05 },
          { id: "landing", label: "Landing pages", color: "gray", x: 62, y: 36, s: 1.05 },
          { id: "brand", label: "Brand sites", color: "blue", x: 66, y: 46, s: 1.05 },
          { id: "business", label: "Business sites", color: "gray", x: 58, y: 58, s: 1.05 },
          { id: "appoint", label: "Appointment platforms", color: "blue", x: 64, y: 24, r: -18, s: 1.05 },
        ],
      },
      {
        id: "site_types",
        pills: [
          { id: "campaign", label: "Campaign sites", color: "green", x: 10, y: 66, r: -35, s: 1.05 },
          { id: "booking2b", label: "Booking platforms", color: "orange", x: 14, y: 76, r: -20, s: 1.05 },
          { id: "saas2b", label: "SaaS & Web apps", color: "pink", x: 26, y: 86, s: 1.05 },
          { id: "blogs", label: "Blogs", color: "blue", x: 30, y: 70, s: 1.05 },
          { id: "appointment2b", label: "Appointment platforms", color: "blue", x: 40, y: 78, s: 1.05 },
          { id: "portfolio", label: "Portfolio sites", color: "orange", x: 48, y: 66, s: 1.05 },
          { id: "landing2b", label: "Landing pages", color: "gray", x: 54, y: 78, s: 1.05 },
          { id: "corporate", label: "Corporate sites", color: "green", x: 68, y: 56, s: 1.05 },
          { id: "cms", label: "CMS systems", color: "orange", x: 70, y: 66, s: 1.05 },
          { id: "ecom2b", label: "eCommerce", color: "pink", x: 72, y: 76, s: 1.05 },
          { id: "business2b", label: "Business sites", color: "gray", x: 34, y: 92, s: 1.05 },
          { id: "brand2b", label: "Brand sites", color: "blue", x: 54, y: 92, s: 1.05 },
        ],
      },
    ],
    []
  );

  // Render once, animate visibility/positions per scene
  const allPills = useMemo(() => {
    const map = new Map<string, Pill>();
    scenes.forEach((s) => s.pills.forEach((p) => map.set(p.id, p)));
    return Array.from(map.values());
  }, [scenes]);

  const idsForScene = (idx: number) => new Set(scenes[idx]?.pills.map((p) => p.id));
  const pillCfgInScene = (idx: number, id: string) => scenes[idx].pills.find((p) => p.id === id);

  useLayoutEffect(() => {
    if (!wrapRef.current) return;
    const wrap = wrapRef.current;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(wrap);
      const nodes = q("[data-pill]") as HTMLElement[];

      const killFloats = () => {
        floatTweensRef.current.forEach((t) => t.kill());
        floatTweensRef.current = [];
      };

      const applyFloats = (idx: number) => {
        killFloats();
        const inSet = idsForScene(idx);

        nodes.forEach((el) => {
          const id = el.getAttribute("data-pill-id") || "";
          if (!inSet.has(id)) return;

          const t = gsap.to(el, {
            x: `+=${gsap.utils.random(-10, 10)}`,
            y: `+=${gsap.utils.random(10, 22)}`,
            rotate: `+=${gsap.utils.random(-2, 2)}`,
            duration: gsap.utils.random(2.8, 4.6),
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
          floatTweensRef.current.push(t);
        });
      };

      const setToExactScenePositions = (idx: number) => {
        const inSet = idsForScene(idx);

        nodes.forEach((el) => {
          const id = el.getAttribute("data-pill-id") || "";
          const cfg = pillCfgInScene(idx, id);

          if (cfg && inSet.has(id)) {
            const x = (cfg.x / 100) * wrap.clientWidth;
            const y = (cfg.y / 100) * wrap.clientHeight;
            gsap.set(el, {
              opacity: 1,
              filter: "blur(0px)",
              x,
              y,
              rotate: cfg.r ?? 0,
              scale: cfg.s ?? 1,
              pointerEvents: "auto",
            });
          } else {
            gsap.set(el, {
              opacity: 0,
              filter: "blur(12px)",
              x: wrap.clientWidth * 0.5,
              y: wrap.clientHeight + 280,
              rotate: 0,
              scale: 0.96,
              pointerEvents: "none",
            });
          }
        });
      };

      const prepIncomingScene = (idx: number) => {
        const inSet = idsForScene(idx);

        nodes.forEach((el) => {
          const id = el.getAttribute("data-pill-id") || "";
          const cfg = pillCfgInScene(idx, id);

          if (cfg && inSet.has(id)) {
            const x = (cfg.x / 100) * wrap.clientWidth;
            const y = (cfg.y / 100) * wrap.clientHeight;

            // start "off" like the video: from below + scattered
            gsap.set(el, {
              opacity: 0,
              filter: "blur(8px)",
              x: x + gsap.utils.random(-260, 260),
              y: y + gsap.utils.random(240, 420),
              rotate: (cfg.r ?? 0) + gsap.utils.random(-14, 14),
              scale: (cfg.s ?? 1) * 0.985,
              pointerEvents: "none",
            });
          } else {
            gsap.set(el, {
              opacity: 0,
              filter: "blur(12px)",
              x: wrap.clientWidth * 0.5,
              y: wrap.clientHeight + 280,
              rotate: 0,
              scale: 0.96,
              pointerEvents: "none",
            });
          }
        });
      };

      const playSceneSwap = (nextIdx: number) => {
        swapTlRef.current?.kill();
        killFloats();

        const prevIdx = currentSceneRef.current;

        if (reduceMotion) {
          currentSceneRef.current = nextIdx;
          setToExactScenePositions(nextIdx);
          applyFloats(nextIdx);
          return;
        }

        const prevSet = idsForScene(prevIdx);
        const nextSet = idsForScene(nextIdx);

        const tl = gsap.timeline();
        swapTlRef.current = tl;

        // OUT (only previous pills)
        tl.to(
          nodes,
          {
            opacity: (i, el) => {
              const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
              return prevSet.has(id) ? 0 : 0;
            },
            filter: "blur(12px)",
            y: "+=46",
            duration: 0.55,
            ease: "power2.in",
            stagger: { each: 0.012, from: "random" },
          },
          0
        );

        // Prep incoming
        tl.add(() => prepIncomingScene(nextIdx), 0.58);

        // IN (only next pills)
        tl.to(
          nodes,
          {
            opacity: (i, el) => {
              const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
              return nextSet.has(id) ? 1 : 0;
            },
            filter: (i, el) => {
              const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
              return nextSet.has(id) ? "blur(0px)" : "blur(12px)";
            },
            x: (i, el) => {
              const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
              const cfg = pillCfgInScene(nextIdx, id);
              if (!cfg || !nextSet.has(id)) return wrap.clientWidth * 0.5;
              return (cfg.x / 100) * wrap.clientWidth;
            },
            y: (i, el) => {
              const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
              const cfg = pillCfgInScene(nextIdx, id);
              if (!cfg || !nextSet.has(id)) return wrap.clientHeight + 280;
              return (cfg.y / 100) * wrap.clientHeight;
            },
            rotate: (i, el) => {
              const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
              const cfg = pillCfgInScene(nextIdx, id);
              return cfg?.r ?? 0;
            },
            scale: (i, el) => {
              const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
              const cfg = pillCfgInScene(nextIdx, id);
              return cfg?.s ?? 1;
            },
            duration: 0.95,
            ease: "power3.out",
            stagger: { each: 0.018, from: "random" },
            onStart: () => {
              // enable pointer events once they're visible
              nodes.forEach((el) => {
                const id = el.getAttribute("data-pill-id") || "";
                if (nextSet.has(id)) gsap.set(el, { pointerEvents: "auto" });
              });
            },
          },
          0.64
        );

        tl.add(() => {
          currentSceneRef.current = nextIdx;
          applyFloats(nextIdx);
        });
      };

      // initial scene
      currentSceneRef.current = 0;
      prepIncomingScene(0);

      gsap.to(nodes, {
        opacity: (i, el) => {
          const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
          return idsForScene(0).has(id) ? 1 : 0;
        },
        filter: "blur(0px)",
        x: (i, el) => {
          const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
          const cfg = pillCfgInScene(0, id);
          if (!cfg) return wrap.clientWidth * 0.5;
          return (cfg.x / 100) * wrap.clientWidth;
        },
        y: (i, el) => {
          const id = (el as HTMLElement).getAttribute("data-pill-id") || "";
          const cfg = pillCfgInScene(0, id);
          if (!cfg) return wrap.clientHeight + 280;
          return (cfg.y / 100) * wrap.clientHeight;
        },
        rotate: (i, el) => pillCfgInScene(0, (el as HTMLElement).getAttribute("data-pill-id") || "")?.r ?? 0,
        scale: (i, el) => pillCfgInScene(0, (el as HTMLElement).getAttribute("data-pill-id") || "")?.s ?? 1,
        duration: 1.0,
        ease: "power3.out",
        stagger: { each: 0.018, from: "random" },
        onComplete: () => applyFloats(0),
      });

      // autoplay cycle like the video
      const interval = window.setInterval(() => {
        const next = (currentSceneRef.current + 1) % scenes.length;
        playSceneSwap(next);
      }, 3200);

      const onResize = () => {
        setToExactScenePositions(currentSceneRef.current);
      };
      window.addEventListener("resize", onResize);

      return () => {
        window.clearInterval(interval);
        window.removeEventListener("resize", onResize);
        swapTlRef.current?.kill();
        killFloats();
      };
    }, wrap);

    return () => ctx.revert();
  }, [scenes]);

  return (
    <section className="relative h-screen w-screen overflow-hidden bg-white">
      {/* subtle “top header” like the video */}
      <div className="pointer-events-none absolute top-6 left-0 right-0 z-10 flex justify-center gap-10 text-[10px] font-medium tracking-[0.14em] text-black/35">
        <span>CORE CAPABILITIES</span>
        <span>TOOL STACKS</span>
        <span>SERVICES</span>
      </div>

      {/* full-screen animation stage */}
      <div ref={wrapRef} className="absolute inset-0">
        {allPills.map((p) => (
          <PillView key={p.id} pill={p} />
        ))}
      </div>

      {/* optional: soft vignette edges (matches premium look) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.06)_100%)]" />
    </section>
  );
}