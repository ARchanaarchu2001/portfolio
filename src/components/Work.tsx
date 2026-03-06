"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import type { Project } from "@/types";

gsap.registerPlugin(ScrollTrigger);

interface WorkProps {
  projects: Project[];
  "data-bg-scene"?: string;
}

/* ── IFrame thumbnail ── */
function IframeThumb({ url, title }: { url?: string; title?: string }) {
  const [ready, setReady] = useState(false);
  if (!url || url.includes("github.com")) {
    return (
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ opacity:.38 }}>
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
            stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    );
  }
  return (
    <div style={{ position:"absolute", inset:0, overflow:"hidden" }}>
      {!ready && (
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ width:"24px", height:"24px", border:"1.5px solid rgba(212,168,83,0.25)", borderTopColor:"#D4A853", borderRadius:"50%", animation:"wk-spin .9s linear infinite" }}/>
        </div>
      )}
      <iframe src={url} title={title} loading="lazy" sandbox="allow-scripts allow-same-origin"
        onLoad={() => setReady(true)}
        style={{ position:"absolute", top:0, left:0, width:"230%", height:"230%",
          transform:"scale(0.435)", transformOrigin:"top left", border:"none", pointerEvents:"none",
          opacity: ready ? 1 : 0, transition:"opacity .8s ease" }}
      />
    </div>
  );
}

/* ── Individual project card ── */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const wrapRef    = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isLeft     = index % 2 === 0;
  const isGithub   = project.href?.includes("github.com");
  const num        = project.number ?? String(index + 1).padStart(2, "0");

  useEffect(() => {
    const wrap    = wrapRef.current;
    const content = contentRef.current;
    if (!wrap || !content) return;
    const fromX = isLeft ? -140 : 140;
    gsap.fromTo(wrap,
      { x: fromX, opacity: 0, filter: "blur(14px)" },
      { x: 0, opacity: 1, filter: "blur(0px)", ease: "power3.out",
        scrollTrigger: { trigger: wrap, start: "top 82%", end: "top 22%", scrub: 1.0 } }
    );
    gsap.fromTo(content.querySelectorAll("[data-ci]"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.07, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: wrap, start: "top 65%", toggleActions: "play none none reverse" } }
    );
    gsap.to(wrap, {
      y: 90, opacity: 0, filter: "blur(8px)", scale: 0.97, ease: "power2.in",
      scrollTrigger: { trigger: wrap, start: "bottom 62%", end: "bottom 8%", scrub: 1.1 },
    });
  }, [isLeft]);

  return (
    <div ref={wrapRef} data-project={index}
      style={{ display:"grid", gridTemplateColumns:"1fr 300px",
        border:"1px solid rgba(212,168,83,0.1)", background:"rgba(10,10,8,0.84)",
        backdropFilter:"blur(20px)", WebkitBackdropFilter:"blur(20px)",
        overflow:"hidden", position:"relative", maxWidth:"860px", width:"100%",
        willChange:"transform,opacity,filter", marginBottom:"clamp(70px,12vh,140px)" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", zIndex:2,
        background:"linear-gradient(to right, transparent 5%, rgba(212,168,83,0.5) 40%, rgba(212,168,83,0.18) 70%, transparent)" }}/>
      {[
        {top:0,left:0,borderTop:"1px solid rgba(212,168,83,0.42)",borderLeft:"1px solid rgba(212,168,83,0.42)"},
        {top:0,right:0,borderTop:"1px solid rgba(212,168,83,0.42)",borderRight:"1px solid rgba(212,168,83,0.42)"},
        {bottom:0,left:0,borderBottom:"1px solid rgba(212,168,83,0.42)",borderLeft:"1px solid rgba(212,168,83,0.42)"},
        {bottom:0,right:0,borderBottom:"1px solid rgba(212,168,83,0.42)",borderRight:"1px solid rgba(212,168,83,0.42)"},
      ].map((s,i) => (
        <div key={i} style={{ position:"absolute", width:"13px", height:"13px", zIndex:3, pointerEvents:"none", ...s }}/>
      ))}
      <div style={{ position:"relative", aspectRatio:"16/10", overflow:"hidden", borderRight:"1px solid rgba(212,168,83,0.08)" }}>
        <IframeThumb url={project.href} title={project.name} />
        <div style={{ position:"absolute", inset:0, pointerEvents:"none",
          background:"linear-gradient(to right, transparent 52%, rgba(10,10,8,0.92) 100%), linear-gradient(to bottom, rgba(10,10,8,0.38) 0%, transparent 28%)" }}/>
        <div style={{ position:"absolute", bottom:"13px", left:"15px",
          fontFamily:"'DM Mono',monospace", fontSize:"7.5px", letterSpacing:".22em",
          textTransform:"uppercase", color:"rgba(240,236,224,0.18)" }}>
          {isGithub ? "// source" : "// live"}
        </div>
      </div>
      <div ref={contentRef} style={{ padding:"22px 20px 18px", display:"flex", flexDirection:"column", gap:"11px",
        background:"rgba(17,17,16,0.65)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", left:0, top:"18%", bottom:"18%", width:"2px",
          background:"linear-gradient(to bottom, transparent, rgba(212,168,83,0.42), transparent)" }}/>
        <div data-ci style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"8px", letterSpacing:".24em", textTransform:"uppercase", color:"rgba(240,236,224,0.2)" }}>{num}</span>
          <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"7.5px", letterSpacing:".15em", padding:"3px 8px",
            border:`1px solid ${isGithub ? "rgba(212,168,83,0.28)" : "rgba(100,200,140,0.28)"}`,
            color: isGithub ? "rgba(212,168,83,0.8)" : "rgba(100,200,140,0.85)",
            background: isGithub ? "rgba(212,168,83,0.06)" : "rgba(100,200,140,0.06)" }}>
            ● {isGithub ? "GITHUB" : "LIVE"}
          </span>
        </div>
        <div data-ci>
          <h3 style={{ margin:0, fontFamily:"'Cormorant Garamond',Georgia,serif", fontWeight:300,
            fontSize:"clamp(17px,1.7vw,24px)", lineHeight:1.05, color:"#f0ece0", letterSpacing:".01em", marginBottom:"3px" }}>
            {project.name}
          </h3>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"8px", color:"rgba(212,168,83,0.4)", letterSpacing:".1em" }}>
            {index % 2 === 0 ? "Full-Stack" : "Frontend"} · Web Project
          </div>
        </div>
        <div data-ci style={{ height:"1px", background:"linear-gradient(to right, rgba(212,168,83,0.18), transparent)" }}/>
        <p data-ci style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontWeight:300,
          fontSize:"12.5px", lineHeight:1.7, color:"rgba(240,236,224,0.4)", margin:0, flex:1 }}>
          {(project as any).description ?? "A production-ready project built with meticulous attention to performance, responsiveness, and clean architecture."}
        </p>
        <div data-ci style={{ display:"flex", flexWrap:"wrap", gap:"5px" }}>
          {(project.tags ?? []).map(t => (
            <span key={t} style={{ fontFamily:"'DM Mono',monospace", fontSize:"8px", padding:"3px 7px", letterSpacing:".04em",
              border:"1px solid rgba(212,168,83,0.14)", color:"rgba(212,168,83,0.58)", background:"rgba(212,168,83,0.04)" }}>{t}</span>
          ))}
        </div>
        <div data-ci>
          <a href={project.href} target="_blank" rel="noopener noreferrer"
            style={{ display:"inline-flex", alignItems:"center", gap:"8px",
              fontFamily:"'DM Mono',monospace", fontSize:"8px", letterSpacing:".2em",
              textTransform:"uppercase", color:"#f0ece0", textDecoration:"none", padding:"9px 13px",
              border:"1px solid rgba(212,168,83,0.22)", background:"rgba(212,168,83,0.06)", transition:"all .3s" }}
            onMouseEnter={e => { const a=e.currentTarget as HTMLAnchorElement; a.style.background="rgba(212,168,83,0.14)"; a.style.borderColor="rgba(212,168,83,0.5)"; a.style.color="#D4A853"; }}
            onMouseLeave={e => { const a=e.currentTarget as HTMLAnchorElement; a.style.background="rgba(212,168,83,0.06)"; a.style.borderColor="rgba(212,168,83,0.22)"; a.style.color="#f0ece0"; }}>
            {isGithub ? "GitHub" : "Live Site"} <span style={{ color:"rgba(212,168,83,0.72)", fontSize:"12px" }}>↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ── Title block ── */
function Title({ total }: { total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".wk-c-char",
        { yPercent:115, opacity:0 },
        { yPercent:0, opacity:1, duration:1.2, ease:"expo.out", stagger:.07,
          scrollTrigger:{ trigger:ref.current, start:"top 88%" } }
      );
      gsap.fromTo(".wk-c-meta",
        { opacity:0, y:16 },
        { opacity:1, y:0, duration:1.0, ease:"power3.out", delay:.5,
          scrollTrigger:{ trigger:ref.current, start:"top 88%" } }
      );
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} style={{ marginBottom:"clamp(40px,8vh,90px)" }}>
      <div style={{ overflow:"hidden", lineHeight:".88", marginBottom:"16px" }}>
        <h2 style={{ margin:0, display:"flex", fontFamily:"'Cormorant Garamond',Georgia,serif", fontWeight:300,
          fontSize:"clamp(72px,11vw,148px)", lineHeight:".88", letterSpacing:"-0.03em", color:"#f0ece0" }}>
          {"WORK".split("").map((ch,i) => (
            <span key={i} className="wk-c-char" style={{ display:"inline-block" }}>{ch}</span>
          ))}
        </h2>
      </div>
      <div className="wk-c-meta" style={{ opacity:0, display:"flex", alignItems:"center",
        justifyContent:"space-between", paddingTop:"14px", borderTop:"1px solid rgba(240,236,224,0.06)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
          <span style={{ width:"20px", height:"1px", background:"rgba(212,168,83,0.35)", display:"inline-block" }}/>
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontWeight:300,
            fontSize:"clamp(14px,1.3vw,18px)", color:"rgba(240,236,224,0.3)", letterSpacing:".02em" }}>
            Selected works
          </span>
        </div>
        <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"9px",
          letterSpacing:".26em", color:"rgba(212,168,83,0.38)", textTransform:"uppercase" }}>
          {String(total).padStart(2,"0")} projects · 2024–2025
        </span>
      </div>
      <div style={{ height:"1px", marginTop:"12px",
        background:"linear-gradient(to right, rgba(212,168,83,0.45), rgba(212,168,83,0.08) 55%, transparent)" }}/>
    </div>
  );
}

/* ── Progress dots ── */
function ProgressDots({ total, active }: { total:number; active:number }) {
  return (
    <div style={{ position:"fixed", right:"clamp(14px,2.2vw,26px)", top:"50%",
      transform:"translateY(-50%)", zIndex:20,
      display:"flex", flexDirection:"column", gap:"7px", alignItems:"center" }}>
      {Array.from({length:total},(_,i) => (
        <button key={i} style={{ background:"none", border:"none", cursor:"pointer", padding:"3px", display:"flex" }}>
          <div style={{ width:"3px", height: i===active ? "20px" : "4px", borderRadius:"3px",
            background: i===active ? "#D4A853" : "rgba(240,236,224,0.2)",
            transition:"all .4s cubic-bezier(.4,0,.2,1)" }}/>
        </button>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   VIEW ALL BUTTON — centred, flanked by amber lines
══════════════════════════════════════════════════════════════ */
function ViewAllButton() {
  const ref      = useRef<HTMLDivElement>(null);
  const btnRef   = useRef<HTMLAnchorElement>(null);
  const shimRef  = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.fromTo(ref.current,
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 94%" } }
    );
  }, []);

  const onEnter = () => {
    gsap.to(shimRef.current,  { x: "200%", duration: 0.55, ease: "power2.out" });
    gsap.to(arrowRef.current, { x: 5, duration: 0.3, ease: "power2.out" });
    if (btnRef.current) {
      btnRef.current.style.borderColor = "rgba(212,168,83,0.55)";
      btnRef.current.style.background  = "rgba(212,168,83,0.07)";
      btnRef.current.style.color       = "#D4A853";
    }
  };
  const onLeave = () => {
    gsap.set(shimRef.current, { x: "-110%" });
    gsap.to(arrowRef.current, { x: 0, duration: 0.3, ease: "power2.out" });
    if (btnRef.current) {
      btnRef.current.style.borderColor = "rgba(212,168,83,0.22)";
      btnRef.current.style.background  = "transparent";
      btnRef.current.style.color       = "rgba(240,236,224,0.5)";
    }
  };

  return (
    <div ref={ref} style={{ opacity:0,
      display:"flex", alignItems:"center", justifyContent:"center",
      paddingTop:"clamp(36px,5vh,60px)",
      paddingBottom:"clamp(48px,7vh,80px)" }}>

      {/* Left amber line */}
      <div style={{ flex:1, maxWidth:"180px", height:"1px",
        background:"linear-gradient(to right, transparent, rgba(212,168,83,0.2))" }}/>

      <Link
        ref={btnRef}
        href="/works"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        style={{
          position:"relative", display:"inline-flex", alignItems:"center",
          gap:"18px", padding:"15px 40px",
          border:"1px solid rgba(212,168,83,0.22)",
          background:"transparent",
          color:"rgba(240,236,224,0.5)",
          textDecoration:"none", overflow:"hidden",
          transition:"border-color .3s, background .3s, color .3s",
        }}
      >
        {/* Shimmer sweep */}
        <span ref={shimRef} style={{
          position:"absolute", inset:0, pointerEvents:"none",
          background:"linear-gradient(105deg, transparent 30%, rgba(212,168,83,0.09) 50%, transparent 70%)",
          transform:"translateX(-110%)",
        }}/>

        <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"10px",
          letterSpacing:".28em", textTransform:"uppercase", position:"relative" }}>
          View all works
        </span>

        {/* <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"8px",
          letterSpacing:".1em", color:"rgba(212,168,83,0.5)",
          border:"1px solid rgba(212,168,83,0.18)", background:"rgba(212,168,83,0.05)",
          padding:"2px 8px", position:"relative" }}>
          /works
        </span> */}

        <span ref={arrowRef} style={{ fontSize:"14px", color:"rgba(212,168,83,0.6)", position:"relative" }}>↗</span>
      </Link>

      {/* Right amber line */}
      <div style={{ flex:1, maxWidth:"180px", height:"1px",
        background:"linear-gradient(to left, transparent, rgba(212,168,83,0.2))" }}/>
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN
════════════════════════════════════════ */
export default function Work({ projects, "data-bg-scene": bgScene }: WorkProps) {
  const safe = useMemo(() => projects ?? [], [projects]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!safe.length) return;
    const triggers: ScrollTrigger[] = [];
    safe.forEach((_, i) => {
      const el = document.querySelector(`[data-project="${i}"]`);
      if (!el) return;
      triggers.push(ScrollTrigger.create({
        trigger: el, start:"top 55%", end:"bottom 45%",
        onEnter:     () => setActiveIdx(i),
        onEnterBack: () => setActiveIdx(i),
      }));
    });
    return () => triggers.forEach(st => st.kill());
  }, [safe.length]);

  if (!safe.length) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Mono:wght@300;400&display=swap');
        @keyframes wk-spin { to { transform:rotate(360deg); } }
      `}</style>

      <ProgressDots total={safe.length} active={activeIdx} />

      <section
        id="work"
        {...(bgScene !== undefined ? { "data-bg-scene": bgScene } : {})}
        style={{ position:"relative", zIndex:5, background:"transparent",
          paddingTop:"clamp(80px,12vh,140px)",
          paddingBottom:"clamp(120px,18vh,200px)" }}
      >
        <div style={{ padding:"0 clamp(20px,5vw,80px)" }}>
          <Title total={safe.length} />

          <div>
            {safe.map((p, i) => (
              <div key={p.id} style={{ display:"flex", justifyContent: i%2===0 ? "flex-start" : "flex-end" }}>
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>

          {/* End marker */}
          <div style={{ paddingTop:"clamp(28px,4vh,52px)",
            borderTop:"1px solid rgba(240,236,224,0.05)",
            display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"8px",
              letterSpacing:".24em", textTransform:"uppercase",
              color:"rgba(240,236,224,0.14)",
              display:"flex", alignItems:"center", gap:"10px" }}>
              <span style={{ width:"18px", height:"1px", background:"rgba(212,168,83,0.28)", display:"inline-block" }}/>
              End of selected works
            </span>
            <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"8px",
              letterSpacing:".2em", color:"rgba(212,168,83,0.2)" }}>2024 – 2025</span>
          </div>

          {/* ─── VIEW ALL BUTTON ─── */}
          <ViewAllButton />

        </div>
      </section>
    </>
  );
}