// ─────────────────────────────────────────────────────────────
//  All portfolio text lives here. Edit this file to make the
//  site yours — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Evelyn Hui",
  tagline: "AI x Tech x Design",
  email: "huievelyn8@gmail.com",
  location: "Kuala Lumpur, Malaysia",
  timezone: "Asia/Kuala_Lumpur",
  available: true,
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // TODO: your LinkedIn URL
    { label: "GitHub", href: "https://github.com/" }, // TODO: your GitHub URL
  ],
  // Optional photo for the oval portrait (e.g. "/portrait.jpg").
  // Leave empty to show the 3D avatar instead.
  portrait: "/portrait.jpg",
};

export const hero = {
  bio: "Evelyn is a creative technologist & AI+digital alchemist reimagining how technology shapes everyday life, one prototype at a time.",
  stat: { value: "2026", label: ["Computer Science", "Graduate"] },
  pillars: [
    { icon: "network", title: "AI & Data", sub: "Intelligence + Insights" },
    { icon: "spark", title: "Creative Tech", sub: "Ideas + Innovation" },
    { icon: "layers", title: "Digital Products", sub: "Prototypes + Experiences" },
  ],
  // the big grey words that glide behind the portrait
  marquee: ["Python", "PyTorch", "LangChain", "Figma", "Next.js", "SQL", "Hugging Face", "Streamlit"],
};

export const about = {
  label: "/about",
  statement: "I build meaningful digital products and turn ambitious ideas into real-world solutions.",
  body: "With a background in Computer Science and Data Science, I work at the intersection of artificial intelligence, digital innovation, and human-centered technology, developing intelligent applications, designing digital experiences, and prototyping early-stage concepts.",
  dials: [
    { key: "A", label: "AI" },
    { key: "B", label: "Product Design" },
    { key: "C", label: "Data Science" },
    { key: "D", label: "Product Strategy" },
  ],
  // the little wave graph under the dials
  fields: [
    { label: "Machine Learning", color: "#1f9d6b" },
    { label: "LLMs", color: "#ff8a3d" },
    { label: "Data Viz", color: "#5aa9e6" },
    { label: "Human-centered", color: "#f2a6dc" },
  ],
  // simple-icons names (https://simpleicons.org) — add new ones to ICONS in About.tsx
  tools: ["siPython", "siPytorch", "siFigma"],
  building: ["siHuggingface", "siStreamlit"],
};

export type Project = {
  title: string;
  years: string;
  description: string[]; // one entry per paragraph
  link?: { label: string; href: string };
  tags: string[]; // colours of the little squares in the project index
  image?: string; // e.g. "/projects/one.jpg"
  tone: string; // card background if there's no image yet
};

// TODO: replace these placeholders with your own projects
export const projects: Project[] = [
  {
    title: "Project One",
    years: "2026",
    description: [
      "One or two sentences on what it is and who it's for.",
      "What you did — the model, the data, the product — and the result.",
    ],
    link: { label: "Website", href: "#" },
    tags: ["#1f9d6b"],
    tone: "#eef1ea",
  },
  {
    title: "Project Two",
    years: "2025 – 2026",
    description: ["An AI / LLM project: the problem, your approach, and what shipped."],
    link: { label: "Learn more", href: "#" },
    tags: ["#ff8a3d", "#f2a6dc"],
    tone: "#f3efef",
  },
  {
    title: "Project Three",
    years: "2025",
    description: ["A data science or visualisation project — the insight it unlocked."],
    link: { label: "Website", href: "#" },
    tags: ["#5aa9e6"],
    tone: "#edf0f4",
  },
  {
    title: "Project Four",
    years: "2024",
    description: ["A prototype, hackathon build or design exploration."],
    link: { label: "Learn more", href: "#" },
    tags: ["#1f9d6b", "#ff8a3d"],
    tone: "#f2f2f2",
  },
];

export const experiments = {
  label: "/experiments",
  intro: "Ideating, prototyping and building things I would like to see in this world is how I spend my nights and weekends.",
  outro: "TODO: what you're currently exploring.", // TODO
  // optional photos for the polaroids, e.g. ["/exp/1.jpg", ...]
  polaroids: ["", "", ""],
};

export const contact = {
  label: "/new_project",
  heading: "Let's build something special",
  words: ["evolve", "transform", "redefine", "emerge", "invent"],
};
