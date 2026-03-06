"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
import type { ContactData } from "@/types";

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  data: ContactData;
  bgScene?: number | string;
  resumeHref?: string;
}

export default function Contact({
  data,
  bgScene,
  resumeHref = "/resume.pdf",
}: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLAnchorElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const fieldsRef = useRef<(HTMLDivElement | null)[]>([]);
  const btnRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"" | "success" | "error">("");

  const email = data?.email ?? "";
  const socials = data?.socials ?? [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        labelRef.current,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: labelRef.current, start: "top 88%" },
        }
      );

      const titleEl = titleRef.current;
      if (titleEl) {
        const lines = titleEl.querySelectorAll<HTMLElement>(".ct-line");
        lines.forEach((line, i) => {
          const inner = line.querySelector<HTMLElement>(".ct-line-inner");
          if (!inner) return;
          gsap.fromTo(
            inner,
            { yPercent: 105, rotate: 2, opacity: 0 },
            {
              yPercent: 0,
              rotate: 0,
              opacity: 1,
              duration: 1.1,
              ease: "expo.out",
              delay: i * 0.11,
              scrollTrigger: { trigger: titleEl, start: "top 86%" },
            }
          );
        });
      }

      gsap.fromTo(
        subRef.current,
        { clipPath: "inset(0 0 100% 0)", y: 16, opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: "expo.out",
          scrollTrigger: { trigger: subRef.current, start: "top 88%" },
        }
      );

      gsap.fromTo(
        metaRef.current?.children ?? [],
        { x: 40, opacity: 0, filter: "blur(4px)" },
        {
          x: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: metaRef.current, start: "top 88%" },
        }
      );

      gsap.fromTo(
        resumeRef.current,
        { scale: 0.8, opacity: 0, y: 12 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "back.out(1.8)",
          scrollTrigger: { trigger: resumeRef.current, start: "top 90%" },
        }
      );

      gsap.fromTo(
        cardRef.current,
        { x: 60, opacity: 0, filter: "blur(10px)" },
        {
          x: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: { trigger: cardRef.current, start: "top 84%" },
        }
      );

      const validFields = fieldsRef.current.filter(Boolean);
      gsap.fromTo(
        validFields,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: cardRef.current, start: "top 78%" },
        }
      );

      gsap.fromTo(
        btnRef.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: btnRef.current, start: "top 92%" },
        }
      );

      gsap.to(cardRef.current, {
        backgroundPosition: "200% center",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("");

    if (!formRef.current) return;

    try {
      setIsSending(true);

      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""
      );

      setStatus("success");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <style>{`
        .ct-wrap {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(32px, 5vw, 72px);
          align-items: start;
        }

        .ct-label {
          font-family: var(--font-sans);
          font-size: 10px;
          letter-spacing: .28em;
          text-transform: uppercase;
          color: rgba(240,236,224,0.32);
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 28px;
        }
        .ct-label::before {
          content: "";
          width: 26px;
          height: 1px;
          background: var(--accent);
          display: block;
        }

        .ct-line {
          display: block;
          overflow: hidden;
          line-height: .92;
        }
        .ct-line-inner {
          display: block;
          will-change: transform;
        }

        .ct-title {
          font-family: var(--font-display);
          font-size: clamp(56px, 7.5vw, 116px);
          line-height: .9;
          letter-spacing: -0.025em;
          color: var(--cream);
          margin: 0 0 20px;
        }

        .ct-sub {
          font-family: var(--font-sans);
          font-size: clamp(14px, 1.15vw, 16px);
          line-height: 1.8;
          color: rgba(240,236,224,0.45);
          max-width: 52ch;
          margin-bottom: 28px;
        }

        .ct-meta {
          border-top: 1px solid var(--border);
          padding-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 28px;
        }
        .ct-link-row {
          display: flex;
          gap: 14px;
          align-items: baseline;
          flex-wrap: wrap;
        }
        .ct-k {
          font-family: monospace;
          font-size: 9px;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: rgba(240,236,224,0.20);
          min-width: 80px;
        }
        .ct-v a {
          color: rgba(var(--accent-rgb, 212,168,83),0.85);
          text-decoration: none;
          border-bottom: 1px solid rgba(var(--accent-rgb, 212,168,83),0.22);
          padding-bottom: 2px;
          font-family: var(--font-sans);
          font-size: 14px;
          letter-spacing: .02em;
          transition: color .25s, border-color .25s;
        }
        .ct-v a:hover {
          color: var(--cream);
          border-bottom-color: rgba(240,236,224,0.4);
        }

        .ct-chips {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .ct-chip {
          font-family: monospace;
          font-size: 10px;
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid rgba(212,168,83,0.22);
          background: rgba(212,168,83,0.06);
          color: rgba(212,168,83,0.72);
          letter-spacing: .06em;
          text-decoration: none;
          cursor: none;
          transition: all .25s;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .ct-chip:hover {
          background: rgba(212,168,83,0.14);
          border-color: rgba(212,168,83,0.55);
          color: var(--cream);
          transform: translateY(-2px);
        }

        .ct-resume-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 22px;
          border: 1px solid rgba(240,236,224,0.18);
          background: rgba(240,236,224,0.04);
          color: var(--cream);
          font-family: var(--font-sans);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: .14em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: none;
          position: relative;
          overflow: hidden;
          transition: border-color .35s, color .35s;
        }
        .ct-resume-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .45s cubic-bezier(.76,0,.24,1);
          z-index: 0;
        }
        .ct-resume-btn:hover::before { transform: scaleX(1); }
        .ct-resume-btn:hover { color: #0a0a08; border-color: var(--accent); }
        .ct-resume-btn span,
        .ct-resume-btn svg { position: relative; z-index: 1; transition: transform .35s; }
        .ct-resume-btn:hover svg { transform: translateY(3px); }
        .ct-resume-btn .icon-dl {
          width: 16px;
          height: 16px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
          flex-shrink: 0;
        }

        .ct-card {
          border: 1px solid var(--border);
          background: rgba(10,10,8,0.82);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          position: relative;
          overflow: hidden;
        }
        .ct-card::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(800px 480px at 15% 10%, rgba(212,168,83,0.09), transparent 55%),
            linear-gradient(to bottom, rgba(240,236,224,0.03), transparent 40%);
        }

        .ct-corners > i {
          position: absolute;
          width: 13px;
          height: 13px;
          pointer-events: none;
        }
        .ct-corners > i:nth-child(1){ top:0; left:0; border-top:1px solid rgba(212,168,83,0.45); border-left:1px solid rgba(212,168,83,0.45); }
        .ct-corners > i:nth-child(2){ top:0; right:0; border-top:1px solid rgba(212,168,83,0.45); border-right:1px solid rgba(212,168,83,0.45); }
        .ct-corners > i:nth-child(3){ bottom:0; left:0; border-bottom:1px solid rgba(212,168,83,0.45); border-left:1px solid rgba(212,168,83,0.45); }
        .ct-corners > i:nth-child(4){ bottom:0; right:0; border-bottom:1px solid rgba(212,168,83,0.45); border-right:1px solid rgba(212,168,83,0.45); }

        .ct-card-header {
          padding: 14px clamp(18px, 2.5vw, 28px);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .ct-card-title {
          font-family: monospace;
          font-size: 9px;
          letter-spacing: .24em;
          text-transform: uppercase;
          color: rgba(240,236,224,0.25);
        }
        .ct-card-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 8px rgba(212,168,83,0.5);
          animation: ctPulse 2.5s ease-in-out infinite;
        }
        @keyframes ctPulse {
          0%,100% { box-shadow: 0 0 6px rgba(212,168,83,0.45); }
          50% { box-shadow: 0 0 16px rgba(212,168,83,0.8); }
        }

        .ct-form {
          padding: clamp(20px, 2.5vw, 28px);
          position: relative;
          z-index: 2;
        }

        .ct-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 14px;
        }
        .ct-field label {
          font-family: monospace;
          font-size: 9px;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: rgba(240,236,224,0.22);
        }
        .ct-field input,
        .ct-field textarea {
          font-family: var(--font-sans);
          font-size: 14px;
          color: rgba(240,236,224,0.72);
          background: rgba(17,17,16,0.55);
          border: 1px solid var(--border);
          outline: none;
          padding: 12px 14px;
          border-radius: 0;
          transition: border-color .3s, background .3s, box-shadow .3s;
          caret-color: var(--accent);
        }
        .ct-field textarea {
          min-height: 118px;
          resize: vertical;
        }
        .ct-field input:focus,
        .ct-field textarea:focus {
          border-color: rgba(212,168,83,0.5);
          background: rgba(17,17,16,0.75);
          box-shadow: 0 0 0 3px rgba(212,168,83,0.06);
        }
        .ct-field input::placeholder,
        .ct-field textarea::placeholder {
          color: rgba(240,236,224,0.2);
        }

        .ct-submit-row {
          margin-top: 16px;
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .ct-btn {
          appearance: none;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(212,168,83,0.28);
          background: rgba(212,168,83,0.08);
          color: var(--cream);
          font-family: monospace;
          font-size: 10px;
          letter-spacing: .24em;
          text-transform: uppercase;
          padding: 13px 20px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: color .3s, border-color .3s, opacity .3s;
        }
        .ct-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .ct-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .45s cubic-bezier(.76,0,.24,1);
          z-index: 0;
        }
        .ct-btn:hover::before { transform: scaleX(1); }
        .ct-btn:hover { color: #0a0a08; border-color: var(--accent); }
        .ct-btn span { position: relative; z-index: 1; }
        .ct-btn .arrow { display: inline-block; transition: transform .35s; }
        .ct-btn:hover .arrow { transform: translate(3px,-3px); }

        .ct-note {
          font-family: var(--font-sans);
          font-size: 11px;
          color: rgba(240,236,224,0.2);
          line-height: 1.5;
        }

        .ct-status {
          margin-top: 14px;
          font-family: var(--font-sans);
          font-size: 13px;
          line-height: 1.6;
        }
        .ct-status.success {
          color: #9ee6b3;
        }
        .ct-status.error {
          color: #ff9b9b;
        }

        @media (max-width: 900px) {
          .ct-wrap { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .ct-chips { gap: 6px; }
        }
      `}</style>

      <section
        id="contact"
        ref={sectionRef}
        {...(bgScene !== undefined ? { "data-bg-scene": bgScene } : {})}
        style={{
          position: "relative",
          zIndex: 5,
          padding: "clamp(90px,12vh,170px) clamp(20px,4vw,52px)",
          background: "transparent",
        }}
      >
        <div className="ct-wrap">
          <div>
            <div className="ct-label" ref={labelRef}>Contact</div>

            <h2 className="ct-title" ref={titleRef}>
              <span className="ct-line">
                <span className="ct-line-inner">Let&apos;s build</span>
              </span>
              <span className="ct-line">
                <span className="ct-line-inner">something</span>
              </span>
              <span className="ct-line">
                <span
                  className="ct-line-inner"
                  style={{ color: "var(--accent)" }}
                >
                  great.
                </span>
              </span>
            </h2>

            <p className="ct-sub" ref={subRef}>
              Want a production-ready website, a scalable full-stack feature, or a
              clean UI with smooth motion? Send a message — I usually reply fast.
            </p>

            <div className="ct-meta" ref={metaRef}>
              <div className="ct-link-row">
                <div className="ct-k">Email</div>
                <div className="ct-v">
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </div>

              <div className="ct-link-row">
                <div className="ct-k">Social</div>
                <div style={{ flex: 1 }}>
                  <div className="ct-chips">
                    {socials.map((s) => (
                      <a
                        key={s.href}
                        className="ct-chip"
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {s.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* <a
              ref={resumeRef}
              href={resumeHref}
              download
              className="ct-resume-btn"
            >
              <svg className="icon-dl" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v13M7 11l5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
              <span>Download Resume</span>
            </a> */}
          </div>

          <div className="ct-card" ref={cardRef}>
            <div className="ct-corners">
              <i />
              <i />
              <i />
              <i />
            </div>

            <div className="ct-card-header">
              <span className="ct-card-title">Send a message</span>
              <span className="ct-card-dot" aria-hidden="true" />
            </div>

            <form ref={formRef} className="ct-form" onSubmit={handleSubmit}>
              <input type="hidden" name="to_email" value={email} />

              <div
                ref={(el) => {
                  fieldsRef.current[0] = el;
                }}
                className="ct-field"
              >
                <label htmlFor="ct-name">Name</label>
                <input
                  id="ct-name"
                  name="from_name"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div
                ref={(el) => {
                  fieldsRef.current[1] = el;
                }}
                className="ct-field"
              >
                <label htmlFor="ct-email">Email</label>
                <input
                  id="ct-email"
                  name="from_email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div
                ref={(el) => {
                  fieldsRef.current[2] = el;
                }}
                className="ct-field"
              >
                <label htmlFor="ct-message">Message</label>
                <textarea
                  id="ct-message"
                  name="message"
                  placeholder="Tell me about your project — scope, timeline, goals…"
                  required
                />
              </div>

              <div
                ref={(el) => {
                  fieldsRef.current[3] = el;
                }}
                className="ct-submit-row"
              >
                <button
                  className="ct-btn"
                  type="submit"
                  ref={btnRef}
                  disabled={isSending}
                >
                  <span>{isSending ? "Sending..." : "Send message"}</span>
                  <span className="arrow">↗</span>
                </button>

               
              </div>

              {status === "success" && (
                <p className="ct-status success">
                  Message sent successfully. I&apos;ll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p className="ct-status error">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}