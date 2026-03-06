"use client";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      style={{
        padding:        "24px clamp(24px,4vw,48px)",
        borderTop:      "1px solid var(--border)",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        flexWrap:       "wrap",
        gap:            "12px",
      }}
    >
      <span
        style={{
          fontFamily:    "var(--font-sans)",
          fontSize:      "11px",
          letterSpacing: "0.12em",
          color:         "var(--muted)",
        }}
      >
        © {new Date().getFullYear()} Archana. All rights reserved.
      </span>

      <button
        onClick={scrollToTop}
        style={{
          fontFamily:    "var(--font-sans)",
          fontSize:      "11px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color:         "var(--muted)",
          background:    "none",
          border:        "none",
          cursor:        "none",
          transition:    "color 0.3s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--cream)")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--muted)")}
      >
        Back to top ↑
      </button>
    </footer>
  );
}
