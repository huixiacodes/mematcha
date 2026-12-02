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
  // Playlist for the "Audio" toggle. Put mp3s in /public/music and list them here.
  // Only use songs you have the rights to (royalty-free or your own recordings).
  // e.g. { title: "Morning Matcha", src: "/music/morning-matcha.mp3" }
  playlist: [] as { title: string; src: string }[],
  // Spotify playlist shown when Audio is switched On (used instead of the mp3 playlist)
  spotify: "https://open.spotify.com/playlist/6OfQs7fdhtlyzT16P4pjzT",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/huixia-ooi" },
    { label: "GitHub", href: "https://github.com/huixiacodes" },
    { label: "Xiaohongshu", href: "https://xhslink.cn/m/27QgarQLohM" },
  ],
};

// EXPERIENCE panel (menu → EXPERIENCE)
export const experience = {
  timeline: [
    {
      when: "Nov 2025 – Feb 2026",
      title: "Digital Assets Intern",
      org: "Maxis · Kuala Lumpur",
      text: "Worked on Maxis Enterprise digital platforms, including websites, eCommerce and self-service portals. Tested MIA, the GenAI chatbot in Maxis Business Hub, and supported website improvements, SEO and platform analytics to enhance the digital customer experience.",
    },
    {
      when: "Graduating 2026", // TODO: e.g. "2023 – 2026"
      title: "Bachelor of Computer Science (Data Science)",
      org: "Monash University Malaysia",
      text: "",
    },
  ],
  awards: [
    { when: "", title: "Top 1 in cohort", org: "FIT3181 Deep Learning competition · Monash" }, // TODO: add the year
    { when: "2023", title: "Maxis Scholar", org: "Maxis" },
  ],
  // keep it honest: only list what you've actually used
  skills: [
    { group: "Data & AI", items: ["Python", "SQL", "Machine Learning", "Deep Learning", "NLP / Transformers (BERT)", "Data Visualisation"] },
    { group: "Build", items: ["Next.js", "React", "TypeScript", "Web Design"] },
    { group: "Digital", items: ["SEO", "Web Analytics", "GenAI Chatbot Testing", "Product Design"] },
  ],
  cv: "", // TODO: put your CV PDF in /public (e.g. /evelyn-hui-cv.pdf) and set it here
};

// the About screen shown right after the intro
export const aboutScreen = {
  year: ["20", "04"], // the big numbers behind your head
  bubble: "Ever wondered what's brewing inside my head?",
  facts: [
    "Maxis Scholar 2023",
    "Digital Assets Intern @ Maxis",
    "Computer Science (Data Science) @ Monash University Malaysia",
    "Matcha addict",
    "Pilates on weekends",
    "On Spotify 24/7",
    "Pastry hunter",
    "Into AI & product design now...",
  ],
  and: "And",
  statement:
    "Passionate about AI, product design and creating meaningful digital experiences, building with creativity, curiosity and care.",
};

// Cards that pop up when you click an object inside your head.
// key = the item file in /public/art (item-01 = headphones, etc.).
// Text by Evelyn. Photos live in /public/about.
export type HeadTopic = { title: string; emoji: string; image?: string; credit?: string; text: string[]; signature?: string };
export const headTopics: Record<string, HeadTopic> = {
  "item-08": {
    title: "Matcha",
    emoji: "🍵",
    image: "/about/matcha.webp",
    text: [
      "I LOVE MATCHA. And when I say I love matcha, I mean pretty much everything matcha.",
      "Matcha latte? Yes. Matcha ice cream? Absolutely. Matcha cakes, cookies, desserts? Count me in.",
      "Whenever I visit a café, the first thing I do is check whether they have matcha on the menu. And if they do, well, you can probably guess what I'm ordering.",
      "Some people are coffee people. I'm definitely a matcha person.",
    ],
    signature: "",
  },
  "item-10": {
    title: "Pilates",
    emoji: "🧘🏻‍♀️",
    image: "/about/pilates.webp",
    text: [
      "I've recently been enjoying Pilates and tennis, which is funny because I never thought I'd be the kind of person who looks forward to exercising.",
      "Pilates is my way of slowing things down a little, although some of those movements are definitely not as relaxing as they look. Tennis, on the other hand, is a whole different story. Half the time I'm just trying to make sure the ball actually goes where I want it to.",
      "I'm definitely no professional at either, but I love having something to look forward to outside of my usual routine. Plus, it's a pretty good excuse to get away from my laptop for a while.",
      "Who knew exercising could actually be fun? :)",
    ],
    signature: "",
  },
  "item-01": {
    title: "Music",
    emoji: "🎧",
    image: "/about/music.webp",
    credit: "Olivia Dean — The Art of Loving",
    text: [
      "Oh, where do I even start with music? Olivia Dean, Olivia Rodrigo, Laufey, Daniel Caesar, Karri... and honestly, that's just the beginning.",
      "I listen to all kinds of music, but I especially love songs that make me feel something. You know those songs that you can listen to a hundred times and somehow never get tired of? Yeah, those are my favourites.",
      "And if I really like a song, there's a very good chance I'll play it on repeat until I find my next obsession. Sorry, not sorry.",
    ],
    signature: "",
  },
  "item-07": {
    title: "Camera",
    emoji: "📷",
    image: "/about/photography.webp",
    text: [
      "If you ever go out with me, just know that I'll probably be taking pictures or recording videos of everything. The food, the view, the streets, the sky, and probably a hundred other random things.",
      "I just love capturing little moments, even the ones that don't seem particularly special at the time. There's something really nice about looking back at old photos and remembering exactly how that day felt.",
      "My camera roll? Let's just say it's running out of storage for a reason.",
    ],
    signature: "",
  },
  "item-17": {
    title: "Pastries & Caf\u00e9s",
    emoji: "🥐",
    image: "/about/pastry.webp",
    text: [
      "One thing about me? I love a good café. Especially one with a nice atmosphere, good brunch, and a display full of pastries that make it impossible to choose just one.",
      "Croissants, cakes, little desserts... honestly, I just love trying them all. Sometimes I'll even save a café on my phone just because I saw a really good-looking pastry in someone's photo.",
      "And yes, I do take pictures of my food before eating it. The camera eats first, obviously.",
    ],
    signature: "",
  },
  "item-15": {
    title: "My Workspace",
    emoji: "💻",
    image: "/about/building.webp",
    text: [
      "I spend quite a lot of time on my laptop, but not always for the reasons you'd expect.",
      "Sometimes I'm working on a project, exploring a random idea, or building something just because I thought it would be cool to try. I actually really enjoy seeing an idea slowly turn into something real, especially when it finally works after hours of figuring things out.",
      "Other times? I'm on YouTube, watching one video that somehow turns into ten completely unrelated ones.",
      "Productive? Sometimes. Entertained? Always.",
    ],
    signature: "",
  },
  "item-16": {
    title: "Travelling",
    emoji: "✈️",
    image: "/about/travel.webp",
    text: [
      "If there's one thing I want to do more of, it's travel. There's just so much of the world I haven't seen yet!",
      "I love the idea of visiting new cities, walking around unfamiliar streets, trying different food, and seeing how people live in other parts of the world.",
      "And honestly, one of my favourite things about travelling is imagining what it would be like to actually live in those places.",
      "My favourite city? Sydney, Australia. There's just something about the city that I really love. The beaches, the cafés, the lifestyle, and the whole atmosphere. I could genuinely see myself living there someday.",
      "For now, I'll just keep adding places to my travel wishlist and pretending my bank account agrees with my plans. :)",
    ],
    signature: "",
  },
  "item-02": {
    title: "Books",
    emoji: "📚",
    image: "/about/books.webp",
    text: [
      "I love reading, especially when I find a book that's so good I don't want to put it down. There's just something about getting lost in a story and forgetting about everything else for a while.",
      "Sometimes I read because I want to learn something new, and sometimes I just want to know what happens next. The problem is, I keep finding more books I want to read before I've even finished the ones I already have. My reading list is definitely growing faster than I can keep up with.",
    ],
    signature: "",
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
