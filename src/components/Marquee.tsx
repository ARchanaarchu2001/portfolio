"use client";

import type { MarqueeItem } from "@/types";

interface MarqueeProps {
  items: MarqueeItem[];
  /** "light" = dark bg, muted/cream text  |  "accent" = gold bg, dark text */
  variant?: "light" | "accent";
  reverse?: boolean;
  speed?: number; // seconds for one full cycle
}

export default function Marquee({
  items,
  variant = "light",
  reverse = false,
  speed = 22,
}: MarqueeProps) {
  const isAccent = variant === "accent";
  const doubled = [...items, ...items];

  const MUTED_TEXT = "rgba(240,236,224,0.45)"; // ✅ readable muted

  return (
    <div
      style={{
        position: "relative",
        zIndex: 10, // ✅ keep above CinematicBackground layers
        padding: "18px 0",
        overflow: "hidden",
        borderTop: isAccent ? "none" : "1px solid var(--border)",
        borderBottom: isAccent ? "none" : "1px solid var(--border)",

        // ✅ glass bar keeps text readable on any background image
        background: isAccent ? "var(--accent)" : "rgba(10,10,8,0.78)",
        backdropFilter: isAccent ? "none" : "blur(14px)",
        WebkitBackdropFilter: isAccent ? "none" : "blur(14px)",
      }}
    >
      <div
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          animation: `${reverse ? "marqueeReverse" : "marqueeScroll"} ${speed}s linear infinite`,
          willChange: "transform",
        }}
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: isAccent ? "28px" : "38px",
              padding: "0 18px",
              fontFamily: "var(--font-display)",
              fontSize: isAccent
                ? "clamp(18px,2.2vw,30px)"
                : "clamp(24px,3.4vw,48px)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: isAccent
                ? "var(--bg)"
                : item.dim
                ? MUTED_TEXT
                : "var(--cream)",
              whiteSpace: "nowrap",
              lineHeight: 1,
            }}
          >
            <span style={{ display: "inline-block", transform: "translateY(1px)" }}>
              {item.text}
            </span>

            <span
              aria-hidden="true"
              style={{
                display: "inline-block",
                width: isAccent ? "6px" : "8px",
                height: isAccent ? "6px" : "8px",
                borderRadius: "50%",
                background: isAccent ? "var(--bg)" : "var(--accent)",
                flexShrink: 0,
                boxShadow: isAccent ? "none" : "0 0 12px rgba(212,168,83,0.25)",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}