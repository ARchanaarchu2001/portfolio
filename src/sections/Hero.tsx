"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import type { HeroData } from "@/types";
import { useBgScene } from "@/components/CinematicBackground"; // ✅ added

interface HeroProps {
  data: HeroData;
  visible: boolean;
  // ✅ bgScene prop — defaults to 0 (Hero is always first scene)
  bgScene?: number;
}

export default function Hero({ data, visible, bgScene = 0 }: HeroProps) {
  const sectionRef   = useRef<HTMLElement>(null);
  const imgWrapRef   = useRef<HTMLDivElement>(null);
  const imgInnerRef  = useRef<HTMLDivElement>(null);
  const title1Ref    = useRef<HTMLSpanElement>(null);
  const title2Ref    = useRef<HTMLSpanElement>(null);
  const subRef       = useRef<HTMLDivElement>(null);

  const shimmerRef   = useRef<HTMLDivElement>(null);
  const grainRef     = useRef<HTMLDivElement>(null);
  const glowRef      = useRef<HTMLDivElement>(null);
  const bracketTLRef = useRef<HTMLDivElement>(null);
  const bracketBRRef = useRef<HTMLDivElement>(null);
  const scanLineRef  = useRef<HTMLDivElement>(null);
  const imgCardRef   = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [isTiny,   setIsTiny]   = useState(false);
  const [isTouch,  setIsTouch]  = useState(false);

  // ✅ Registers this section as bg scene 0 for CinematicBackground
  useBgScene(bgScene, sectionRef);

  useEffect(() => {
    const update = () => {
      setIsMobile(window.matchMedia("(max-width: 860px)").matches);
      setIsTiny(window.matchMedia("(max-width: 380px)").matches);
      setIsTouch(
        "ontouchstart" in window ||
          navigator.maxTouchPoints > 0 ||
          window.matchMedia("(pointer: coarse)").matches
      );
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  // ── ENTRANCE ───────────────────────────────────────────────
  useEffect(() => {
    if (!visible) return;

    const tl = gsap.timeline({ delay: 0.1 });

    tl.to(imgWrapRef.current, {
      clipPath: "inset(0% 0 0 0)",
      duration: 1.4,
      ease: "power4.inOut",
    })
      .to(
        imgInnerRef.current,
        { scale: 1, duration: 1.6, ease: "power4.out" },
        "<"
      )
      .fromTo(
        shimmerRef.current,
        { x: "-100%", opacity: 1 },
        { x: "200%", duration: 1.1, ease: "power2.inOut" },
        "-=0.3"
      )
      .fromTo(
        scanLineRef.current,
        { y: "0%", opacity: 0.7 },
        { y: "100%", duration: 1.0, opacity: 0, ease: "power1.inOut" },
        "-=0.8"
      )
      .fromTo(
        [bracketTLRef.current, bracketBRRef.current],
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(2)" },
        "-=0.5"
      )
      .fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
        "-=1.0"
      )
      .to(title1Ref.current, { y: "0%", duration: 1.2, ease: "power4.out" }, "-=1.0")
      .to(title2Ref.current, { y: "0%", duration: 1.2, ease: "power4.out" }, "-=1.0")
      .to(subRef.current, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, "-=0.7")
      .add(() => startBreathing());
  }, [visible]);

  function startBreathing() {
    gsap.to(imgInnerRef.current, {
      scale: 1.04,
      duration: 4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    gsap.to(glowRef.current, {
      opacity: 0.6,
      scale: 1.08,
      duration: 3.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }

  // ── PARALLAX (desktop only) ────────────────────────────────
  useEffect(() => {
    if (isMobile) return;
    const onScroll = () => {
      const y = window.scrollY;
      if (imgCardRef.current) {
        imgCardRef.current.style.transform = `translateY(calc(-50% + ${y * 0.08}px))`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobile]);

  // ── TILT (disable on touch/mobile) ─────────────────────────
  useEffect(() => {
    const card = imgCardRef.current;
    if (!card) return;
    if (isTouch || isMobile) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);

      gsap.to(card, {
        rotateY: dx * 8,
        rotateX: -dy * 8,
        duration: 0.5,
        ease: "power2.out",
        transformPerspective: 800,
      });
    };

    const onLeave = () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.9,
        ease: "elastic.out(1, 0.5)",
      });
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch, isMobile]);

  // ── RESPONSIVE LAYOUT VALUES ────────────────────────────────
  const navSafeTop = isMobile ? 78 : 0;
  const cardW      = isTiny ? "88vw" : isMobile ? "76vw" : "clamp(160px, 20vw, 320px)";
  const cardMaxH   = isTiny ? "38svh" : isMobile ? "44svh" : "calc(100svh - 180px)";

  const cardTop       = isTiny ? `calc(${navSafeTop}px + 14px)` : isMobile ? "16%" : "50%";
  const cardRight     = isMobile ? "50%" : "clamp(24px, 5vw, 60px)";
  const cardTransform = isMobile ? "translate(50%, 0)" : "translateY(-50%)";

  const titlePushDown = isTiny
    ? `calc(${navSafeTop}px + ${cardMaxH} + 26px)`
    : isMobile
    ? `calc(${cardMaxH} + 22px)`
    : "0px";

  return (
    <section
      id="hero"
      ref={sectionRef}                    // ✅ ref needed for useBgScene
      style={{
        position: "relative",
        zIndex: 5,                        // ✅ above CinematicBackground (zIndex 0)
        background: "transparent",        // ✅ let cinematic bg show through
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: `clamp(${navSafeTop}px, 6vh, ${navSafeTop + 10}px) clamp(16px, 4vw, 48px) clamp(28px, 5vh, 72px)`,
        overflow: "hidden",
      }}
    >
      {/* Mobile eyebrow (top row) */}
      {isMobile && (
        <div
          style={{
            position: "absolute",
            top: `calc(${navSafeTop}px + 10px)`,
            left: "clamp(16px, 4vw, 48px)",
            right: "clamp(16px, 4vw, 48px)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            pointerEvents: "none",
            zIndex: 5,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--muted)",
              opacity: 0.9,
              maxWidth: "42%",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {data.location}
          </span>

          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--accent)",
              boxShadow: "0 0 10px var(--accent)",
              animation: "statusPulse 2.2s ease infinite",
              flex: "0 0 auto",
            }}
          />

          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--muted)",
              opacity: 0.9,
              textAlign: "right",
              maxWidth: "42%",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {data.role}
          </span>
        </div>
      )}

      {/* Glow */}
      <div
        ref={glowRef}
        style={{
          position: "absolute",
          top: cardTop,
          right: cardRight,
          transform: cardTransform,
          width: cardW,
          maxHeight: cardMaxH,
          aspectRatio: "3/4",
          background: `radial-gradient(ellipse at 50% 40%,
                         rgba(212,168,83,0.18) 0%,
                         rgba(212,168,83,0.06) 45%,
                         transparent 72%)`,
          filter: "blur(32px)",
          pointerEvents: "none",
          opacity: 0,
          willChange: "opacity, transform",
          zIndex: 0,
        }}
      />

      {/* Card */}
      <div
        ref={imgCardRef}
        style={{
          position: "absolute",
          top: cardTop,
          right: cardRight,
          transform: cardTransform,
          width: cardW,
          maxHeight: cardMaxH,
          aspectRatio: "3/4",
          zIndex: 1,
          willChange: "transform",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          ref={imgWrapRef}
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            overflow: "hidden",
            clipPath: "inset(100% 0 0 0)",
            willChange: "clip-path",
            borderRadius: "2px",
          }}
        >
          <div
            ref={imgInnerRef}
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              transform: "scale(1.15)",
              willChange: "transform",
            }}
          >
            <Image
              src={data.imageSrc}
              alt={data.imageAlt}
              fill
              priority
              style={{ objectFit: "cover", objectPosition: "center top" }}
              sizes="(max-width: 380px) 88vw, (max-width:860px) 76vw, 26vw"
            />

            <div
              ref={grainRef}
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
                opacity: 0.06,
                mixBlendMode: "overlay",
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(10,10,8,0.55) 0%, rgba(10,10,8,0.1) 40%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <div
              ref={scanLineRef}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background:
                  "linear-gradient(to right, transparent, rgba(212,168,83,0.6), transparent)",
                pointerEvents: "none",
                opacity: 0,
                willChange: "transform, opacity",
              }}
            />

            <div
              ref={shimmerRef}
              style={{
                position: "absolute",
                inset: 0,
                width: "60%",
                background:
                  "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)",
                transform: "translateX(-100%)",
                pointerEvents: "none",
                willChange: "transform",
              }}
            />
          </div>

          <span
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              fontFamily: "var(--font-sans)",
              fontSize: 9,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(240,236,224,0.35)",
              zIndex: 2,
            }}
          >
            portfolio.2025
          </span>

          <span
            style={{
              position: "absolute",
              bottom: 14,
              right: 14,
              fontFamily: "var(--font-sans)",
              fontSize: 9,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--accent)",
              zIndex: 2,
            }}
          >
            {data.availableTag}
          </span>

          <div
            style={{
              position: "absolute",
              inset: 1,
              border: "1px solid rgba(240,236,224,0.07)",
              pointerEvents: "none",
              zIndex: 3,
            }}
          />
        </div>

        <div
          ref={bracketTLRef}
          style={{
            position: "absolute",
            top: -8, left: -8,
            width: 22, height: 22,
            borderTop: "2px solid var(--accent)",
            borderLeft: "2px solid var(--accent)",
            opacity: 0,
            zIndex: 4,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -8, right: -8,
            width: 22, height: 22,
            borderTop: "2px solid rgba(212,168,83,0.4)",
            borderRight: "2px solid rgba(212,168,83,0.4)",
            zIndex: 4,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -8, left: -8,
            width: 22, height: 22,
            borderBottom: "2px solid rgba(212,168,83,0.4)",
            borderLeft: "2px solid rgba(212,168,83,0.4)",
            zIndex: 4,
          }}
        />
        <div
          ref={bracketBRRef}
          style={{
            position: "absolute",
            bottom: -8, right: -8,
            width: 22, height: 22,
            borderBottom: "2px solid var(--accent)",
            borderRight: "2px solid var(--accent)",
            opacity: 0,
            zIndex: 4,
          }}
        />
      </div>

      {/* TITLE BLOCK */}
      <div
        style={{
          marginTop: isMobile ? titlePushDown : 0,
          textAlign: isMobile ? "center" : "left",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ overflow: "hidden", lineHeight: 0.88 }}>
          <span
            ref={title1Ref}
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: isTiny
                ? "clamp(40px, 17vw, 96px)"
                : "clamp(46px, 12vw, 170px)",
              letterSpacing: "-0.01em",
              lineHeight: "0.88",
              color: "var(--cream)",
              transform: "translateY(110%)",
              willChange: "transform",
            }}
          >
            {data.titleLine1}
          </span>
        </div>

        <div style={{ overflow: "hidden", lineHeight: 0.88 }}>
          <span
            ref={title2Ref}
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: isTiny
                ? "clamp(40px, 17vw, 96px)"
                : "clamp(46px, 12vw, 170px)",
              letterSpacing: "-0.01em",
              lineHeight: "0.88",
              color: "transparent",
              WebkitTextStroke: isTiny
                ? "1px rgba(240,236,224,0.22)"
                : "1.5px rgba(240,236,224,0.2)",
              transform: "translateY(110%)",
              willChange: "transform",
            }}
          >
            {data.titleLine2}
          </span>
        </div>

        <div
          ref={subRef}
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "center" : "flex-end",
            justifyContent: "space-between",
            gap: isMobile ? 16 : 0,
            marginTop: isMobile ? 16 : 32,
            paddingTop: 24,
            borderTop: "1px solid var(--border)",
            opacity: 0,
            transform: "translateY(10px)",
            textAlign: isMobile ? "center" : "left",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(13px, 3.4vw, 17px)",
              lineHeight: "1.6",
              color: "rgba(240,236,224,0.5)",
              maxWidth: isMobile ? "34ch" : "380px",
              margin: 0,
            }}
          >
            I build{" "}
            <strong style={{ color: "var(--cream)" }}>
              scalable, high-performance web apps
            </strong>{" "}
            —<br />
            with React, Next.js, Node.js, and MongoDB.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                border: "1px solid var(--muted)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                animation: "arrowBounce 2s ease-in-out infinite",
              }}
            >
              ↓
            </div>
            Scroll to explore
          </div>
        </div>
      </div>
    </section>
  );
}