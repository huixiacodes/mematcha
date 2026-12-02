// ─────────────────────────────────────────────────────────────
//  All portfolio text lives here. Edit this file to make the
//  site yours — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Evelyn Hui",
  firstName: "Evelyn",
  role: "Data Science",
  school: "Monash University Malaysia",
  degree: "Bachelor of Computer Science (Data Science)",
  scholarship: "Maxis Scholar 2023",
  email: "hello@example.com", // TODO: your public email
  location: "Kuala Lumpur, Malaysia",
  coords: "3.139003  101.686855",
  timezone: "Asia/Kuala_Lumpur",
  updated: "12.2026",
  resumeUrl: "#", // TODO: link to your CV (e.g. /resume.pdf)
  socials: [
    { label: "GH", name: "GitHub", href: "https://github.com/" },
    { label: "LN", name: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "IG", name: "Instagram", href: "https://www.instagram.com/" },
  ],
};

export const hero = {
  kicker: "Data Science · Monash University Malaysia",
  headline: ["Growing data into", "something alive."],
  mission:
    "I study Computer Science (Data Science) at Monash University Malaysia as a Maxis Scholar. I'm growing into AI engineering — building models that are useful, honest, and a little bit beautiful.",
};

export const about = {
  bio: "Computer Science (Data Science) student and Maxis Scholar. Turning data into things people can use.",
  workingOn: [
    { dot: "#0a0a0a", label: "Machine learning" },
    { dot: "#ff5c8a", label: "LLM applications" },
    { dot: "#0a0a0a", label: "Data visualisation" },
  ],
  stack: "Python · PyTorch · scikit-learn · SQL · pandas · TypeScript",
  offline: "Matcha · Tennis · Violin",
};

// 3D avatar shown in the About section.
// By default it's the built-in stylised Evelyn (src/components/avatar/createAvatar.ts):
// black wavy hair, blue crop top, grey sweats, white sneakers, iced matcha.
// To use a model file instead (e.g. from Avaturn + Mixamo), put it in /public/models
// and set url: "/models/you.glb" plus the animation clip name inside it ("Walking").
export const avatar = {
  url: "",
  animation: "Walking",
};

// Photo on the hanging lanyard badge. Put your photo in /public and update this.
export const badge = {
  front: "/badge-front.svg",
  back: "/badge-back.svg",
};

export type Project = {
  title: string;
  year: string;
  tag: string;
  description: string;
  stack: string[];
  href?: string;
  // folder label colour (bguillaume-style folders) + card gradient
  color: string;
  gradient: [string, string];
  // optional screenshot, e.g. "/projects/one.jpg"
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    year: "2026",
    tag: "ML",
    description: "A short line on what it does, the data behind it, and the result you're proud of.",
    stack: ["Python", "PyTorch", "FastAPI"],
    href: "#",
    color: "#2f6bff",
    gradient: ["#dfe7ff", "#f4e9ff"],
  },
  {
    title: "Project Two",
    year: "2026",
    tag: "LLM",
    description: "An LLM-powered tool: what problem it solves and how people use it.",
    stack: ["LangChain", "Next.js", "Postgres"],
    href: "#",
    color: "#ff5c8a",
    gradient: ["#ffe3ec", "#fff2e6"],
  },
  {
    title: "Project Three",
    year: "2025",
    tag: "VIZ",
    description: "A data visualisation or dashboard that made a messy dataset easy to understand.",
    stack: ["pandas", "Plotly", "Streamlit"],
    href: "#",
    color: "#8a5cff",
    gradient: ["#ece4ff", "#e4f3ff"],
  },
  {
    title: "Project Four",
    year: "2025",
    tag: "HACK",
    description: "A hackathon or uni project — the idea, your role, and what you shipped.",
    stack: ["TypeScript", "React", "Firebase"],
    href: "#",
    color: "#1f9d6b",
    gradient: ["#e2f5ea", "#f2f7df"],
  },
];
