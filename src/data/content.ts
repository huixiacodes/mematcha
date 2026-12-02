// ─────────────────────────────────────────────────────────────
//  All portfolio text lives here. Edit this file to make the
//  site yours — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Evelyn Hui",
  email: "huievelyn8@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // TODO: your LinkedIn URL
    { label: "GitHub", href: "https://github.com/" }, // TODO: your GitHub URL
  ],
  // cut-out photo (transparent background) used in the hero
  cutout: "/portrait-cutout.webp",
  // round photo used in "Let's work together"
  avatar: "/portrait.jpg",
};

export const hero = {
  headline: ["Creative Tech", "Builder"],
  sub: "specialized in AI, product design and data science.",
};

export const about = {
  label: ["Maxis Scholar '23 · Data Science @ ", "Monash"], // second part is highlighted
  headline: "I build with creativity.",
  // Your showreel: put a video in /public (e.g. /reel.mp4) and set it here.
  reel: "",
  // words wrapped in *asterisks* are highlighted
  statement: "Exploring *AI,* *product* *design,* and *data* *science* to bring meaningful ideas to life.",
};

export type Work = {
  title: string;
  year: string;
  tags: string[];
  description: string;
  href?: string;
  image?: string; // e.g. "/works/one.jpg"
  tone: string; // card colour until you add an image
};

// TODO: replace these placeholders with your recent projects
export const works: Work[] = [
  { title: "Project One", year: "2026", tags: ["AI", "Product"], description: "A short line about what it does and the result.", href: "#", tone: "#f0f0f0" },
  { title: "Project Two", year: "2026", tags: ["Data Science"], description: "A short line about what it does and the result.", href: "#", tone: "#e9eef2" },
  { title: "Project Three", year: "2025", tags: ["Product Design"], description: "A short line about what it does and the result.", href: "#", tone: "#e4eef7" },
  { title: "Project Four", year: "2025", tags: ["AI", "Data"], description: "A short line about what it does and the result.", href: "#", tone: "#dde9f4" },
];

export const contact = {
  lines: ["Let's work", "together"],
  prompt: "Drop me an email:",
};
