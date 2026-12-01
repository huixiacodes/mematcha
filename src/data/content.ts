// ─────────────────────────────────────────────────────────────
//  All portfolio text lives here. Edit this file to make the
//  site yours — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Evelyn Hui",
  firstName: "Evelyn",
  lastName: "Hui",
  title: "Software Engineering Student",
  tagline: "I design and build soft, playful, thoughtful things for the web.",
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
  bio: "I'm a software engineering student who loves the space where code meets design. I care about interfaces that feel calm, delightful and a tiny bit magical — the kind you want to keep touching. Away from the keyboard you'll find me playing violin covers of Laufey and Olivia Rodrigo, chasing tennis balls, or hunting down the perfect croissant with an iced matcha in hand.",
  facts: [
    { emoji: "🎓", label: "Currently", value: "Studying @ Monash" },
    { emoji: "🎻", label: "Plays", value: "Violin — pop covers" },
    { emoji: "🎾", label: "Weekends", value: "Tennis rallies" },
    { emoji: "🍵", label: "Fuelled by", value: "Matcha & pastries 🥐" },
  ],
};

export const skills: string[][] = [
  ["TypeScript", "🍵 Matcha", "React", "Next.js", "🎻 Violin", "Tailwind CSS", "Three.js", "🥐 Pastry", "GSAP", "Figma"],
  ["Python", "🎾 Tennis", "Java", "SQL", "🎧 Laufey on repeat", "Git", "Node.js", "🦋 Pastel everything", "Firebase", "UI / UX Design"],
];

export type Project = {
  title: string;
  year: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  // three pastel colours for the album-cover art
  colors: [string, string, string];
  emoji: string;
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
    colors: ["#a9d6ff", "#cdb4ff", "#ffc6dd"],
    emoji: "🦋",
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
    colors: ["#cdb4ff", "#ffc6dd", "#ffe7c7"],
    emoji: "🎻",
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
    colors: ["#ffc6dd", "#c9f0de", "#a9d6ff"],
    emoji: "🍵",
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
    colors: ["#ffe7c7", "#ffc6dd", "#cdb4ff"],
    emoji: "🥐",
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
