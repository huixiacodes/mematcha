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
    { label: "LinkedIn", href: "https://www.linkedin.com/in/huixia-ooi" },
    { label: "GitHub", href: "https://github.com/huixiacodes" },
    { label: "Xiaohongshu", href: "https://xhslink.cn/m/27QgarQLohM" },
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
    "Pilates on weekends",
    "On Spotify 24/7",
    "Pastry hunter",
    "Into AI & product design now...",
  ],
  and: "And",
  statement:
    "Passionate about AI, product design and creating meaningful digital experiences — building with creativity, curiosity and care.",
};

// Cards that pop up when you click an object inside your head.
// key = the item file in /public/art (item-01 = headphones, etc.).
// TODO: replace the text with your own. Photos live in /public/about (music + building still need one).
export type HeadTopic = { title: string; emoji: string; image?: string; credit?: string; text: string[]; signature: string };
export const headTopics: Record<string, HeadTopic> = {
  "item-08": {
    title: "Matcha",
    image: "/about/matcha.webp",
    emoji: "🍵",
    text: [
      "Oh, you want to know about her? I'm basically her co-pilot. Iced, oat milk, a little sweet — she orders me before she even opens her laptop.",
      "Exam week? Me. Debugging at 2am? Me. She says she codes better with me around. I'm not saying I'm the reason her models converge... but I'm not NOT saying it.",
    ],
    signature: "-The iced matcha sweating on her desk",
  },
  "item-10": {
    title: "Pilates",
    image: "/about/pilates.webp",
    emoji: "🧘‍♀️",
    text: [
      "Reformer days are our days. She walks in calm, leaves shaking, and somehow books the next class on the way out.",
      "She says it's where she switches her brain off. I've seen her count every rep in perfect sets of ten though, so... not entirely off.",
    ],
    signature: "-Her pilates mat, rolled up by the door",
  },
  "item-01": {
    title: "Music",
    image: "/about/music.webp",
    credit: "Olivia Dean — The Art of Loving",
    emoji: "🎧",
    text: [
      "I'm on her head more than her hair ties. Laufey for studying, Olivia Rodrigo for the drive, keshi when it's raining.",
      "Spotify Wrapped every year is a little embarrassing for both of us. 24/7 isn't a joke.",
    ],
    signature: "-The headphones that never get a break",
  },
  "item-07": {
    title: "Photography",
    image: "/about/photography.webp",
    emoji: "📷",
    text: [
      "Cafés, sunsets, perfectly plated pastries — if it looks good, she'll stop and frame it.",
      "Half her camera roll is food. The other half is screenshots of nice websites. Very balanced.",
    ],
    signature: "-Her camera (and her camera roll)",
  },
  "item-17": {
    title: "Pastry",
    image: "/about/pastry.webp",
    emoji: "🥐",
    text: [
      "She will cross the city for a good croissant. Flaky, buttery, the shatter when you bite — she has standards.",
      "Her dream side quest? A full pastry map of Kuala Lumpur. She's already started the spreadsheet.",
    ],
    signature: "-A very judged croissant",
  },
  "item-15": {
    title: "Building",
    emoji: "💻",
    image: "/about/building.webp",
    credit: "Dream desk ✨ (one day)",
    text: [
      "This is where the magic (and the bugs) happen. Python notebooks, Next.js sites, models training quietly in the background.",
      "Right now it's a laptop, a matcha and too many tabs. But she's manifesting this exact desk — fireplace, flowers and all.",
    ],
    signature: "-Her laptop, running 37 tabs and dreaming big",
  },
  "item-16": {
    title: "Travel",
    image: "/about/travel.webp",
    emoji: "✈️",
    text: [
      "Window seat, always. She plans trips around cafés and design shops, then gets lost on purpose.",
      "Every new city gives her new ideas. She says travel is research. We let her believe that.",
    ],
    signature: "-Her boarding pass collection",
  },
  "item-02": {
    title: "Books",
    image: "/about/books.webp",
    emoji: "📚",
    text: [
      "Design books, ML papers, and the occasional novel she swears she'll finish this month.",
      "She highlights everything. Every. Thing.",
    ],
    signature: "-The stack on her bedside table",
  },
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

// Your projects. Role/launch/recognition are optional — empty ones are hidden.
// Add a screenshot: put it in /public/work and set image: "/work/slayql.jpg".
export const projects: Project[] = [
  {
    category: "Artificial Intelligence",
    name: "SLAYQL",
    description: "Built an AI-powered tool that turns everyday questions into SQL queries, making it easier for people to explore databases without writing code.",
    role: ["AI Engineering", "Product Design"],
    launch: "",
    recognition: [],
    swatches: ["#9fd4ff", "#fafafa", "#0f1b2d"],
    href: "",
    poster: ["#0f1b2d", "#fafafa", "#9fd4ff"],
  },
  {
    category: "Civic Tech",
    name: "BANJIRSENSE",
    description: "Created a flood early-warning website for Malaysia, bringing real-time river data, interactive maps, and multilingual alerts together to help communities prepare for floods.",
    role: ["Design & Development", "Data Integration"],
    launch: "",
    recognition: [],
    swatches: ["#2f7bff", "#0b2540", "#e3f1ff"],
    href: "",
    poster: ["#e3f1ff", "#0b2540", "#2f7bff"],
  },
  {
    category: "Deep Learning",
    name: "TEXT CLASSIFICATION",
    description: "Explored how AI can understand and classify text using deep learning models, including BERT and transformers.",
    role: ["Deep Learning", "NLP"],
    launch: "",
    recognition: [],
    swatches: ["#ffffff", "#16112a", "#c8b6ff"],
    href: "",
    poster: ["#c8b6ff", "#16112a", "#ffffff"],
  },
  {
    category: "Data Engineering",
    name: "DATA WAREHOUSE",
    description: "Designed and built a data warehouse using SQL, turning complex data into organised information for easier reporting and analysis.",
    role: ["Data Modelling", "SQL"],
    launch: "",
    recognition: [],
    swatches: ["#ff6a3d", "#1a1a1a", "#e9e6df"],
    href: "",
    poster: ["#e9e6df", "#1a1a1a", "#ff6a3d"],
  },
  {
    category: "Web Design",
    name: "WHISK HOUR",
    description: "Created a bakery-inspired website with warm visuals, clean layouts, and simple interactions to make browsing feel enjoyable.",
    role: ["Web Design", "Front-end"],
    launch: "",
    recognition: [],
    swatches: ["#e8a15c", "#3b2414", "#fff1e0"],
    href: "",
    poster: ["#fff1e0", "#3b2414", "#e8a15c"],
  },
  {
    category: "Data Science",
    name: "CHURN PREDICTION",
    description: "Built a machine learning model to predict which customers might leave a service, helping businesses better understand customer behaviour and retention.",
    role: ["Machine Learning", "Analysis"],
    launch: "",
    recognition: [],
    swatches: ["#1f9d6b", "#e6f5ec", "#0b1410"],
    href: "",
    poster: ["#0b1410", "#e6f5ec", "#1f9d6b"],
  },
  {
    category: "Digital Product",
    name: "SILVERLINK",
    description: "Created a platform that connects older adults with caregivers and community resources, with a simple and accessible design that makes everyday support easier to find.",
    role: ["Product Design", "Accessibility"],
    launch: "",
    recognition: [],
    swatches: ["#8a8a8a", "#1c1c1c", "#f2f2f2"],
    href: "",
    poster: ["#f2f2f2", "#1c1c1c", "#8a8a8a"],
  },
  {
    category: "Machine Learning",
    name: "FRAUD DETECTION",
    description: "Developed a machine learning model to identify potentially fraudulent transactions, using data patterns to help detect suspicious activity.",
    role: ["Machine Learning", "Feature Engineering"],
    launch: "",
    recognition: [],
    swatches: ["#ff4d6d", "#ffe9ec", "#1a0f12"],
    href: "",
    poster: ["#1a0f12", "#ffe9ec", "#ff4d6d"],
  },
  {
    category: "Personal Portfolio",
    name: "MEMATCHA",
    description: "Designed and developed my personal portfolio, bringing together my projects, interests, and personality through thoughtful layouts and interactive elements.",
    role: ["Design", "Development"],
    launch: "",
    recognition: [],
    swatches: ["#7a3cff", "#1f2a16", "#e6f2dc"],
    href: "",
    poster: ["#e6f2dc", "#1f2a16", "#7a3cff"],
  },
  {
    category: "Artificial Intelligence",
    name: "AI RESUME ANALYZER",
    description: "Built an AI-powered resume analysis tool to help users review their resumes and discover ways to improve their content.",
    role: ["AI Engineering", "LLM Applications"],
    launch: "",
    recognition: [],
    swatches: ["#2b59ff", "#111111", "#ffd23f"],
    href: "",
    poster: ["#ffd23f", "#111111", "#2b59ff"],
  },
  {
    category: "Data Analytics",
    name: "MUSIC ANALYSIS",
    description: "Explored music through data analysis, looking at patterns and trends to better understand the numbers behind the music.",
    role: ["Data Analysis", "Visualisation"],
    launch: "",
    recognition: [],
    swatches: ["#1ed760", "#f4f4ff", "#12121a"],
    href: "",
    poster: ["#12121a", "#f4f4ff", "#1ed760"],
  },
  {
    category: "Data Analytics",
    name: "RESTAURANT REVIEW ANALYSIS",
    description: "Analysed restaurant reviews to uncover customer opinions, common feedback, and insights into dining experiences.",
    role: ["Text Analysis", "Insights"],
    launch: "",
    recognition: [],
    swatches: ["#ff8fb1", "#2a0f1c", "#fff2f6"],
    href: "",
    poster: ["#fff2f6", "#2a0f1c", "#ff8fb1"],
  },
];
