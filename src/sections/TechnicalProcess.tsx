"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    no: "01",
    title: "Architecture First",
    desc: "Every product starts with structure. I design scalable frontend and backend systems before writing production code.",
    bullets: [
      "System design planning",
      "Next.js & React architecture",
      "API contract definition"
    ],
    accent: "rgba(168,85,247,0.4)",
  },
  {
    no: "02",
    title: "Engineering with Precision",
    desc: "Clean, maintainable code is non-negotiable. I build reusable systems that scale with performance in mind.",
    bullets: [
      "Type-safe development",
      "Reusable architecture",
      "Optimized database queries"
    ],
    accent: "rgba(236,72,153,0.4)",
  },
  {
    no: "03",
    title: "Experience & Performance",
    desc: "Smooth UI, micro-interactions, and speed-focused rendering create products users actually enjoy.",
    bullets: [
      "GSAP motion systems",
      "Core Web Vitals optimization",
      "SEO-ready rendering"
    ],
    accent: "rgba(59,130,246,0.4)",
  },
  {
    no: "04",
    title: "Deploy & Scale",
    desc: "From CI/CD pipelines to cloud hosting, I ensure your product is stable and production-ready.",
    bullets: [
      "Cloud deployments",
      "CI/CD automation",
      "Long-term maintainability"
    ],
    accent: "rgba(16,185,129,0.4)",
  },
];

export default function TechnicalProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const panels = panelsRef.current;

    gsap.set(panels, { opacity: 0, y: 100, scale: 0.95 });
    gsap.set(panels[0], { opacity: 1, y: 0, scale: 1 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * STEPS.length}`,
        scrub: 1.2,
        pin: true,
        anticipatePin: 1,
      },
    });

    panels.forEach((panel, i) => {
      if (i === 0) return;

      tl.to(panels[i - 1], {
        opacity: 0,
        y: -80,
        scale: 0.9,
        duration: 0.5,
      });

      tl.fromTo(
        panel,
        { opacity: 0, y: 120, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6 },
        "<"
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] w-full bg-[#0b0f14] text-white overflow-hidden"
    >
      {STEPS.map((step, i) => (
        <div
          key={step.no}
          ref={(el) => { if (el) panelsRef.current[i] = el; }}
          className="absolute inset-0 flex items-center justify-center px-6"
        >
          <div className="max-w-3xl w-full bg-white/[0.04] border border-white/10 rounded-3xl p-10 shadow-2xl relative overflow-hidden">

            {/* Accent glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 80% 20%, ${step.accent}, transparent 70%)`,
              }}
            />

            <div className="relative z-10">
              <div className="text-sm tracking-[0.3em] text-white/40 mb-6">
                {step.no}
              </div>

              <h2 className="text-4xl md:text-5xl font-serif text-[#f5f3c7] mb-6 leading-tight">
                {step.title}
              </h2>

              <p className="text-white/70 mb-8 text-lg leading-relaxed">
                {step.desc}
              </p>

              <ul className="space-y-4">
                {step.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-white/60">
                    <span className="w-2 h-2 rounded-full bg-white/40" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      ))}
    </section>
  );
}