"use client";

import { useState, useCallback } from "react";
import {
  NAV_LINKS,
  HERO_DATA,
  MARQUEE_ITEMS,
  ABOUT_DATA,
  PROJECTS,
  CONTACT_DATA,
  HOME_PROJECTS,
} from "@/lib/data";
import Cursor from "@/components/Cursor";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CinematicBackground from "@/components/CinematicBackground";
// import { Contact } from "@/components/Contact";
// import { Footer } from "@/components/Footer";

/*
  ── Page-level background images ──────────────────────────────
  One image per section scene.

  Scene mapping:
    0 → Hero
    1 → About
    2 → Work
    3 → Contact / Footer
*/
const PAGE_BG_IMAGES = [
  // Hero — dark moody coding setup, single monitor glow in the dark
  "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=1920&q=85&auto=format&fit=crop",
  // About — close-up keyboard with bokeh, warm amber desk light
  "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=1920&q=85&auto=format&fit=crop",
  // Work — dual monitors showing code, dark room blue/amber glow
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=85&auto=format&fit=crop",
  // Contact — minimal dark desk, notebook + laptop, moody side light
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&q=85&auto=format&fit=crop",
];

export default function HomePage() {
  const [siteReady, setSiteReady] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setSiteReady(true);
  }, []);

  const accentItems = [
    { text: "AVAILABLE FOR WORK"    },
    { text: "OPEN TO COLLAB"        },
    { text: "LET'S BUILD SOMETHING" },
  ];

  return (
    <>
      <Cursor />
      <Loader onComplete={handleLoaderComplete} />

      {/*
        Global fixed background — cross-fades between images as
        sections with data-bg-scene="N" scroll into view.
        Hero + About + Contact use the useBgScene() hook internally.
        Work uses the data-bg-scene prop spread directly onto its <section>.
      */}
      <CinematicBackground
        images={PAGE_BG_IMAGES}
        overlayOpacity={0.62}
        fadeDuration={1.8}
      />

      <Navbar links={NAV_LINKS} visible={siteReady} />

      <main>
        {/* Scene 0 — Hero registers via useBgScene(0) internally */}
        <Hero data={HERO_DATA} visible={siteReady} />

        {/* No scene — inherits Hero bg */}
        <Marquee items={MARQUEE_ITEMS} variant="light" speed={22} />

        {/* ✅ Scene 1 — About accepts bgScene as a number prop */}
        <About data={ABOUT_DATA} bgScene={1} />

        {/* ✅ Scene 2 — Work accepts data-bg-scene as a string prop */}
        <Work projects={HOME_PROJECTS} data-bg-scene="2" />

        {/* No scene — inherits Work bg */}
        <Marquee items={accentItems} variant="accent" reverse speed={18} />

        {/* ✅ Scene 3 — Contact accepts bgScene as a number prop */}
       <Contact data={CONTACT_DATA} bgScene={3} />
      </main>

      {/* Inherits Contact bg */}
    <section data-bg-scene="3">
  <Footer />
</section>
    </>
  );
}