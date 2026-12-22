export const impactMetrics = [
  {
    value: "~60%",
    label: "Faster exam setup",
    detail: "DGCA & EASA offline exam platform replacing manual paper workflows",
  },
  {
    value: "20%",
    label: "Lower API latency",
    detail: "Redis caching across high-traffic ERP modules & 15% faster dashboards",
  },
  {
    value: "30%",
    label: "Less manual processing",
    detail: "Automated PDF certificate engine for rickshaw & taxi meter testing",
  },
  {
    value: "100+",
    label: "LeetCode solved",
    detail: "Consistent practice in data structures, algorithms & problem solving",
  },
];

export const techMarqueeRowA = [
  "Next.js",
  "TypeScript",
  "React.js",
  "PostgreSQL",
  "Prisma ORM",
  "Redis",
  "Socket.IO",
  "BullMQ",
  "Node.js",
  "Express.js",
  "Turborepo",
  "Better Auth",
];

export const techMarqueeRowB = [
  "Tailwind CSS",
  "TanStack Query",
  "TanStack Table",
  "ShadCN UI",
  "Recharts",
  "Framer Motion",
  "MongoDB",
  "FastAPI",
  "SQLAlchemy",
  "Docker",
  "Google Cloud",
  "LangChain & RAG",
];

export const architectureLayers = [
  {
    id: "client",
    index: "01",
    label: "Frontend",
    title: "Fast, tactile interfaces that work offline and on mobile.",
    summary:
      "I treat frontend architecture like product engineering: predictable server-state caching, accessible primitives, data-heavy tables that stay responsive, and motion that clarifies state instead of delaying it.",
    technologies: [
      "Next.js App Router",
      "React.js",
      "TypeScript",
      "TanStack Query",
      "TanStack Table",
      "Redux Toolkit",
      "Tailwind CSS",
      "ShadCN UI",
      "Recharts",
      "Framer Motion",
    ],
    proof: [
      "Built Academic Admin & Alumni analytics dashboards with TanStack Table + Recharts for instant reporting.",
      "Shipped an offline-capable Next.js desktop exam app for licensed aviation institutes.",
      "Delivered animated marketing & incubation landing pages with responsive mobile-first layouts.",
    ],
    snippet: `// Cache ERP dashboard queries cleanly\nconst { data, isFetching } = useQuery({\n  queryKey: ["erp", "admissions", filters],\n  queryFn: () => fetchAdmissions(filters),\n  staleTime: 60_000,\n});`,
  },
  {
    id: "api",
    index: "02",
    label: "Backend & real-time",
    title: "Clean contracts, secure sessions, and live channels.",
    summary:
      "From REST APIs with pagination and strict validation to stateful WebSocket collaboration, I design backend endpoints so clients stay simple and failure modes stay explicit.",
    technologies: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Socket.IO",
      "Better Auth",
      "JWT & Sessions",
      "REST API Design",
      "PDF Generation",
    ],
    proof: [
      "Built real-time channels & direct messaging in SlackClone supporting 50+ users across 20+ channels.",
      "Implemented session-based auth with Better Auth and role-based channel controls.",
      "Automated PDF certificate generation pipelines in Auto Certify Software for meter testing.",
    ],
    snippet: `// Guarded WebSocket room join\nsocket.on("channel:join", async (id) => {\n  const ok = await assertMember(userId, id);\n  if (!ok) return socket.emit("error", 403);\n  socket.join(\`channel:\${id}\`);\n});`,
  },
  {
    id: "data",
    index: "03",
    label: "Data & caching",
    title: "Relational integrity paired with pragmatic Redis caching.",
    summary:
      "Schema modeling comes first. I use PostgreSQL + Prisma for transactional ERP and collaboration workflows, MongoDB for flexible document catalogs, and Redis for both caching and rate limiting.",
    technologies: [
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "MongoDB",
      "SQLite",
      "SQLAlchemy",
      "SQL",
    ],
    proof: [
      "Cut average ERP API response times by 20% and dashboard loads by 15% with targeted Redis caching.",
      "Modelled CRM, Student Library, and Admission Forms modules with Prisma + PostgreSQL.",
      "Enforced Redis rate limiting across SlackClone APIs to protect write-heavy endpoints.",
    ],
    snippet: `// Read-through Redis cache\nconst cached = await redis.get(key);\nif (cached) return JSON.parse(cached);\nconst fresh = await prisma.admission\n  .findMany({ where });\nawait redis.set(key, JSON.stringify(fresh), "EX", 120);\nreturn fresh;`,
  },
  {
    id: "infra",
    index: "04",
    label: "Queues & cloud",
    title: "Background jobs, monorepos, and practical AI tooling.",
    summary:
      "Slow work belongs off the request thread. I offload email invites and heavy tasks to BullMQ workers, organize full-stack apps in Turborepo monorepos, ship with Docker/CI, and explore RAG & agentic workflows.",
    technologies: [
      "BullMQ",
      "Turborepo",
      "Docker",
      "Google Cloud (GCS)",
      "GitHub Actions",
      "Vercel",
      "LangChain",
      "RAG & Agentic AI",
    ],
    proof: [
      "Processed 50+ async email-invite jobs via BullMQ and stored 50+ media uploads in GCP Cloud Storage.",
      "Structured SlackClone as a Turborepo monorepo with shared configs and clean app boundaries.",
      "Built Multi Research Agent using Python, LangChain, and MistralAI for automated report synthesis.",
    ],
    snippet: `// Offload email invites to BullMQ\nawait inviteQueue.add("send-invite", {\n  workspaceId,\n  email,\n  invitedBy: session.userId,\n}, { attempts: 3, backoff: { type: "exponential", delay: 2000 } });`,
  },
];

export const experiences = [
  {
    company: "Vighnotech",
    role: "Full Stack Developer",
    duration: "Nov 2024 – Present",
    location: "Mumbai, India",
    type: "Full-time",
    summary:
      "Shipping production web and desktop systems across aviation compliance, educational ERP, automated certification, and internal analytics.",
    highlights: [
      {
        metric: "~60% faster setup",
        text: "Designed and developed a DGCA & EASA-compliant Question Paper and Online Examination Platform for a licensed aviation institute — an offline-capable desktop application built with Next.js ensuring 100% regulatory compliance.",
      },
      {
        metric: "20% efficiency gain",
        text: "Engineered and maintained modules for an institutional ERP product covering TNP (Training & Placement), Student, Academic, CRM, Library, and Admission Forms using Next.js, Prisma, and PostgreSQL, automating interdepartmental data flows.",
      },
      {
        metric: "20% faster APIs",
        text: "Implemented Redis caching for frequently accessed ERP data, reducing average API response times by 20% and cutting dashboard load times by 15% for administrative users.",
      },
      {
        metric: "30% less manual work",
        text: "Developed an Auto Certify Software for meter testing using React, Node.js, and PDF generation, automating certificate creation for rickshaw and taxi meters.",
      },
      {
        metric: "Admin analytics",
        text: "Built analytics dashboards using TanStack Query, TanStack Table, Recharts, and ShadCN UI for Academic Admin and Alumni sections, improving reporting efficiency.",
      },
      {
        metric: "Animated web",
        text: "Deployed responsive landing pages for company Marketing and Incubation services using Next.js and Framer Motion, enhancing engagement with crisp interactive UI.",
      },
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "SQLite",
      "TanStack Query",
      "TanStack Table",
      "Recharts",
      "ShadCN UI",
      "Framer Motion",
    ],
  },
];

export const projects = [
  {
    slug: "slackclone-teamsync",
    index: "01",
    title: "SlackClone (TeamSync)",
    subtitle: "Real-time workspace collaboration platform in a Turborepo monorepo.",
    category: "Real-Time",
    categories: ["All", "Full-Stack", "Real-Time"],
    year: "2025",
    role: "Creator & Full Stack Engineer",
    context: "Personal Flagship Project",
    featured: true,
    image: "/image/slackClone.webp",
    schematic: null,
    summary:
      "A Slack-style collaboration platform architected as a Turborepo monorepo with Socket.IO real-time channels and DMs, rich-text document editing, role-based access, Redis rate limiting, BullMQ invite queues, GCP media storage, and Better Auth.",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Socket.IO",
      "BullMQ",
      "GCP Storage",
      "Better Auth",
      "Turborepo",
    ],
    metrics: [
      { value: "50+", label: "Active users tested" },
      { value: "20+", label: "Real-time channels" },
      { value: "50+", label: "GCP uploads & BullMQ jobs" },
    ],
    problem:
      "Team chat tools aren't just CRUD apps — they combine persistent relational state, low-latency fanout, file uploads, rate limiting, and slow side effects like email invites.",
    solution:
      "Separated frontend, backend, and shared packages in a Turborepo monorepo. Paired Socket.IO rooms with PostgreSQL + Prisma persistence, offloaded email invites to BullMQ workers, protected routes with Redis rate limiting, stored media in Google Cloud Storage, and locked sessions with Better Auth.",
    architecturePoints: [
      "Monorepo structure with shared TypeScript types and workspace pipelines via Turborepo.",
      "Role-based channel management with member permissions and rich-text document editor/viewer.",
      "Asynchronous email-invite queue powered by BullMQ + Redis with retries.",
      "Direct media upload pipeline targeting GCP Cloud Storage buckets.",
      "Session-based authentication with Better Auth and API rate limiting in Redis.",
    ],
    github: "https://github.com/chinmayGhadigaonkar/monorepo",
    live: "https://monorepo-frontend-delta.vercel.app/signin",
  },
  {
    slug: "multi-research-agent",
    index: "02",
    title: "Multi Research Agent",
    subtitle: "Autonomous AI workflow that gathers, synthesizes, and summarizes topics.",
    category: "AI / Agents",
    categories: ["All", "AI / Agents", "Full-Stack"],
    year: "2025",
    role: "Creator",
    context: "Applied AI Project",
    featured: true,
    image: "/image/multiReasearchAgent.webp",
    schematic: null,
    summary:
      "An agentic research assistant built with Python, LangChain, Streamlit, and MistralAI that accepts any topic, orchestrates multi-step gathering and analysis, and outputs structured research reports.",
    stack: ["Python", "LangChain", "MistralAI", "Streamlit", "Agentic AI"],
    metrics: [
      { value: "Multi-step", label: "Agentic research pipeline" },
      { value: "Live", label: "Deployed on Streamlit" },
      { value: "Automated", label: "Topic → report synthesis" },
    ],
    problem:
      "Deep background research across scattered web sources takes hours of manual collection, filtering, and summarizing.",
    solution:
      "Chained specialized research steps with LangChain and MistralAI inside a lightweight Streamlit interface so users enter a single topic and receive a distilled report.",
    architecturePoints: [
      "Modular LangChain orchestration separating collection, analysis, and synthesis.",
      "MistralAI inference layer tuned for concise, structured output.",
      "Clean single-input Streamlit web app deployed for immediate testing.",
    ],
    github: "https://github.com/chinmayGhadigaonkar/Multi-Research-Agent-",
    live: "https://multi-research-agent-test.streamlit.app/",
  },
  {
    slug: "mern-ecommerce-store",
    index: "03",
    title: "MERN E-Commerce Store",
    subtitle: "Full-stack storefront with paginated REST APIs and order lifecycle flow.",
    category: "Full-Stack",
    categories: ["All", "Full-Stack"],
    year: "2024",
    role: "Creator & Full Stack Developer",
    context: "Personal Project",
    featured: true,
    image: "/image/EcommerceStore.webp",
    schematic: null,
    summary:
      "A complete e-commerce platform built with React, Redux Toolkit, Express.js, and MongoDB featuring category filtering, cart management, paginated product endpoints, and end-to-end order processing.",
    stack: ["React.js", "Redux Toolkit", "Express.js", "MongoDB", "Node.js", "REST API"],
    metrics: [
      { value: "Paginated", label: "RESTful product APIs" },
      { value: "Redux", label: "Deterministic cart state" },
      { value: "Full Flow", label: "Catalog → order lifecycle" },
    ],
    problem:
      "Storefronts quickly get messy when filter state, cart mutations, and order statuses aren't decoupled cleanly between frontend and API layers.",
    solution:
      "Modeled clean MongoDB schemas and paginated Express.js REST endpoints paired with Redux Toolkit slices on the client for instant filtering, cart updates, and predictable order transitions.",
    architecturePoints: [
      "Paginated Express.js + MongoDB catalog endpoints with category filters.",
      "Centralized cart and session state managed with Redux Toolkit.",
      "Complete order lifecycle flow from checkout through tracking.",
    ],
    github: "https://github.com/chinmayGhadigaonkar/E-Commerce-Store",
    live: null,
  },
  {
    slug: "realtime-chat-app",
    index: "04",
    title: "Real-Time Chat App",
    subtitle: "Instant messaging web app powered by Socket.IO and the MERN stack.",
    category: "Real-Time",
    categories: ["All", "Real-Time", "Full-Stack"],
    year: "2024",
    role: "Creator",
    context: "Personal Project",
    featured: false,
    image: "/image/ChatApp.webp",
    schematic: null,
    summary:
      "A lightweight real-time chat application with authenticated user accounts and instant bidirectional messaging via Socket.IO over Express.js and MongoDB.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    metrics: [
      { value: "Socket.IO", label: "Live bidirectional messaging" },
      { value: "MERN", label: "Full-stack architecture" },
      { value: "Live", label: "Deployed on Vercel" },
    ],
    problem:
      "Polling REST APIs for chat introduces latency, wasted bandwidth, and awkward message ordering.",
    solution:
      "Used Socket.IO persistent connections paired with MongoDB persistence so messages arrive immediately and stay available across sessions.",
    architecturePoints: [
      "Authenticated login/signup flow backed by MongoDB.",
      "Event-driven Socket.IO message broadcast and delivery.",
      "Responsive React client deployed on Vercel.",
    ],
    github: "https://github.com/chinmayGhadigaonkar/Chat-App-Frontend",
    live: "https://chat-app-frontend-eight-orpin.vercel.app/login",
  },
  {
    slug: "learnup-lms",
    index: "05",
    title: "LearnUp LMS",
    subtitle: "Collaborative learning platform with Q&A, blogs, and AI chat.",
    category: "Full-Stack",
    categories: ["All", "Full-Stack", "AI / Agents"],
    year: "2024",
    role: "Creator",
    context: "Personal Project",
    featured: false,
    image: "/image/LernUp.webp",
    schematic: null,
    summary:
      "An interactive learning management platform built on the MERN stack uniting peer Q&A, blog articles, user profiles, and AI-assisted study chat.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    metrics: [
      { value: "Q&A + Blog", label: "Collaborative learning" },
      { value: "AI Chat", label: "Built-in study helper" },
      { value: "MERN", label: "End-to-end stack" },
    ],
    problem:
      "Students jump between separate apps for Q&A forums, study notes, blogs, and AI explanations.",
    solution:
      "Brought collaborative questions, blogging, profiles, and AI chat together inside one unified student portal.",
    architecturePoints: [
      "Unified navigation covering Questions, Blogs, Profiles, and AI Chat.",
      "MongoDB content modeling supporting community discussions.",
    ],
    github: "https://github.com/chinmayGhadigaonkar/LearnUp",
    live: null,
  },
  {
    slug: "inotebook",
    index: "06",
    title: "INotebook",
    subtitle: "Cloud-based personal note manager with authenticated CRUD and tags.",
    category: "Full-Stack",
    categories: ["All", "Full-Stack"],
    year: "2023",
    role: "Creator",
    context: "Personal Project",
    featured: false,
    image: "/image/INoteBook.webp",
    schematic: null,
    summary:
      "A secure cloud note-taking application with account authentication, tagged note organization, and instant full-stack CRUD synced to MongoDB.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    metrics: [
      { value: "JWT", label: "Secured user notes" },
      { value: "CRUD", label: "Instant tag-based sync" },
      { value: "Live", label: "Hosted on Render" },
    ],
    problem:
      "Simple local notes aren't accessible across devices or separated cleanly by topic.",
    solution:
      "Built a JWT-authenticated MERN app letting users create, edit, tag, and retrieve notes securely from any browser.",
    architecturePoints: [
      "Token-based authentication protecting per-user note collections.",
      "RESTful CRUD endpoints with clean React state updates.",
    ],
    github: "https://github.com/chinmayGhadigaonkar/INotebook",
    live: "https://inotebook-fww0.onrender.com/",
  },
  {
    slug: "barber-shop-landing-page",
    index: "07",
    title: "Barber Shop Landing Page",
    subtitle: "Responsive editorial booking showcase built with HTML, CSS & JS.",
    category: "Frontend",
    categories: ["All", "Frontend"],
    year: "2023",
    role: "Creator",
    context: "Frontend Craft Project",
    featured: false,
    image: "/image/BarberShop.webp",
    schematic: null,
    summary:
      "A sleek, responsive marketing landing page for a hair studio combining smooth navigation, bold display typography, and zero-framework performance.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    metrics: [
      { value: "0 deps", label: "Vanilla HTML/CSS/JS" },
      { value: "Responsive", label: "Mobile-first layout" },
      { value: "Live", label: "Hosted on Render" },
    ],
    problem:
      "Small local businesses need crisp, fast-loading promotional pages without bloated frontend bundles.",
    solution:
      "Crafted a lightweight, mobile-friendly landing page using semantic HTML, expressive CSS transitions, and minimal JavaScript.",
    architecturePoints: [
      "Pure semantic HTML5/CSS3 layout with zero framework overhead.",
      "Smooth slide-out mobile navigation drawer and hover interactions.",
    ],
    github: "https://github.com/chinmayGhadigaonkar/Barber-Shop-Landing-Page",
    live: "https://barber-shop-landing-page.onrender.com/",
  },
  {
    slug: "educational-erp-and-auto-certify",
    index: "08",
    title: "Educational ERP & Auto Certify",
    subtitle: "Institutional ERP spanning TNP, Student & Academic modules, plus automated PDF certification.",
    category: "Production Work",
    categories: ["All", "Full-Stack"],
    year: "2024 – Present",
    role: "Full Stack Developer @ Vighnotech",
    context: "Production System · Vighnotech",
    featured: true,
    image: null,
    schematic: "erp",
    summary:
      "Core ERP product engineering across TNP (Training & Placement), Student, Academic, CRM, Library, Admission Forms, and Alumni modules — paired with Redis caching and a standalone Auto Certify app that generates meter-testing PDF certificates automatically.",
    stack: [
      "Next.js",
      "React.js",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "TanStack Query",
      "TanStack Table",
      "Recharts",
      "ShadCN UI",
      "PDF Generation",
    ],
    metrics: [
      { value: "20%", label: "Faster API response" },
      { value: "15%", label: "Faster dashboard load" },
      { value: "30%", label: "Less manual cert work" },
    ],
    problem:
      "Administrators juggled fragmented workflows across TNP, Student, Academic, CRM, library, admissions, and alumni records while meter-testing centers spent significant manual hours producing compliance certificates.",
    solution:
      "Unified ERP modules on PostgreSQL + Prisma with Redis read-through caching and rich TanStack Table + Recharts analytics dashboards. Separately built Auto Certify using React, Node.js, and programmatic PDF generation.",
    architecturePoints: [
      "Targeted Redis caching layer reducing hot-path API latency by 20%.",
      "Server-state synchronization and pagination using TanStack Query & Table.",
      "Interactive administrative reporting dashboards powered by Recharts & ShadCN UI.",
      "Automated PDF certificate pipeline eliminating repetitive formatting errors.",
    ],
    github: null,
    live: null,
  },
  {
    slug: "dgca-easa-aviation-exam-platform",
    index: "09",
    title: "Aviation Exam & Question Platform",
    subtitle: "Offline-capable DGCA & EASA-compliant examination desktop software.",
    category: "Production Work",
    categories: ["All", "Full-Stack"],
    year: "2024 – 2025",
    role: "Full Stack Developer @ Vighnotech",
    context: "Production System · Vighnotech",
    featured: true,
    image: null,
    schematic: "aviation",
    summary:
      "Designed and built offline examination software for a licensed aviation institute to generate DGCA & EASA-compliant question papers and run regulated exams without relying on internet connectivity.",
    stack: [
      "Next.js",
      "Prisma",
      "SQLite",
      "Desktop Offline Runtime",
      "Compliance Engine",
      "Structured Logging",
    ],
    metrics: [
      { value: "100%", label: "DGCA & EASA compliance" },
      { value: "~60%", label: "Paper setup time saved" },
      { value: "Offline", label: "Zero-network reliability" },
    ],
    problem:
      "Aviation licensing institutes must strictly satisfy DGCA and EASA exam blueprint rules. Preparing compliant question papers manually was slow, error-prone, and could not depend on unstable internet connectivity during live assessments.",
    solution:
      "Engineered a self-contained, offline-capable Next.js desktop platform with rule-checked question paper generation, local persistence, audit logging, and an examination runner tailored for licensed institute operations.",
    architecturePoints: [
      "Automated blueprint validation enforcing DGCA & EASA compliance requirements.",
      "Offline-first storage layer with structured backend tracking logs.",
      "Streamlined question bank curation and exam assembly workflow.",
      "Built for non-technical examiners with fast, distraction-free desktop UX.",
    ],
    github: null,
    live: null,
  },
];

export const education = [
  {
    institution: "Shree L.R Tiwari College Of Engineering",
    degree: "B.E — Computer Science",
    score: "CGPA 8.94",
    duration: "2020 – 2024",
    location: "Mumbai, India",
  },
  {
    institution: "N.G.K Gokhale High School",
    degree: "H.S.C — Science",
    score: "70.46%",
    duration: "2018 – 2020",
    location: "Mumbai, India",
  },
];

export const skillGroups = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "SQL"],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "TanStack Query",
      "TanStack Table",
      "Tailwind CSS",
      "ShadCN UI",
      "Recharts",
      "Framer Motion",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "Prisma ORM",
      "FastAPI",
      "SQLAlchemy",
      "Socket.IO (WebSockets)",
      "BullMQ (Job Queues)",
      "JWT & Better Auth",
    ],
  },
  {
    category: "Databases & Caching",
    items: ["PostgreSQL", "MongoDB", "SQLite", "SQL", "Redis (Caching & Rate Limiting)"],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "Google Cloud Platform (GCS/S3)",
      "Docker",
      "GitHub Actions (CI/CD)",
      "Turborepo (Monorepo)",
      "Git",
      "Vercel",
    ],
  },
  {
    category: "AI / ML & Tools",
    items: [
      "LangChain",
      "Agentic AI",
      "RAG",
      "Claude",
      "Codex",
      "GitHub Copilot",
      "Gemini CLI",
      "Grok",
    ],
  },
];

export const certifications = [
  { title: "Frontend Developer (React) Certificate", issuer: "HackerRank" },
  { title: "React (Basic) Certificate", issuer: "HackerRank" },
  { title: "Introduction to Front-End Development", issuer: "Coursera" },
  { title: "Learning Java", issuer: "LinkedIn Learning" },
  { title: "Python For Beginners", issuer: "Udemy" },
];
