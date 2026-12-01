// ─────────────────────────────────────────────────────────────
//  All portfolio text lives here. Edit this file to make the
//  site yours — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Evelyn Hui",
  firstName: "Evelyn",
  lastName: "Hui",
  title: "Software Engineering Student",
  motto: "keep your spirit free",
  tagline: "I design and build quiet, thoughtful things for the web.",
  location: "Melbourne, Australia",
  email: "hello@example.com", // TODO: your public email
  avatar: "/avatar.svg", // TODO: replace with your avatar image in /public
  resumeUrl: "#", // TODO: link to your CV (e.g. /resume.pdf)
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ],
};

export const about = {
  heading: "A little about me",
  bio: "I'm a software engineering student drawn to the quiet space where code meets design. I like interfaces that feel calm and a little bit magical — like a meadow at dusk. Away from the screen I play violin, rally on the tennis court, and sit with a matcha and a good pastry.",
  facts: [
    { label: "Currently", value: "Studying @ Monash" },
    { label: "Focus", value: "Frontend & creative dev" },
    { label: "Off-screen", value: "Violin & tennis" },
  ],
};

export const skills: string[][] = [
  ["TypeScript", "React", "Next.js", "Tailwind CSS", "Three.js", "GSAP", "Figma", "Node.js"],
  ["Python", "Java", "SQL", "Git", "Framer", "Firebase", "C", "UI / UX Design"],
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
    period: "2026 — Now",
    title: "Software Engineering Intern",
    place: "Company Name",
    description: "What you worked on, the stack, and the impact you had.",
    kind: "work",
  },
  {
    period: "2024 — 2027",
    title: "Bachelor of Software Engineering",
    place: "Monash University",
    description: "Relevant units, clubs, awards or a WAM you're proud of.",
    kind: "education",
  },
  {
    period: "2025",
    title: "Club / Volunteer Role",
    place: "Organisation",
    description: "Leadership, events you ran, or communities you're part of.",
    kind: "work",
  },
];

// ── The personal bits (sprinkled across the whole site) ───────
export const music = {
  // Paste a Spotify playlist link to show a real player inside the mini player, e.g.
  // "https://open.spotify.com/playlist/xxxxxxxx"
  spotifyPlaylist: "",
  onRepeat: [
    { song: "drivers license", artist: "Olivia Rodrigo" },
    { song: "Dive", artist: "Olivia Dean" },
    { song: "like i need u", artist: "keshi" },
    { song: "From The Start", artist: "Laufey" },
    { song: "vampire", artist: "Olivia Rodrigo" },
  ],
};
