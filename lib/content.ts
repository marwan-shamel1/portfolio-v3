export type SkillGroup = {
  id: string;
  title: string;
  line: string;
  items: string[];
  also: string;
  seen: string[];
  stage: "api" | "data" | "page" | "closed";
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  made: string;
  links: { label: string; href: string }[];
  tone: string;
  image?: string;
  fit?: "cover" | "contain";
  live?: string;
  stack: string[];
  spec: [string, string][];
};

export const hero = {
  first: "Marwan",
  last: "Shamel",
  role: "Software engineer / backend developer",
  pitch:
    "I build REST APIs and server-side systems with Node.js and Express, and Python services with FastAPI, Flask and Django, backed by SQL and MongoDB, with two years of machine learning work in computer vision and NLP.",
};

export const about = {
  statement:
    "I'm a backend developer in Mohandessin, Cairo. I build the layer nobody sees: Express and TypeScript services with JWT auth, OTP verification, validation, rate limits and Socket.IO chat, and Python models served behind FastAPI, Flask and Django.",
  facts: [
    { term: "Studied", value: "Computer Science, Helwan University" },
    { term: "Graduated", value: "2025, GPA 3.19 (Very Good)" },
    { term: "Languages", value: "Arabic (native), English (B2)" },
    { term: "Service", value: "Military service completed" },
    { term: "Looking for", value: "A backend or full-stack role" },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend & APIs",
    line: "The rules behind the page, and who is allowed in.",
    items: [
      "Node.js",
      "Express",
      "TypeScript",
      "REST APIs",
      "JWT",
      "Socket.IO",
      "Django",
      "FastAPI",
      "Flask",
      "PHP",
    ],
    also:
      "Request validation, rate limiting, helmet headers, CORS allow-lists, bcrypt hashing, cursor-based pagination.",
    seen: ["SocialMediaApp", "Nile & Thread", "Modern Store ERP"],
    stage: "api",
  },
  {
    id: "data",
    title: "Databases",
    line: "Where everything is kept, and how it stays consistent.",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQL Server",
      "SQLite",
      "Prisma",
      "Mongoose",
      "SQL",
    ],
    also:
      "Hand-written migrations with foreign keys and composite keys, connection pools, indexes, and constraints that stop bad rows at the database.",
    seen: ["Modern Store ERP", "SocialMediaApp", "Clinical & Pharmacy SaaS"],
    stage: "data",
  },
  {
    id: "ai",
    title: "AI & machine learning",
    line: "Models I trained, fine-tuned, and then had to serve.",
    items: [
      "PyTorch",
      "TensorFlow / Keras",
      "CLIP",
      "Computer vision",
      "NLP",
      "Diffusion models",
      "QLoRA",
      "Retrieval",
    ],
    also:
      "Two years of CV and NLP work: virtual try-on, movement analysis, fraud detection, and a cited Arabic drug reference built on a fine-tuned Qwen2.5.",
    seen: ["Arabic medical RAG", "E-PROVA", "AI Vision"],
    stage: "page",
  },
  {
    id: "tools",
    title: "Tools & front end",
    line: "How the pieces go together and get online.",
    items: [
      "Git & GitHub",
      "Python",
      "JavaScript",
      "React",
      "Next.js",
      "Vite",
      "Docker",
      "Vercel",
      "Railway",
    ],
    also:
      "Enough front end to ship the thing myself: React and Next.js interfaces, Tailwind, and the deployment files that make a service reachable.",
    seen: ["Modern Store ERP", "Nile & Thread", "E-PROVA"],
    stage: "closed",
  },
];

export const projects: Project[] = [
  {
    slug: "modern-store",
    name: "Modern Store ERP",
    kind: "Retail ERP, end to end",
    summary:
      "An ERP for a retail shop, built front to back: React and Next.js on the interface, a TypeScript Express API over PostgreSQL with Prisma, and an Electron build so the shop keeps working when the connection drops.",
    made: "Next.js, React, TypeScript, Express, PostgreSQL, Prisma, Electron",
    links: [],
    image: "/work/modern-store.jpg",
    fit: "contain",
    live: "Modern Store Astor · new sale, running on the shop's machine",
    tone: "crimson",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    spec: [["Front end", "React, Next.js"], ["API", "Express, TypeScript"], ["Data", "PostgreSQL, Prisma"], ["Build", "Electron, offline"]],
  },
  {
    slug: "arabic-medical-rag",
    name: "Arabic medical RAG",
    kind: "Cited drug reference",
    summary:
      "A retrieval and guardrail layer in front of a fine-tuned Arabic medical model. It answers about 77 drugs only from regulator drug labels, quotes the passage it used, says so when the reference has no answer, and escalates instead of giving a dose when a symptom pattern looks urgent.",
    made: "Python, FastAPI, Qwen2.5-1.5B, QLoRA, vector retrieval",
    links: [
      { label: "Read about it", href: "https://github.com/marwan-shamel1/arabic-medical-rag" },
      { label: "See the code", href: "https://github.com/marwan-shamel1/arabic-medical-rag" },
    ],
    image: "/work/rag.jpg",
    live: "medrag · headless run, real output",
    tone: "ink",
    stack: ["FastAPI", "Qwen2.5", "QLoRA", "RAG"],
    spec: [["Model", "Qwen2.5-1.5B, QLoRA"], ["Corpus", "77 drug labels"], ["Answers", "quoted, cited"], ["Gaps", "refuses, escalates"]],
  },
  {
    slug: "e-prova",
    name: "E-PROVA",
    kind: "Virtual try-on, graduation project",
    summary:
      "A team project on diffusion models: a person photo and a garment photo become a rendered try-on image. I built the Flask API that serves the model and connects it to the app, and fixed the loading and inference failures that came up during integration. Graded 96%.",
    made: "PyTorch, IDM-VTON, CLIP, Flask",
    links: [{ label: "See the code", href: "https://github.com/marwan-shamel1/E-PROVA" }],
    tone: "ink",
    image: "/work/e-prova.jpg",
    live: "e-prova-ten.vercel.app",
    stack: ["PyTorch", "IDM-VTON", "CLIP", "Flask"],
    spec: [["Model", "IDM-VTON"], ["Stack", "PyTorch, CLIP"], ["Serving", "Flask API"], ["Graded", "96%"]],
  },
  {
    slug: "socialmediaapp",
    name: "SocialMediaApp",
    kind: "Full-stack social network",
    summary:
      "More than 30 REST endpoints across auth, profiles, blogs, follow, likes, comments, notifications, search and direct chat, on a MySQL pool. Six SQL migrations, a following-based feed, and 18 automated tests across four suites.",
    made: "Node.js, Express 5, MySQL, Socket.IO, React 19, Vite",
    links: [{ label: "See the code", href: "https://github.com/marwan-shamel1/SocialMediaApp" }],
    tone: "ink",
    image: "/work/socialmediaapp.jpg",
    live: "localhost:5199 · signed out",
    stack: ["Express 5", "MySQL", "Socket.IO", "React 19"],
    spec: [["Endpoints", "30+"], ["Data", "MySQL, 6 migrations"], ["Realtime", "Socket.IO"], ["Tests", "18 in 4 suites"]],
  },
  {
    slug: "youtube-transcript",
    name: "YouTube Transcript API",
    kind: "Deployed FastAPI service",
    summary:
      "A FastAPI service that returns YouTube transcripts with timestamps and video metadata, with health and authenticated endpoints. It works around YouTube bot detection with cookie-based auth and parses manual and automatic caption formats.",
    made: "Python, FastAPI, yt-dlp",
    links: [
      {
        label: "See the code",
        href: "https://github.com/marwan-shamel1/you_tube-transcript-extractor-api",
      },
    ],
    tone: "ink",
    image: "/work/youtube-transcript.jpg",
    live: "terminal · uvicorn main:app",
    stack: ["FastAPI", "yt-dlp", "Python"],
    spec: [["Service", "FastAPI"], ["Extract", "yt-dlp"], ["Captions", "JSON3, VTT, TTML"], ["Deploy", "Railway, Vercel"]],
  },
  {
    slug: "nile-thread",
    name: "Nile & Thread",
    kind: "Shop assistant",
    summary:
      "A chat assistant for a clothing store that answers from the store's own catalogue: stock, sizes, colours, prices and what pairs with what. It replies in Egyptian Arabic or English, and a deterministic engine answers whenever the model is off or fails.",
    made: "Vanilla JS, Vercel serverless, catalogue retrieval, Gemini/OpenAI",
    links: [
      { label: "Open the site", href: "https://nile-thread-shop-assistant.vercel.app/" },
      {
        label: "See the code",
        href: "https://github.com/marwan-shamel1/nile-thread-shop-assistant",
      },
    ],
    tone: "ink",
    image: "/work/nile-thread.jpg",
    live: "nile-thread-shop-assistant.vercel.app",
    stack: ["JavaScript", "Serverless", "Retrieval"],
    spec: [["Interface", "vanilla JS"], ["API", "serverless function"], ["Answers", "from the catalogue"], ["Fallback", "deterministic engine"]],
  },
];

export const moreBuilds: {
  name: string;
  note: string;
  stack: string;
  href: string;
  image?: string;
  embed?: string;
}[] = [
  {
    name: "Leave Management",
    image: "/work/leave.jpg",
    note: "Django system that tracks and approves civil staff leave in a military unit: three roles, a request-to-approval chain and a printable A4 leave order.",
    stack: "Django, Python, offline desktop",
    href: "https://github.com/marwan-shamel1",
  },
  {
    name: "Real-Time Chat",
    image: "/work/chat.jpg",
    note: "A two-user Socket.IO chat with shared history, presence, typing indicators and delivery acknowledgements.",
    stack: "Node.js, Express, Socket.IO, React",
    href: "https://github.com/marwan-shamel1/chatApp",
  },
  {
    name: "Intelligent Cubic Player",
    image: "/work/cubic-player.jpg",
    embed: "https://intelligent-cubic-player.vercel.app",
    note: "A 4x4x4 tic-tac-toe game in Python where the computer plays minimax with alpha-beta pruning over 76 winning lines.",
    stack: "Python, tkinter, minimax",
    href: "https://intelligent-cubic-player.vercel.app",
  },
  {
    name: "Clinical & Pharmacy SaaS",
    note: "A monorepo foundation for a pharmacy and clinic platform: Express and Prisma API, React SPA, FastAPI service boundary.",
    stack: "TypeScript, Express, Prisma, React",
    href: "https://github.com/marwan-shamel1/Clinical-SaaS-system",
  },
];

export const experience = [
  {
    role: "AI / Computer Vision Engineer",
    org: "AI Vision",
    when: "06/2025 – 10/2025",
    note: "Diffusion-model projects, including movement analysis of youth players to place them by position and skill, and detection models for cheating and fraud cases.",
  },
  {
    role: "Coordinator and instructor",
    org: "almentor",
    when: "07/2024 – 06/2026",
    note: "Coordinated more than 15 educational programs: schedules, resources and team communication.",
  },
  {
    role: "Instructor",
    org: "iSchool",
    when: "01/2025 – 06/2026",
    note: "Taught more than 7 programs, with structured lessons and hands-on exercises.",
  },
  {
    role: "Machine learning trainee",
    org: "Neuronetix",
    when: "08/2024 – 09/2024",
    note: "More than 10 tasks across computer vision, natural language processing and ML algorithms.",
  },
  {
    role: "Volunteer instructor",
    org: "IEEE",
    when: "09/2023 – 12/2023",
    note: "Three sessions for students in Python and block-based coding, with workshops at different levels.",
  },
];

export const education = {
  degree: "Computer Science",
  school: "Faculty of Computers and Artificial Intelligence, Helwan University",
  when: "10/2021 – 06/2025",
  gpa: "GPA 3.19, Very Good",
  points: [
    "Bachelor's degree in Computers and Artificial Intelligence, Computer Science department.",
    "Graduation project: E-PROVA, a diffusion-based virtual try-on system, graded 96%.",
  ],
  certificates: [
    { name: "DEPI, AI and Data Science", org: "Digital Egypt Pioneers Program, AWS ML Engineer", when: "05/2025" },
    { name: "Huawei internship", org: "140 hours", when: "09/2024" },
    { name: "Egypt FWD", org: "Complete web development track", when: "04/2023" },
    { name: "iSchool instructor", org: "Completed semester two", when: "02/2025" },
  ],
};

export const contact = {
  line: "Open to backend and full-stack roles. The fastest way to reach me is email or WhatsApp.",
  emails: ["maroshamel67@gmail.com", "marwanshamel888@gmail.com"],
  ways: [
    { label: "GitHub", value: "marwan-shamel1", href: "https://github.com/marwan-shamel1" },
    { label: "LinkedIn", value: "in/marwan-shamel", href: "https://linkedin.com/in/marwan-shamel" },
    { label: "WhatsApp", value: "+20 115 467 3711", href: "https://wa.me/201154673711" },
    { label: "Phone", value: "+20 115 467 3711", href: "tel:+201154673711" },
  ],
};
