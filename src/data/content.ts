// ─────────────────────────────────────────────────────────────
//  All portfolio text lives here. Edit this file to make the
//  site yours — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Evelyn Hui",
  short: "EVELYN HUI",
  email: "huievelyn8@gmail.com",
  city: "Kuala Lumpur",
  country: "my",
  dial: "+60",
  timezone: "Asia/Kuala_Lumpur",
  photo: "/portrait.jpg",
  showreel: { label: "'26 showreel", href: "" }, // TODO: link to your showreel video
  // song for the "Audio" toggle — put an mp3 in /public (e.g. "/song.mp3") and set it here
  audio: "",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // TODO
    { label: "GitHub", href: "https://github.com/" }, // TODO
  ],
};

// the About screen shown right after the intro
export const aboutScreen = {
  year: ["20", "04"], // the big numbers behind your head
  bubble: "Ever wondered what's brewing inside my head?",
  facts: [
    "Maxis Scholar 2023",
    "Computer Science (Data Science) @ Monash University Malaysia",
    "Matcha addict",
    "Tennis on weekends",
    "Violinist — Laufey covers",
    "Pastry hunter",
    "Into AI & product design now...",
  ],
  and: "And",
  statement:
    "Passionate about AI, product design and creating meaningful digital experiences — building with creativity, curiosity and care.",
};

export const about = {
  title: "Creative Tech Builder",
  intro: "specialized in AI, product design and data science.",
  body: [
    "Maxis Scholar '23 · Computer Science (Data Science) @ Monash University Malaysia.",
    "I build with creativity — exploring AI, product design, and data science to bring meaningful ideas to life.",
  ],
  focus: ["AI", "Product Design", "Data Science", "Product Strategy"],
};

export type Project = {
  category: string;
  name: string;
  description: string;
  role: string[];
  launch: string;
  recognition: string[];
  swatches: [string, string, string];
  href?: string;
  image?: string; // put a screenshot in /public/work and set e.g. "/work/one.jpg"
  // poster used until you add an image: [background, ink, accent]
  poster: [string, string, string];
};

// TODO: replace these placeholders with your real projects
export const projects: Project[] = [
  {
    category: "AI Product",
    name: "PROJECT ONE",
    description: "One line on what it is, who it's for and what made it special.",
    role: ["Product Design", "ML Engineering"],
    launch: "March 2026",
    recognition: ["Add awards or results here"],
    swatches: ["#9fd4ff", "#0f1b2d", "#fafafa"],
    href: "#",
    poster: ["#0f1b2d", "#fafafa", "#9fd4ff"],
  },
  {
    category: "Data Science",
    name: "PROJECT TWO",
    description: "A data science project — the question, the model and the insight.",
    role: ["Data Analysis", "Visualisation"],
    launch: "January 2026",
    recognition: ["Hackathon finalist"],
    swatches: ["#e9e6df", "#1a1a1a", "#ff6a3d"],
    href: "#",
    poster: ["#e9e6df", "#1a1a1a", "#ff6a3d"],
  },
  {
    category: "Product Design",
    name: "PROJECT THREE",
    description: "A product design case study — from research to a shipped prototype.",
    role: ["UX Research", "UI Design"],
    launch: "October 2025",
    recognition: ["Add a highlight"],
    swatches: ["#c8b6ff", "#16112a", "#ffffff"],
    href: "#",
    poster: ["#c8b6ff", "#16112a", "#ffffff"],
  },
  {
    category: "LLM Application",
    name: "PROJECT FOUR",
    description: "An LLM-powered tool that makes something everyday a little easier.",
    role: ["Prompt Engineering", "Full-stack"],
    launch: "July 2025",
    recognition: ["Add a highlight"],
    swatches: ["#1f9d6b", "#0b1410", "#e6f5ec"],
    href: "#",
    poster: ["#0b1410", "#e6f5ec", "#1f9d6b"],
  },
  {
    category: "Creative Tech",
    name: "PROJECT FIVE",
    description: "An experiment at the edge of code and design.",
    role: ["Creative Coding"],
    launch: "April 2025",
    recognition: ["Add a highlight"],
    swatches: ["#ffd23f", "#111111", "#fafafa"],
    href: "#",
    poster: ["#ffd23f", "#111111", "#2b59ff"],
  },
  {
    category: "Data Visualisation",
    name: "PROJECT SIX",
    description: "A dashboard that turns a messy dataset into a clear story.",
    role: ["Data Engineering", "Dashboard Design"],
    launch: "December 2024",
    recognition: ["Add a highlight"],
    swatches: ["#ff8fb1", "#2a0f1c", "#fff2f6"],
    href: "#",
    poster: ["#fff2f6", "#2a0f1c", "#ff8fb1"],
  },
];
