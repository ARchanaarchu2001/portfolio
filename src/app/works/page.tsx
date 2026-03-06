"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ALL_PROJECTS } from "@/lib/data";

/* ─── CURSOR ─── */
function Cursor({ hovering }: { hovering: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let tx = 0,
      ty = 0;
    const cx = { v: 0 },
      cy = { v: 0 };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    window.addEventListener("mousemove", onMove);

    let raf: number;
    const tick = () => {
      cx.v += (tx - cx.v) * 0.14;
      cy.v += (ty - cy.v) * 0.14;

      if (ref.current) {
        ref.current.style.transform = `translate(${cx.v - 6}px, ${cy.v - 6}px) scale(${
          hovering ? 3.5 : 1
        })`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [hovering]);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: "none",
        width: 12,
        height: 12,
        borderRadius: "50%",
        background: hovering ? "transparent" : "#e8e2d4",
        border: hovering ? "1px solid rgba(232,226,212,0.45)" : "none",
        transition: "background 0.3s, border 0.3s",
        willChange: "transform",
      }}
    />
  );
}

/* ─── FLOATING PREVIEW ─── */
function Preview({
  project,
  visible,
}: {
  project: (typeof ALL_PROJECTS)[number] | null;
  visible: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lp = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let tx = 0,
      ty = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    window.addEventListener("mousemove", onMove);

    let raf: number;
    const tick = () => {
      lp.current.x += (tx - lp.current.x) * 0.1;
      lp.current.y += (ty - lp.current.y) * 0.1;

      if (ref.current) {
        ref.current.style.left = `${lp.current.x + 36}px`;
        ref.current.style.top = `${lp.current.y - 200}px`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!project) return;
    setReady(false);
    const t = setTimeout(() => setUrl(project.href), 60);
    return () => clearTimeout(t);
  }, [project?.id]);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        zIndex: 500,
        pointerEvents: "none",
        width: "clamp(260px,24vw,400px)",
        aspectRatio: "4/3",
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1) translateY(0)" : "scale(0.92) translateY(12px)",
        transition:
          "opacity .35s cubic-bezier(.16,1,.3,1), transform .35s cubic-bezier(.16,1,.3,1)",
        overflow: "hidden",
        outline: "1px solid rgba(232,226,212,0.07)",
        boxShadow: "0 40px 100px rgba(0,0,0,0.85)",
      }}
    >
      <div
        style={{
          height: 26,
          background: "#141410",
          borderBottom: "1px solid rgba(232,226,212,0.06)",
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: "0 10px",
        }}
      >
        {["#FF605C", "#FFBD44", "#00CA4E"].map((c, i) => (
          <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: c, opacity: 0.7 }} />
        ))}
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 8,
            color: "rgba(232,226,212,0.22)",
            marginLeft: 6,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {project?.href?.replace(/https?:\/\//, "")}
        </span>
      </div>

      <div
        style={{
          position: "relative",
          background: "#0e0e0b",
          height: "calc(100% - 26px)",
          overflow: "hidden",
        }}
      >
        {url && (
          <>
            {!ready && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    border: "1.5px solid rgba(232,226,212,0.1)",
                    borderTopColor: "rgba(232,226,212,0.5)",
                    borderRadius: "50%",
                    animation: "wks-spin .8s linear infinite",
                  }}
                />
              </div>
            )}

            <iframe
              key={url}
              src={url}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin"
              aria-hidden="true"
              onLoad={() => setReady(true)}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "230%",
                height: "230%",
                transform: "scale(0.435)",
                transformOrigin: "top left",
                border: "none",
                pointerEvents: "none",
                opacity: ready ? 1 : 0,
                transition: "opacity .5s",
              }}
            />
          </>
        )}

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "50%",
            background: "linear-gradient(to top,#0e0e0b,transparent)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}

/* ─── PROJECT ROW ─── */
function Row({
  project,
  isActive,
  onEnter,
  onLeave,
}: {
  project: (typeof ALL_PROJECTS)[number];
  isActive: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        display: "grid",
        gridTemplateColumns: "48px 1fr auto 90px",
        alignItems: "center",
        gap: "clamp(12px,2.5vw,40px)",
        padding: "clamp(18px,2.6vh,30px) 0",
        borderBottom: "1px solid rgba(232,226,212,0.055)",
        textDecoration: "none",
        position: "relative",
        cursor: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: -1,
          left: 0,
          height: 1,
          background: "rgba(232,226,212,0.2)",
          width: isActive ? "100%" : "0%",
          transition: "width 0.55s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      <span
        style={{
          fontFamily: "var(--font-serif)",
          fontStyle: "italic",
          fontSize: "clamp(10px,0.85vw,12px)",
          letterSpacing: "0.05em",
          color: isActive ? "rgba(232,226,212,0.45)" : "rgba(232,226,212,0.18)",
          transition: "color 0.4s",
          userSelect: "none",
        }}
      >
        {project.number}
      </span>

      <span
        style={{
          fontFamily: "var(--font-serif)",
          fontWeight: 400,
          fontSize: "clamp(24px,4.5vw,72px)",
          lineHeight: 0.92,
          letterSpacing: "-0.025em",
          color: isActive ? "#e8e2d4" : "rgba(232,226,212,0.32)",
          transform: isActive ? "translateX(10px)" : "translateX(0px)",
          transition: "color 0.4s cubic-bezier(.16,1,.3,1), transform 0.45s cubic-bezier(.16,1,.3,1)",
          display: "block",
          willChange: "transform,color",
        }}
      >
        {project.name}
      </span>

      <div
        style={{
          display: "flex",
          gap: 7,
          flexWrap: "wrap",
          justifyContent: "flex-end",
          opacity: isActive ? 1 : 0,
          transform: isActive ? "translateY(0)" : "translateY(5px)",
          transition: "opacity 0.3s, transform 0.3s",
        }}
      >
        {project.tags.slice(0, 2).map((t) => (
          <span
            key={t}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(7px,0.6vw,9px)",
              letterSpacing: "0.12em",
              color: "rgba(232,226,212,0.38)",
              padding: "4px 10px",
              border: "1px solid rgba(232,226,212,0.1)",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(7px,0.58vw,8.5px)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          textAlign: "right",
          justifySelf: "end",
          color: isActive ? "rgba(232,226,212,0.4)" : "rgba(232,226,212,0.1)",
          transition: "color 0.4s",
        }}
      >
        Live ↗
      </span>
    </a>
  );
}

/* ─── PAGE ─── */
export default function WorksPage() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80);
    return () => clearTimeout(t);
  }, []);

  const anim = (delay: number) => ({
    opacity: entered ? 1 : 0,
    transform: entered ? "none" : "translateY(18px)",
    transition: `opacity .8s ${delay}s cubic-bezier(.16,1,.3,1), transform .8s ${delay}s cubic-bezier(.16,1,.3,1)`,
  });

  const liveCount = ALL_PROJECTS.filter((p) => p.href && !p.href.includes("github")).length;
  const fullStackCount = ALL_PROJECTS.filter(
    (p) => p.tags.includes("Node.js") || p.tags.includes("Express.js")
  ).length;

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { cursor: none !important; }
        a { cursor: none !important; }
        ::-webkit-scrollbar { width: 1px; }
        ::-webkit-scrollbar-thumb { background: rgba(232,226,212,0.08); }
        @keyframes wks-spin { to { transform: rotate(360deg); } }
        @keyframes wks-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>

      <Cursor hovering={!!activeId} />
      <Preview project={ALL_PROJECTS.find((p) => p.id === activeId) ?? null} visible={!!activeId} />

      <div style={{ minHeight: "100vh", background: "#0b0b09", color: "#e8e2d4", overflowX: "hidden" }}>
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            opacity: 0.35,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E")`,
          }}
        />

        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            padding: "clamp(18px,2.5vh,26px) clamp(28px,5vw,80px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(11,11,9,0.9)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(232,226,212,0.035)",
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "9px",
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: "rgba(232,226,212,0.28)",
              textDecoration: "none",
              transition: "color .25s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(232,226,212,0.7)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(232,226,212,0.28)")}
          >
            ← Home
          </Link>

          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "clamp(13px,1vw,15px)",
              color: "rgba(232,226,212,0.45)",
              letterSpacing: "0.04em",
            }}
          >
            Archana
          </span>

          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "9px",
              letterSpacing: ".2em",
              textTransform: "uppercase",
              color: "rgba(232,226,212,0.18)",
            }}
          >
            {String(ALL_PROJECTS.length).padStart(2, "0")} Projects
          </span>
        </nav>

        <header
          style={{
            position: "relative",
            zIndex: 1,
            padding: "clamp(120px,16vh,160px) clamp(28px,5vw,80px) clamp(48px,7vh,80px)",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: "clamp(28px,5vw,80px)",
              bottom: "clamp(48px,7vh,80px)",
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "clamp(120px,22vw,300px)",
              lineHeight: 1,
              color: "rgba(232,226,212,0.022)",
              userSelect: "none",
              letterSpacing: "-0.04em",
              pointerEvents: "none",
            }}
          >
            {String(ALL_PROJECTS.length).padStart(2, "0")}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: "clamp(18px,3vh,28px)",
              ...anim(0.1),
            }}
          >
            <div style={{ width: 32, height: 1, background: "rgba(232,226,212,0.28)" }} />
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "8px",
                letterSpacing: ".28em",
                textTransform: "uppercase",
                color: "rgba(232,226,212,0.28)",
              }}
            >
              Selected Works
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 400,
              fontSize: "clamp(72px,14vw,200px)",
              lineHeight: 0.86,
              letterSpacing: "-0.03em",
              color: "#e8e2d4",
              ...anim(0.2),
            }}
          >
            Works
          </h1>

          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "clamp(14px,1.2vw,18px)",
              color: "rgba(232,226,212,0.28)",
              marginTop: "clamp(20px,3vh,30px)",
              maxWidth: 400,
              lineHeight: 1.7,
              ...anim(0.35),
            }}
          >
            Full-stack web applications built for real clients — hover any row to preview, click to visit.
          </p>

          <div
            style={{
              position: "absolute",
              right: "clamp(28px,5vw,80px)",
              top: "clamp(120px,16vh,160px)",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              alignItems: "flex-end",
              ...anim(0.5),
            }}
          >
            {[
              ["Full-Stack", fullStackCount],
              ["Live Sites", liveCount],
            ].map(([l, v]) => (
              <div key={String(l)} style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontStyle: "italic",
                    fontSize: "clamp(28px,3vw,42px)",
                    color: "rgba(232,226,212,0.18)",
                    lineHeight: 1,
                  }}
                >
                  {v}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "7px",
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "rgba(232,226,212,0.14)",
                    marginTop: 3,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </header>

        <div
          style={{
            borderTop: "1px solid rgba(232,226,212,0.05)",
            borderBottom: "1px solid rgba(232,226,212,0.05)",
            overflow: "hidden",
            padding: "10px 0",
            marginBottom: "clamp(40px,6vh,72px)",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", width: "max-content", animation: "wks-marquee 30s linear infinite" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontSize: "clamp(10px,0.9vw,13px)",
                  letterSpacing: ".1em",
                  color: "rgba(232,226,212,0.1)",
                  padding: "0 clamp(20px,2.5vw,40px)",
                  whiteSpace: "nowrap",
                }}
              >
                React · Next.js · Node.js · MongoDB · Tailwind · Express.js · i18n · REST API ·&nbsp;
              </span>
            ))}
          </div>
        </div>

        <main
          style={{
            position: "relative",
            zIndex: 1,
            padding: `0 clamp(28px,5vw,80px) clamp(80px,12vh,120px)`,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "48px 1fr auto 90px",
              gap: "clamp(12px,2.5vw,40px)",
              padding: "0 0 12px",
              borderBottom: "1px solid rgba(232,226,212,0.05)",
            }}
          >
            {["No.", "Project", "Stack", ""].map((h, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "7.5px",
                  letterSpacing: ".24em",
                  textTransform: "uppercase",
                  color: "rgba(232,226,212,0.14)",
                  textAlign: i === 3 ? "right" : "left",
                }}
              >
                {h}
              </span>
            ))}
          </div>

          {ALL_PROJECTS.map((p, i) => (
            <div key={p.id} style={{ ...anim(0.5 + i * 0.07) }}>
              <Row
                project={p}
                isActive={activeId === p.id}
                onEnter={() => setActiveId(p.id)}
                onLeave={() => setActiveId(null)}
              />
            </div>
          ))}
        </main>

        <footer
          style={{
            position: "relative",
            zIndex: 1,
            borderTop: "1px solid rgba(232,226,212,0.05)",
            padding: "clamp(24px,3.5vh,40px) clamp(28px,5vw,80px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "8px",
              letterSpacing: ".2em",
              textTransform: "uppercase",
              color: "rgba(232,226,212,0.12)",
            }}
          >
            Archana · {new Date().getFullYear()}
          </span>

          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "clamp(11px,0.9vw,13px)",
              color: "rgba(232,226,212,0.18)",
            }}
          >
            Hover any row to preview →
          </span>

          <Link
            href="/#contact"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "8.5px",
              letterSpacing: ".18em",
              textTransform: "uppercase",
              color: "rgba(232,226,212,0.35)",
              textDecoration: "none",
              padding: "10px 20px",
              border: "1px solid rgba(232,226,212,0.1)",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#e8e2d4";
              e.currentTarget.style.borderColor = "rgba(232,226,212,0.3)";
              e.currentTarget.style.background = "rgba(232,226,212,0.04)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(232,226,212,0.35)";
              e.currentTarget.style.borderColor = "rgba(232,226,212,0.1)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            Let's work together ↗
          </Link>
        </footer>
      </div>
    </>
  );
}