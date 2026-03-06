// ═══════════════════════════════════════════════════════════════
//  types/index.ts  —  All TypeScript interfaces for the portfolio
// ═══════════════════════════════════════════════════════════════

// ── Navigation ──────────────────────────────────────────────
export interface NavLink {
  label: string;
  href:  string;
}

// ── Hero ────────────────────────────────────────────────────
export interface HeroData {
  /** Side eyebrow: location string e.g. "India" */
  location:     string;
  /** Side eyebrow: role string e.g. "Full-Stack Developer" */
  role:          string;
  /** First title line (solid text) e.g. "CREATIVE" */
  titleLine1:    string;
  /** Second title line (outlined text) e.g. "DEVELOPER" */
  titleLine2:    string;
  /** Short tagline shown in the bottom sub-row */
  description:   string;
  /** Path to the hero photo, relative to /public e.g. "/hero.jpg" */
  imageSrc:      string;
  /** Alt text for the hero photo */
  imageAlt:      string;
  /** Small tag shown on the photo card e.g. "available" */
  availableTag:  string;
}

// ── Marquee ─────────────────────────────────────────────────
export interface MarqueeItem {
  /** Text displayed in the marquee */
  text: string;
  /** If true, renders in muted color instead of full cream */
  dim?: boolean;
}

// ── About ────────────────────────────────────────────────────
export interface Stat {
  /** Numeric value that will be animated up e.g. 32 */
  value:  number;
  /** Suffix string after the number e.g. "+" */
  suffix: string;
  /** Label below the number e.g. "Projects" */
  label:  string;
}

export interface Service {
  /** Service display name e.g. "Web Development" */
  name: string;
  /** Small pill tag e.g. "React / Next" */
  tag:  string;
}

export interface AboutData {
  /** First heading line before the italic word */
  headingLine1:      string;
  /** The italic accent word in the heading */
  headingItalicWord: string;
  /** Second heading line */
  headingLine2:      string;
  /** Third heading line */
  headingLine3:      string;
  /** First body paragraph */
  body1:             string;
  /** Second body paragraph */
  body2:             string;
  /** Array of stat items */
  stats:             Stat[];
  /** Array of service items */
  services:          Service[];
}

// ── Work ────────────────────────────────────────────────────
// Add these fields to your existing Project interface in src/types/index.ts
// Replace your current Project interface with this one:

export interface Project {
  /** Unique identifier */
  id:       string;
  /** Display number string e.g. "01" */
  number:   string;
  /** Project title */
  name:     string;
  /** Short description shown on hover */
  description?: string;
  /** Tech stack tags — shown as accent pills */
  tags:     string[];
  /** CSS class for the background gradient e.g. "project-bg--one" */
  bgClass:  string;
  /** Large ghost text shown in card center e.g. "DASHBOARD" */
  visual:   string;
  /** Link href for the project */
  href:     string;
  /** Small category label shown top-left e.g. "E-Commerce" */
  category?: string;
  /** Year string shown bottom-left e.g. "2024" */
  year?:    string;
  /** If true, spans both grid columns (featured/wide card) */
  featured?: boolean;
}
// ── Skills ──────────────────────────────────────────────────
export interface SkillCategory {
  /** Category label e.g. "Frontend" */
  category: string;
  /** List of skill names */
  items:    string[];
}

// ── Technical Process ───────────────────────────────────────
export interface ProcessStep {
  /** Step number string e.g. "01" */
  number: string;
  /** Step title e.g. "Discovery" */
  title:  string;
  /** Step description */
  description: string;
}

// ── Contact ──────────────────────────────────────────────────
export interface SocialLink {
  /** Display label e.g. "GitHub" */
  label: string;
  /** Link href */
  href:  string;
}

export interface ContactData {
  /** Contact email address */
  email:   string;
  /** Array of social platform links */
  socials: SocialLink[];
}

// ── Floating Pills ───────────────────────────────────────────
export interface PillItem {
  /** Text displayed in the floating pill */
  text: string;
}

// ── Wavy Word ────────────────────────────────────────────────
export interface WavyWordProps {
  /** Text to render with wavy animation */
  text:   string;
  /** Animation amplitude in px — default 14 */
  amp?:   number;
  /** Max rotation in deg per character — default 12 */
  rot?:   number;
  /** Speed multiplier — default 1.2 */
  speed?: number;
  /** Whether the wave animation is active */
  wave?:  boolean;
}