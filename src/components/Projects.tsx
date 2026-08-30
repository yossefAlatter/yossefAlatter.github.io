"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, ExternalLink, FolderOpen } from "lucide-react";
import { StaggerGroup, StaggerItem } from "./Reveal";

const projects = [
  {
    title: "AI Content Automation Platform",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description:
      "Embedded AI chatbot agent with LLM function-calling tools, visual workflow builder, background job processing, and multi-database support.",
    tags: ["AI/LLM", "Real-time", "SaaS"],
  },
  {
    title: "Service Provider AI Gateway",
    stack: ["Next.js", "TypeScript", "React Query"],
    description:
      "API proxy gateway for AI services with custom input-converter architecture enabling video-to-frame vision analysis via ffmpeg.",
    tags: ["API", "ffmpeg", "OAuth"],
  },
  {
    title: "Telehealth Platform",
    stack: ["Next.js", "React 19", "Tailwind CSS"],
    description:
      "Responsive digital healthcare web app built on the Next.js App Router, static-optimized and containerized with multi-stage Docker builds.",
    tags: ["Healthcare", "Docker"],
  },
  {
    title: "Sief Weddding",
    stack: ["Next.js", "TypeScript"],
    description:
      "A live wedding website with modern design, deployed to production on Vercel.",
    tags: ["Live", "Vercel"],
    href: "https://siefweddding.vercel.app",
  },
];

function TiltCard({
  children,
}: {
  children: React.ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 240,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 240,
    damping: 20,
  });

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 [perspective:1200px]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 font-mono text-sm text-accent-soft">
            &lt;projects /&gt;
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Things I&apos;ve <span className="gradient-text animate-aurora">Built</span>
          </h2>
        </div>

        <StaggerGroup className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <TiltCard>
                <div className="gradient-border group flex h-full flex-col rounded-2xl">
                  <div className="glass flex h-full flex-col rounded-2xl p-7">
                    <div className="flex items-center justify-between">
                      <FolderOpen
                        size={30}
                        className="text-accent-soft transition-transform group-hover:scale-110"
                      />
                      {project.href && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Open live site"
                          className="rounded-lg border border-white/10 p-2 text-muted hover:border-accent/60 hover:text-foreground"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                    <h3 className="mt-5 flex items-center gap-1.5 text-xl font-semibold transition-colors group-hover:text-accent-soft">
                      {project.title}
                      <ArrowUpRight
                        size={18}
                        className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-accent-soft ring-1 ring-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}