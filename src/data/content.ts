// ─────────────────────────────────────────────────────────────
//  All portfolio text lives here. Edit this file to make the
//  site yours — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Evelyn Hui",
  firstName: "Evelyn",
  lastName: "Hui",
  title: "Computer Science (Data Science) @ Monash University Malaysia",
  shortTitle: "CS · Data Science @ Monash Malaysia",
  tagline: "Turning data into thoughtful products — on the path to AI engineering.",
  motto: "keep your spirit free",
  location: "Kuala Lumpur, Malaysia",
  timezone: "Asia/Kuala_Lumpur",
  email: "hello@example.com", // TODO: your public email
  // Optional: use your own landscape photo instead, e.g. put it in /public and set "/hero.jpg"
  heroImage: "",
  resumeUrl: "#", // TODO: link to your CV (e.g. /resume.pdf)
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};

export const about = {
  study: { degree: "Bachelor of Computer Science", major: "Data Science", school: "Monash University Malaysia", status: "Undergraduate" },
  scholarship: { name: "Maxis Scholar", year: "2023" },
  focus: ["Machine learning", "LLM applications", "Data visualisation"],
  matcha: "Iced, oat milk. The unofficial sponsor of every model I've trained.",
  tennis: "Weekend rallies — still working on that backhand.",
};

export type Tool = { name: string; icon?: string };

// icon = a simple-icons export name (https://simpleicons.org), or leave it out
export const toolGroups: { title: string; caption: string; tools: Tool[] }[] = [
  {
    title: "Data & ML",
    caption: "Exploring, modelling, explaining.",
    tools: [
      { name: "Python", icon: "siPython" },
      { name: "pandas", icon: "siPandas" },
      { name: "NumPy", icon: "siNumpy" },
      { name: "scikit-learn", icon: "siScikitlearn" },
      { name: "PyTorch", icon: "siPytorch" },
      { name: "Jupyter", icon: "siJupyter" },
    ],
  },
  {
    title: "AI engineering",
    caption: "Shipping models people can use.",
    tools: [
      { name: "Hugging Face", icon: "siHuggingface" },
      { name: "LangChain", icon: "siLangchain" },
      { name: "FastAPI", icon: "siFastapi" },
      { name: "Streamlit", icon: "siStreamlit" },
      { name: "Docker", icon: "siDocker" },
    ],
  },
  {
    title: "Data stores & viz",
    caption: "Where the data lives, and how it's shown.",
    tools: [
      { name: "SQL", icon: "siPostgresql" },
      { name: "MySQL", icon: "siMysql" },
      { name: "R", icon: "siR" },
      { name: "Plotly", icon: "siPlotly" },
      { name: "Apache Spark", icon: "siApachespark" },
    ],
  },
  {
    title: "Build & design",
    caption: "Front ends and the craft around them.",
    tools: [
      { name: "TypeScript", icon: "siTypescript" },
      { name: "React", icon: "siReact" },
      { name: "Next.js", icon: "siNextdotjs" },
      { name: "Git", icon: "siGit" },
      { name: "Figma", icon: "siFigma" },
    ],
  },
];

export type Project = {
  title: string;
  year: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  // album-cover landscape: [sky, horizon glow, hills]
  colors: [string, string, string];
  // the "tracklist" shown in the liner notes — key features / highlights
  features: string[];
  // optional screenshot for the cover, e.g. "/projects/one.png"
  cover?: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    year: "2026",
    description:
      "A short, punchy description of what this project does, the problem it solves and what you learned building it.",
    tags: ["Next.js", "TypeScript", "Supabase"],
    href: "#",
    repo: "#",
    colors: ["#9fbbd8", "#f3dfc6", "#a3b48f"],
    features: ["Realtime sync between devices", "Auth + row-level security", "Lighthouse score 98"],
  },
  {
    title: "Project Two",
    year: "2026",
    description:
      "Describe your role, the tech you used and one highlight — a cool feature, a result or a number you're proud of.",
    tags: ["React", "Three.js", "GSAP"],
    href: "#",
    repo: "#",
    colors: ["#b9b0d8", "#f5c8c4", "#8f9fc2"],
    features: ["Custom GLSL shaders", "Scroll-driven 3D camera", "60fps on mobile"],
  },
  {
    title: "Project Three",
    year: "2025",
    description:
      "Hackathon builds, uni assignments you're proud of, design case studies — anything that shows how you think.",
    tags: ["Python", "FastAPI", "ML"],
    href: "#",
    repo: "#",
    colors: ["#efc3c6", "#f8e7d3", "#b4c0d8"],
    features: ["Trained a small classifier", "REST API with FastAPI", "Built in 36 hours"],
  },
  {
    title: "Project Four",
    year: "2025",
    description:
      "Keep it to two or three sentences. Visitors skim — let the title, image and tags do most of the talking.",
    tags: ["Figma", "UI / UX", "Prototyping"],
    href: "#",
    repo: "#",
    colors: ["#7f95bd", "#dcc8e2", "#66789f"],
    features: ["User interviews with 8 students", "Design system in Figma", "Clickable prototype"],
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  description: string;
  kind: "work" | "education";
};

export const timeline: TimelineItem[] = [
  {
    period: "2024 — Now",
    title: "Bachelor of Computer Science — Data Science",
    place: "Monash University Malaysia",
    description: "Machine learning, statistics and data engineering. Add relevant units, clubs or awards here.",
    kind: "education",
  },
  {
    period: "2023",
    title: "Maxis Scholar",
    place: "Maxis",
    description: "Awarded the Maxis scholarship. Add a line on what it recognises or what you did with it.",
    kind: "education",
  },
  {
    period: "20XX",
    title: "Internship / Project role",
    place: "Organisation",
    description: "What you worked on, the stack, and the impact you had.",
    kind: "work",
  },
];
