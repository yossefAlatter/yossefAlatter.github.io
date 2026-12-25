import type { DictionarySchema } from "./schema";

const en: DictionarySchema = {
  meta: {
    title: "Yossef Alatter — Full-Stack Developer",
    description:
      "Full-Stack Developer based in Egypt. I build scalable, high-performance web applications with Next.js, React, TypeScript, and .NET.",
    ogTitle: "Yossef Alatter — Full-Stack Developer",
    ogDescription:
      "Full-Stack Developer building scalable web applications with Next.js, React, TypeScript, and .NET.",
  },
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    hireMe: "Hire Me",
    menu: "Menu",
  },
  hero: {
    badge: "Available for full-stack opportunities",
    hello: "HELLO, I AM",
    name: "Yossef",
    nameAccent: "Alatter",
    rolePrefix: "I build",
    typewriter: [
      "scalable web apps.",
      "full-stack Next.js products.",
      "responsive UIs.",
      "real-time dashboards.",
      "delightful experiences.",
    ],
    description:
      "Full-Stack Developer with 4+ years crafting high-performance web applications with Next.js, React, TypeScript, and .NET — clean code, responsive design, and delightful UX.",
    viewWork: "View My Work",
    getInTouch: "Get In Touch",
    findMe: "Find me",
    code: {
      name: "Yossef Alatter",
      role: "Full-Stack Developer",
      location: "Egypt",
      experience: "4+ years",
    },
  },
  marquee: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    ".NET",
    "C#",
    "ASP.NET Core",
    "Node.js",
    "REST APIs",
    "GraphQL",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "Git",
    "Vue.js",
  ],
  skills: {
    section: "<skills />",
    title: "My Toolbox,",
    titleAccent: "sharpened daily",
    description:
      "A full-stack toolkit honed over 4+ years of building production web applications — from pixel-perfect responsive UI to API design, backend services with .NET, and performance optimization.",
    stats: [
      { value: "4+", label: "Years Experience" },
      { value: "20+", label: "Projects Shipped" },
      { value: "3", label: "Industries Served" },
      { value: "100%", label: "Commitment" },
    ],
    note: "Obsessed with performance, accessibility, and pixel-perfect cross-browser consistency.",
    groups: [
      {
        category: "Frameworks",
        items: [
          { name: "Next.js (App Router · SSR · SSG · ISR)", level: 95 },
          { name: "React.js", level: 92 },
          { name: "Redux / Zustand / React Query", level: 88 },
          { name: "Vue.js", level: 80 },
        ],
      },
      {
        category: "Languages",
        items: [
          { name: "TypeScript", level: 90 },
          { name: "JavaScript (ES6+)", level: 92 },
          { name: "C# / .NET", level: 82 },
          { name: "HTML5 & CSS3", level: 94 },
        ],
      },
      {
        category: "Backend & APIs",
        items: [
          { name: "ASP.NET Core / .NET", level: 82 },
          { name: "Node.js / Express.js", level: 82 },
          { name: "RESTful APIs / GraphQL", level: 88 },
          { name: "PostgreSQL / MongoDB / SQL Server", level: 80 },
        ],
      },
      {
        category: "Tools & Delivery",
        items: [
          { name: "Git / GitHub", level: 92 },
          { name: "Docker & CI/CD (GitHub Actions)", level: 80 },
          { name: "Testing — Jest / RTL / Cypress", level: 78 },
          { name: "Optimization & Performance", level: 86 },
        ],
      },
    ],
  },
  experience: {
    section: "<experience />",
    title: "My",
    titleAccent: "Journey",
    introTitle: "4+ years shipping\nproduction web apps",
    introBody:
      "Across SaaS, e-commerce, healthcare, and education — always pushing for clean code and measurable results.",
    workWithMe: "Work with me →",
    current: "Current",
    jobs: [
      {
        role: "Frontend UI Developer",
        company: "AutomatedPros",
        location: "Remote",
        period: "Oct 2025 — Present",
        current: true,
        points: [
          "Build scalable, responsive web apps with React, Next.js, and TypeScript",
          "Develop AI-powered SaaS features, chatbot agents, and real-time dashboards",
          "Integrate third-party APIs and own features end-to-end",
          "Participate in code reviews and performance optimization",
        ],
      },
      {
        role: "Frontend Web Developer",
        company: "TreeSal",
        location: "Remote",
        period: "Feb 2023 — May 2025",
        current: false,
        points: [
          "Built responsive e-commerce applications with TypeScript and Vue.js",
          "Implemented Redux state management and reusable component libraries",
          "Optimized performance via code splitting, lazy loading, and bundle analysis",
          "Collaborated cross-functionally from concept to production",
        ],
      },
      {
        role: "Freelance Full-Stack Developer",
        company: "Mostaql.com",
        location: "Egypt",
        period: "May 2021 — Feb 2023",
        current: false,
        points: [
          "Delivered full-stack projects for startups and established businesses",
          "Built web applications end-to-end, from UI to APIs and databases",
          "Wrote unit and integration tests with Jest for reliability",
          "Managed multiple concurrent projects on tight deadlines",
        ],
      },
    ],
  },
  projects: {
    section: "<projects />",
    title: "Things I've",
    titleAccent: "Built",
    viewProject: "View project details",
    backToProjects: "Back to projects",
    liveDemo: "Live demo",
    sourceCode: "Source code",
    overview: "Overview",
    highlights: "Highlights",
    techStack: "Tech stack",
    notFound: "Project not found",
    notFoundDesc: "The project you're looking for doesn't exist.",
  },
  contact: {
    section: "<contact />",
    title: "Let's build something",
    titleAccent: "amazing",
    description:
      "I'm currently open to full-stack opportunities. Whether it's a project, a role, or just a hello — my inbox is always open. I'll get back to you as soon as I can.",
    location: "Al Minufiyah, Egypt · Available worldwide (remote)",
    sayHello: "Say Hello",
    labels: { email: "Email", phone: "Phone", linkedin: "LinkedIn", github: "GitHub" },
  },
  footer: {
    crafted: "© {year} Yossef Alatter · Crafted with Next.js, React & Tailwind CSS",
    built: "Designed & built by me — every pixel and particle counts.",
  },
  common: {
    language: "العربية",
    languageShort: "AR",
    switchTo: "التبديل إلى العربية",
  },
};

export default en;
