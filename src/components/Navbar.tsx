"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { NavLink } from "@/types";

interface NavbarProps {
  links: NavLink[];
  visible: boolean;
}

export default function Navbar({ links, visible }: NavbarProps) {
  const navRef          = useRef<HTMLElement>(null);
  const logoRef         = useRef<HTMLAnchorElement>(null);
  const linksRef        = useRef<(HTMLAnchorElement | null)[]>([]);
  const ctaRef          = useRef<HTMLAnchorElement>(null);
  const mobilePanelRef  = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [scrolled, setScrolled]     = useState(false);

  /* ── Scroll → add glass background ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Reveal after loader ── */
  useEffect(() => {
    if (!visible) return;

    const tl = gsap.timeline();

    // Nav container slides down
    tl.to(navRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
    })
    // Logo fades in
    .fromTo(logoRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" },
      "-=0.5"
    )
    // Nav links stagger in from top
    .fromTo(linksRef.current.filter(Boolean),
      { opacity: 0, y: -14 },
      { opacity: 0.45, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 },
      "-=0.5"
    )
    // CTA button slides in from right
    .fromTo(ctaRef.current,
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" },
      "-=0.4"
    );
  }, [visible]);

  /* ── ESC key close ── */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /* ── Lock scroll when menu open ── */
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menuOpen]);

  /* ── Animate mobile panel ── */
  useEffect(() => {
    const panel = mobilePanelRef.current;
    if (!panel) return;
    if (menuOpen) {
      gsap.fromTo(panel,
        { y: -16, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.38, ease: "power3.out" }
      );
    } else {
      gsap.to(panel, { opacity: 0, y: -8, scale: 0.97, duration: 0.22, ease: "power2.in" });
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        /* ── Nav base ── */
        #main-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          padding: 0 clamp(16px, 4vw, 48px);
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          opacity: 0;
          transform: translateY(-20px);
          transition:
            background 0.45s cubic-bezier(.4,0,.2,1),
            border-color 0.45s cubic-bezier(.4,0,.2,1),
            box-shadow 0.45s cubic-bezier(.4,0,.2,1),
            backdrop-filter 0.45s;
        }

        /* Glass background on scroll */
        #main-nav.scrolled {
          background: rgba(8, 8, 7, 0.82);
          border-bottom: 1px solid rgba(240,236,224,0.07);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 4px 40px rgba(0,0,0,0.35);
        }

        /* ── Logo ── */
        .nav-logo {
          font-family: var(--font-display);
          font-size: 21px;
          letter-spacing: 0.06em;
          color: var(--cream) !important;
          text-decoration: none;
          cursor: none;
          white-space: nowrap;
          opacity: 0;
          position: relative;
        }
        .nav-logo::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 1px;
          background: var(--accent);
          transition: width 0.4s cubic-bezier(.76,0,.24,1);
        }
        .nav-logo:hover::after { width: 100%; }

        /* ── Desktop links ── */
        .nav-links-list {
          display: flex;
          gap: 38px;
          list-style: none;
          margin: 0; padding: 0;
        }
        .nav-link {
          font-family: var(--font-sans);
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--cream) !important;
          text-decoration: none;
          cursor: none;
          opacity: 0.45;
          transition: opacity 0.3s;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0;
          width: 0; height: 1px;
          background: var(--accent);
          transition: width 0.35s cubic-bezier(.76,0,.24,1);
        }
        .nav-link:hover { opacity: 1 !important; }
        .nav-link:hover::after { width: 100%; }

        /* ── Desktop CTA ── */
        .nav-cta-btn {
          font-family: var(--font-sans);
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--cream) !important;
          padding: 10px 22px;
          border: 1px solid rgba(240,236,224,0.28);
          text-decoration: none;
          cursor: none;
          white-space: nowrap;
          position: relative;
          overflow: hidden;
          transition: color 0.3s, border-color 0.35s;
        }
        .nav-cta-btn::before {
          content: '';
          position: absolute; inset: 0;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(.76,0,.24,1);
          z-index: 0;
        }
        .nav-cta-btn:hover::before { transform: scaleX(1); }
        .nav-cta-btn:hover { color: #0a0a08 !important; border-color: var(--accent); }
        .nav-cta-btn span { position: relative; z-index: 1; }

        /* ── Hamburger button ── */
        .nav-mobile-btn {
          display: none;
          width: 44px; height: 44px;
          border-radius: 999px;
          border: 1px solid rgba(240,236,224,0.2);
          background: rgba(10,10,10,0.4);
          backdrop-filter: blur(8px);
          color: var(--cream);
          cursor: none;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 5px;
          padding: 0;
          transition: border-color 0.3s, background 0.3s;
        }
        .nav-mobile-btn:hover {
          border-color: rgba(240,236,224,0.55);
          background: rgba(240,236,224,0.08);
        }
        .ham-line {
          width: 18px; height: 1px;
          background: var(--cream);
          display: block;
          transition: transform 200ms ease, opacity 150ms ease;
          transform-origin: center;
        }

        /* ── Mobile panel ── */
        .mobile-panel {
          position: fixed;
          top: 76px;
          left: clamp(12px, 3vw, 24px);
          right: clamp(12px, 3vw, 24px);
          z-index: 100;
          border-radius: 18px;
          border: 1px solid rgba(240,236,224,0.12);
          background: rgba(8, 8, 7, 0.88);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          padding: 16px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.6);
        }
        .mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 14px;
          border-radius: 10px;
          text-decoration: none;
          color: var(--cream) !important;
          font-family: var(--font-sans);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-size: 13px;
          border: 1px solid rgba(240,236,224,0.07);
          background: rgba(240,236,224,0.03);
          transition: background 0.25s, border-color 0.25s;
          cursor: none;
        }
        .mobile-link:hover {
          background: rgba(240,236,224,0.07);
          border-color: rgba(240,236,224,0.16);
        }
        .mobile-cta {
          display: block;
          margin-top: 12px;
          text-align: center;
          font-family: var(--font-sans);
          font-size: 13px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #0a0a08 !important;
          padding: 13px 14px;
          border-radius: 12px;
          border: 1px solid var(--accent);
          text-decoration: none;
          background: var(--accent);
          font-weight: 600;
          cursor: none;
          transition: opacity 0.25s;
        }
        .mobile-cta:hover { opacity: 0.88; }

        /* ── Mobile overlay ── */
        .mobile-overlay {
          position: fixed; inset: 0;
          z-index: 99;
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }

        /* ── Responsive show/hide ── */
        @media (max-width: 860px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: inline-flex !important; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav
        id="main-nav"
        ref={navRef}
        className={scrolled ? "scrolled" : ""}
      >
        {/* Logo */}
        <a href="/" className="nav-logo" ref={logoRef}>
          ARCHANA
        </a>

        {/* Desktop links */}
        <ul className="nav-links-list nav-desktop">
          {links.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link"
                ref={(el) => { linksRef.current[i] = el; }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="nav-cta-btn nav-desktop"
          ref={ctaRef}
        >
          <span>Let&apos;s Talk ↗</span>
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="nav-mobile-btn"
          style={{ display: "none" }}
        >
          <span
            className="ham-line"
            style={{
              transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="ham-line"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="ham-line"
            style={{
              transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="mobile-overlay"
          role="presentation"
          onClick={closeMenu}
        />
      )}

      {/* Mobile panel */}
      <div
        ref={mobilePanelRef}
        className="mobile-panel"
        style={{
          pointerEvents: menuOpen ? "auto" : "none",
          opacity: 0,
          display: menuOpen ? "block" : "none",
        }}
      >
        <ul style={{ listStyle: "none", display: "grid", gap: 8, padding: 0, margin: 0 }}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="mobile-link" onClick={closeMenu}>
                {link.label}
                <span style={{ opacity: 0.45, fontSize: 14 }}>↗</span>
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="mobile-cta" onClick={closeMenu}>
          Let&apos;s Talk ↗
        </a>
      </div>
    </>
  );
}