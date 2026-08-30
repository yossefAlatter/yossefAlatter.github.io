import Link from "next/link";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks",
    items: [
      "Next.js (App Router, SSR, SSG, ISR)",
      "React.js",
      "Vue.js",
    ],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "Bootstrap", "SASS"],
  },
  {
    category: "State Management",
    items: ["Redux", "Zustand", "React Query", "Context API"],
  },
  {
    category: "API & Backend",
    items: ["RESTful APIs", "GraphQL", "Node.js", "Express.js"],
  },
  {
    category: "Testing",
    items: ["Jest", "React Testing Library", "Cypress"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "Docker", "GitHub Actions", "AWS"],
  },
];

const experience = [
  {
    role: "Frontend UI Developer",
    company: "AutomatedPros",
    location: "Remote",
    period: "Oct 2025 — Present",
    description:
      "Build scalable web applications with React, Next.js, and TypeScript. Develop AI-powered SaaS features, real-time dashboards, and integrate third-party APIs.",
  },
  {
    role: "Frontend Web Developer",
    company: "TreeSal",
    location: "Remote",
    period: "Feb 2023 — May 2025",
    description:
      "Built responsive web and e-commerce applications using TypeScript and Vue.js. Implemented Redux state management and reusable component libraries.",
  },
  {
    role: "Freelance Web Developer",
    company: "Mostaql.com",
    location: "Egypt",
    period: "May 2021 — Feb 2023",
    description:
      "Delivered full-stack web development projects for startups and established businesses, focusing on responsive design and clean, tested code.",
  },
];

const projects = [
  {
    title: "AI Content Automation Platform",
    stack: "Next.js · React · TypeScript · Tailwind CSS",
    description:
      "Embedded AI chatbot agent with LLM function-calling tools, visual workflow builder, and background job processing. Multi-database support with production Docker deployment.",
  },
  {
    title: "Telehealth Platform (MovyoHealth)",
    stack: "Next.js · React 19 · Tailwind CSS",
    description:
      "Responsive digital healthcare web app built on Next.js App Router, optimized with static generation and containerized with multi-stage Docker builds.",
  },
  {
    title: "Service Provider AI Gateway",
    stack: "Next.js · TypeScript · React Query",
    description:
      "API proxy gateway for AI services with a custom input-converter architecture, enabling video-to-frame analysis via ffmpeg and social media OAuth integrations.",
  },
  {
    title: "Sief Weddding",
    stack: "Next.js · TypeScript",
    description:
      "A wedding website built with Next.js and TypeScript. Live at siefweddding.vercel.app.",
    href: "https://siefweddding.vercel.app",
  },
];

function SkillChip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-foreground/80">
      {label}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link href="#about" className="font-semibold tracking-tight">
            yossef<span className="text-accent">.</span>
          </Link>
          <div className="hidden gap-6 text-sm text-muted sm:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-6">
        {/* Hero */}
        <section
          id="about"
          className="flex min-h-screen flex-col justify-center pt-20"
        >
          <p className="mb-4 text-sm font-medium tracking-widest text-accent">
            Hi, my name is
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Yossef Hafez Alatter.
          </h1>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-muted sm:text-6xl">
            I build things for the web.
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">
            Frontend Developer based in Egypt with over 4 years of experience.
            I specialize in building scalable, high-performance web applications
            with Next.js, React, and TypeScript — with a strong focus on clean
            code, responsive design, and great user experience.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-soft"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-white/40"
            >
              Get In Touch
            </a>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 py-24">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Tech Stack
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <SkillChip key={item} label={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 pb-24">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Experience
          </h2>
          <div className="mt-10 space-y-6">
            {experience.map((job) => (
              <div
                key={job.role}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{job.role}</h3>
                  <span className="font-mono text-xs text-muted">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-accent">
                  {job.company} · {job.location}
                </p>
                <p className="mt-3 leading-relaxed text-muted">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 pb-24">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Selected Projects
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {projects.map((project) => {
              const inner = (
                <>
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-1 font-mono text-xs text-accent">
                    {project.stack}
                  </p>
                  <p className="mt-3 leading-relaxed text-muted">
                    {project.description}
                  </p>
                </>
              );
              const card =
                "group block rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-accent/50";
              return project.href ? (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className={card}
                >
                  {inner}
                </a>
              ) : (
                <div key={project.title} className={card}>
                  {inner}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-24">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Let&apos;s Work Together
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted">
              I&apos;m currently open to frontend and full-stack opportunities.
              Whether you have a project in mind or just want to say hi, my
              inbox is always open.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:yossefalatter@gmail.com"
                className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-soft"
              >
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/yossef-alatter-4b865a1b6"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-6 py-3 text-sm font-medium transition-colors hover:border-white/40"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/yossefAlatter"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-6 py-3 text-sm font-medium transition-colors hover:border-white/40"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} Yossef Alatter · Built with Next.js &amp;
        Tailwind CSS
      </footer>
    </>
  );
}