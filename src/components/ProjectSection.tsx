<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Projects — Portfolio</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet"/>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black:   #000000;
    --card-bg: #0a0a0a;
    --border:  #1a1a1a;
    --white:   #f5f2ec;
    --muted:   rgba(245,242,236,0.38);
    --accent:  #c9a84c;
    --glow1:   #1a0030;
    --glow2:   #000428;
    --glow3:   #0d002a;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--black);
    color: var(--white);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  /* ─── SECTION WRAPPER ─── */
  .projects-section {
    position: relative;
    padding: clamp(80px, 12vh, 140px) clamp(20px, 5vw, 80px) clamp(80px, 12vh, 140px);
    overflow: hidden;
  }

  /* ─── ATMOSPHERIC BACKGROUND ─── */
  .bg-canvas {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }

  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    animation: drift 18s ease-in-out infinite alternate;
  }
  .blob-1 {
    width: 700px; height: 500px;
    left: -15%; top: -10%;
    background: radial-gradient(ellipse, rgba(26,0,48,0.85) 0%, transparent 70%);
    animation-duration: 20s;
  }
  .blob-2 {
    width: 600px; height: 600px;
    right: -10%; top: 20%;
    background: radial-gradient(ellipse, rgba(0,4,40,0.9) 0%, transparent 70%);
    animation-duration: 16s;
    animation-delay: -5s;
  }
  .blob-3 {
    width: 500px; height: 400px;
    left: 30%; bottom: -5%;
    background: radial-gradient(ellipse, rgba(13,0,42,0.75) 0%, transparent 70%);
    animation-duration: 22s;
    animation-delay: -10s;
  }
  .blob-4 {
    width: 350px; height: 350px;
    left: 50%; top: 40%;
    background: radial-gradient(ellipse, rgba(30,0,60,0.4) 0%, transparent 65%);
    animation-duration: 14s;
    animation-delay: -3s;
  }

  @keyframes drift {
    0%   { transform: translate(0, 0) scale(1); }
    33%  { transform: translate(30px, -20px) scale(1.04); }
    66%  { transform: translate(-20px, 15px) scale(0.97); }
    100% { transform: translate(15px, 30px) scale(1.02); }
  }

  /* Dot grid overlay */
  .dot-grid {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 32px 32px;
    z-index: 1;
  }

  /* ─── CONTENT WRAPPER ─── */
  .content {
    position: relative;
    z-index: 2;
  }

  /* ─── HEADING ─── */
  .heading-block {
    margin-bottom: clamp(48px, 7vh, 80px);
    max-width: 820px;
  }

  .heading-eyebrow {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .heading-eyebrow::after {
    content: '';
    display: block;
    width: 40px;
    height: 1px;
    background: var(--accent);
    opacity: 0.5;
  }

  .heading-main {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(46px, 7.5vw, 110px);
    line-height: 0.92;
    letter-spacing: -0.01em;
    color: var(--white);
  }

  .heading-main em {
    font-family: 'DM Serif Display', serif;
    font-style: italic;
    font-size: clamp(50px, 8vw, 118px);
    color: transparent;
    -webkit-text-stroke: 1px rgba(245,242,236,0.55);
    letter-spacing: -0.02em;
  }

  .heading-main .accent-word {
    color: var(--accent);
  }

  /* ─── GRID ─── */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
  }

  @media (max-width: 900px) {
    .projects-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 560px) {
    .projects-grid { grid-template-columns: 1fr; }
  }

  /* ─── CARD ─── */
  .project-card {
    position: relative;
    border-radius: 14px;
    overflow: hidden;
    background: var(--card-bg);
    border: 1px solid var(--border);
    cursor: pointer;
    aspect-ratio: 4/3;
    transition: transform 0.5s cubic-bezier(0.23,1,0.32,1),
                box-shadow 0.5s cubic-bezier(0.23,1,0.32,1),
                border-color 0.4s ease;
  }

  .project-card:hover {
    transform: translateY(-6px) scale(1.015);
    border-color: rgba(201,168,76,0.3);
    box-shadow:
      0 24px 60px rgba(0,0,0,0.7),
      0 0 0 1px rgba(201,168,76,0.12),
      inset 0 1px 0 rgba(255,255,255,0.04);
  }

  /* Featured card — spans 2 cols */
  .project-card.featured {
    grid-column: span 2;
    aspect-ratio: 16/9;
  }
  @media (max-width: 900px) {
    .project-card.featured { grid-column: span 2; }
  }
  @media (max-width: 560px) {
    .project-card.featured { grid-column: span 1; aspect-ratio: 4/3; }
  }

  /* ─── IFRAME ─── */
  .card-iframe-wrap {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  .card-iframe-wrap iframe {
    position: absolute;
    top: 0; left: 0;
    width: 200%;
    height: 200%;
    transform: scale(0.5);
    transform-origin: top left;
    pointer-events: none;
    border: none;
    background: #0a0a0a;
  }

  /* Fallback art shown if iframe fails / loading */
  .card-fallback {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--card-bg);
    z-index: 1;
    transition: opacity 0.4s;
  }
  .card-fallback.hidden { opacity: 0; pointer-events: none; }

  .fallback-glyph {
    font-size: clamp(40px, 6vw, 64px);
    opacity: 0.12;
    filter: grayscale(1);
    user-select: none;
  }

  /* ─── OVERLAYS ─── */
  /* Permanent dark vignette */
  .card-vignette {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 35%, transparent 55%, rgba(0,0,0,0.92) 100%),
      linear-gradient(to right, rgba(0,0,0,0.12) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.12) 100%);
    pointer-events: none;
    z-index: 3;
  }

  /* Hover sheen */
  .card-sheen {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.07) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.5s ease;
    pointer-events: none;
    z-index: 4;
  }
  .project-card:hover .card-sheen { opacity: 1; }

  /* ─── CARD INFO ─── */
  .card-info {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 16px 20px 20px;
    z-index: 5;
    display: flex;
    flex-direction: column;
    gap: 8px;
    transform: translateY(6px);
    transition: transform 0.45s cubic-bezier(0.23,1,0.32,1);
  }
  .project-card:hover .card-info { transform: translateY(0); }

  .card-number {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    letter-spacing: 0.25em;
    color: var(--accent);
    opacity: 0.8;
  }

  .card-name {
    font-family: 'DM Sans', sans-serif;
    font-size: clamp(14px, 1.4vw, 18px);
    font-weight: 600;
    color: var(--white);
    line-height: 1.2;
    letter-spacing: -0.01em;
  }

  .card-tags {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    opacity: 0;
    transform: translateY(4px);
    transition: opacity 0.35s 0.05s ease, transform 0.35s 0.05s ease;
  }
  .project-card:hover .card-tags { opacity: 1; transform: translateY(0); }

  .card-tag {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(245,242,236,0.5);
    border: 1px solid rgba(245,242,236,0.14);
    padding: 3px 9px;
    background: rgba(0,0,0,0.45);
    backdrop-filter: blur(6px);
  }

  /* Arrow badge */
  .card-arrow {
    position: absolute;
    top: 16px; right: 16px;
    width: 34px; height: 34px;
    border: 1px solid rgba(255,255,255,0.12);
    background: rgba(0,0,0,0.5);
    backdrop-filter: blur(8px);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
    color: var(--white);
    opacity: 0;
    transform: translate(4px, -4px) rotate(-45deg);
    transition: opacity 0.35s ease, transform 0.4s cubic-bezier(0.23,1,0.32,1), background 0.3s, border-color 0.3s;
    z-index: 6;
  }
  .project-card:hover .card-arrow {
    opacity: 1;
    transform: translate(0, 0) rotate(0deg);
    background: rgba(201,168,76,0.18);
    border-color: rgba(201,168,76,0.4);
  }

  /* Clickable overlay */
  .card-link {
    position: absolute;
    inset: 0;
    z-index: 7;
    cursor: pointer;
    text-decoration: none;
  }

  /* ─── BOTTOM STRIP ─── */
  .bottom-strip {
    margin-top: clamp(40px, 6vh, 64px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid var(--border);
    padding-top: 24px;
  }

  .strip-count {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(28px, 3.5vw, 48px);
    color: rgba(245,242,236,0.06);
    letter-spacing: 0.04em;
  }

  .strip-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* ─── ENTRANCE ANIMATIONS ─── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .anim-heading { animation: fadeUp 0.9s cubic-bezier(0.23,1,0.32,1) both; }
  .anim-card    { animation: fadeUp 0.7s cubic-bezier(0.23,1,0.32,1) both; }

  /* Stagger via JS-set delays */
</style>
</head>
<body>

<section class="projects-section" id="work">

  <!-- Atmospheric background -->
  <div class="bg-canvas">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>
    <div class="blob blob-4"></div>
    <div class="dot-grid"></div>
  </div>

  <div class="content">

    <!-- Heading -->
    <div class="heading-block anim-heading">
      <div class="heading-eyebrow">Selected Work</div>
      <h2 class="heading-main">
        CREATING <em>unique</em><br>
        <span class="accent-word">experiences</span> THAT<br>
        SPEAK FOR THEMSELVES
      </h2>
    </div>

    <!-- Grid -->
    <div class="projects-grid" id="projectsGrid"></div>

    <!-- Bottom strip -->
    <div class="bottom-strip">
      <div class="strip-count" id="projectCount">04</div>
      <div class="strip-label">Selected Works &nbsp;/&nbsp; 2024–2025</div>
    </div>

  </div>
</section>

<script>
const PROJECTS = [
  {
    id:       "ecommerce-collab",
    number:   "01",
    name:     "E-commerce Platform",
    tags:     ["React", "Express.js", "Node.js", "MongoDB"],
    href:     "https://bellaluxurycloset.com/",
    featured: true,
    emoji:    "🛍️",
  },
  {
    id:      "devtinder",
    number:  "02",
    name:    "DevTinder — Developer Matchmaking",
    tags:    ["React", "Node.js", "JWT", "REST APIs"],
    href:    "https://github.com/ARchanaarchu2001/devtinder",
    emoji:   "💻",
  },
  {
    id:      "telestation",
    number:  "03",
    name:    "Telestation Business Website",
    tags:    ["MongoDB", "React", "Tailwind", "Responsive"],
    href:    "https://www.tspl-corp.com/",
    emoji:   "🏢",
  },
  {
    id:      "halaa-saudia",
    number:  "04",
    name:    "HALAA Saudia — Business Services",
    tags:    ["Next.js", "i18n", "Tailwind", "Responsive"],
    href:    "https://halaasaudia.com/",
    emoji:   "🌐",
  },
];

const grid = document.getElementById('projectsGrid');
document.getElementById('projectCount').textContent =
  String(PROJECTS.length).padStart(2, '0');

PROJECTS.forEach((p, i) => {
  const card = document.createElement('div');
  card.className = 'project-card anim-card' + (p.featured ? ' featured' : '');
  card.style.animationDelay = `${0.1 + i * 0.09}s`;

  // Check if it's a GitHub link (no iframe preview)
  const isGithub = p.href.includes('github.com');
  const iframeHTML = isGithub ? '' : `
    <div class="card-iframe-wrap">
      <iframe
        src="${p.href}"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        title="${p.name} preview"
        onload="this.closest('.project-card').querySelector('.card-fallback').classList.add('hidden')"
        onerror="this.parentElement.style.display='none'"
      ></iframe>
    </div>`;

  card.innerHTML = `
    ${iframeHTML}
    <div class="card-fallback${isGithub ? '' : ''}">
      <div class="fallback-glyph">${p.emoji}</div>
    </div>
    <div class="card-vignette"></div>
    <div class="card-sheen"></div>
    <div class="card-info">
      <div class="card-number">${p.number}</div>
      <div class="card-name">${p.name}</div>
      <div class="card-tags">
        ${p.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
      </div>
    </div>
    <div class="card-arrow">↗</div>
    <a class="card-link" href="${p.href}" target="_blank" rel="noopener noreferrer" aria-label="Open ${p.name}"></a>
  `;

  grid.appendChild(card);
});

// Intersection Observer for entrance animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.anim-card, .anim-heading').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});
</script>
</body>
</html>