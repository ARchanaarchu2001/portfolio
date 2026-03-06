import type {
  NavLink,
  HeroData,
  MarqueeItem,
  AboutData,
  Project,
  ContactData,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Works", href: "/works" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const HERO_DATA: HeroData = {
  location: "India",
  role: "Full-Stack Developer",
  titleLine1: "FULL STACK",
  titleLine2: "DEVELOPER",
  description:
    "Full-Stack Developer specializing in React, Next.js, and Node.js. I build scalable, high-performance web applications with clean architecture and production-ready code.",
  imageSrc: "/profile.png",
  imageAlt: "Archana — Full Stack Developer",
  availableTag: "available",
};

export const MARQUEE_ITEMS: MarqueeItem[] = [
  { text: "FULL STACK" },
  { text: "REACT & NEXT.JS", dim: true },
  { text: "NODE.JS" },
  { text: "UI / UX", dim: true },
  { text: "JAVASCRIPT" },
  { text: "EXPRESS.JS", dim: true },
];

export const ABOUT_DATA: AboutData = {
  headingLine1: "Building",
  headingLine2: "scalable web",
  headingLine3: "products end-to-end",
  headingItalicWord: "modern",

  body1:
    ", Full-Stack Developer focused on building production-ready web applications — from clean, responsive UIs to secure, scalable backend systems. I work with React and Next.js on the frontend, and Node.js/Express or Django on the backend.",

  body2:
    "Recently, I built and deployed features for an e-commerce platform including SSR, authentication, product listing, cart, and order management. I enjoy writing clean APIs, optimizing database operations, and collaborating with teams to ship reliable software.",

  stats: [
    { value: 4, suffix: "+", label: "Websites Built" },
    { value: 1, suffix: "+", label: "Full-Stack Projects" },
    { value: 5, suffix: "+", label: "Modern Web Technologies" },
    { value: 1, suffix: "", label: "Master’s Degree (CS)" },
  ],

  services: [
    { name: "Frontend Development", tag: "React / Next.js / Tailwind" },
    { name: "Backend Development", tag: "Node.js / Express / Django" },
    { name: "REST API Design", tag: "JWT / Auth / Integrations" },
    { name: "Database Engineering", tag: "MongoDB / Mongoose" },
    { name: "Deployment & Tools", tag: "Git / Postman / Cloudinary" },
  ],
};

export const ALL_PROJECTS: Project[] = [
  {
    id: "ecommerce-collab",
    number: "01",
    name: "E-commerce Platform (Team Project)",
    tags: ["React", "Express.js", "Node.js", "MongoDB"],
    bgClass: "project-bg--one",
    visual: "E-COM",
    href: "https://bellaluxurycloset.com/",
    featured: true,
  },
  {
    id: "telestation",
    number: "02",
    name: "Telestation Business Website",
    tags: ["MongoDB", "React", "Tailwind", "Responsive"],
    bgClass: "project-bg--two",
    visual: "B2B",
    href: "https://www.tspl-corp.com/",
    featured: true,
  },
  {
    id: "halaa-saudia",
    number: "03",
    name: "HALAA Saudia Business Services Website",
    tags: ["Next.js", "i18n", "Tailwind", "Responsive"],
    bgClass: "project-bg--three",
    visual: "I18N",
    href: "https://halaasaudia.com/",
    featured: true,
  },
  {
    id: "purehygiene",
    number: "04",
    name: "PureHygiene Static Website",
    tags: ["Static Site", "React.js", "Tailwind", "Responsive"],
    bgClass: "project-bg--three",
    visual: "STATIC",
    href: "https://purehygiene.ae/",
    featured: false,
  },
  {
    id: "digtel",
    number: "05",
    name: "Digtel Business Website",
    tags: ["Static Site", "React.js", "Tailwind", "Responsive"],
    bgClass: "project-bg--three",
    visual: "STATIC",
    href: "https://digtel.ae/",
    featured: false,
  },
  {
    id: "xperthands",
    number: "06",
    name: "XpertHands Business Website",
    tags: ["Static Site", "React.js", "Tailwind", "Responsive"],
    bgClass: "project-bg--three",
    visual: "STATIC",
    href: "https://xperthands.com/",
    featured: false,
  },
  {
    id: "danat-al-bahar",
    number: "07",
    name: "Danat Restaurant Website",
    tags: ["Static Site", "React.js", "Tailwind", "Responsive"],
    bgClass: "project-bg--three",
    visual: "STATIC",
    href: "https://danatalbaharuae.com/",
    featured: false,
  },
  {
    id: "planet-pro",
    number: "08",
    name: "Planet Pro Business Website",
    tags: ["Static Site", "React.js", "Tailwind", "Responsive"],
    bgClass: "project-bg--three",
    visual: "STATIC",
    href: "https://planetpro.ae/",
    featured: false,
  },
];

export const HOME_PROJECTS: Project[] = ALL_PROJECTS.filter(
  (project) => project.featured
);

export const CONTACT_DATA: ContactData = {
  email: "archanaac1010@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/archana-c2001/" },
    { label: "GitHub", href: "https://github.com/ARchanaarchu2001" },
    { label: "Resume", href: "/Archana_C_Mern_Stack_Developer.pdf" },
    {
      label: "Instagram",
      href: "https://www.instagram.com/ar._ch_.ana?igsh=MWlzMGphZ3pzMTVibw==",
    },
  ],
};