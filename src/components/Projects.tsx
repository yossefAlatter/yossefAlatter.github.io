"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, ExternalLink, FolderOpen } from "lucide-react";
import { StaggerGroup, StaggerItem } from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { projects } from "@/lib/projects";
import Link from "next/link";

function TiltCard({ children }: { children: React.ReactNode }) {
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

export default function Projects({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const t = dict.projects;
  return (
    <section id="projects" className="relative py-24 sm:py-32 [perspective:1200px]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 font-mono text-sm text-accent-soft">
            {t.section}
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            {t.title} <span className="gradient-text animate-aurora">{t.titleAccent}</span>
          </h2>
        </div>

        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <TiltCard>
                <div className="gradient-border group flex h-full flex-col rounded-2xl">
                  <div className="glass flex h-full flex-col rounded-2xl p-7">
                    <div className="flex items-center justify-between">
                      <FolderOpen
                        size={30}
                        className="text-accent-soft transition-transform group-hover:scale-110"
                      />
                      <div className="flex items-center gap-2">
                        {project.href && (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={t.liveDemo}
                            className="rounded-lg border border-white/10 p-2 text-muted hover:border-accent/60 hover:text-foreground"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                    <Link href={`/${locale}/projects/${project.slug}`} className="mt-5 block flex-1">
                      <h3 className="flex items-center gap-1.5 text-xl font-semibold transition-colors group-hover:text-accent-soft">
                        {project.title[locale]}
                        <ArrowUpRight
                          size={18}
                          className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {project.summary[locale]}
                      </p>
                    </Link>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-accent-soft ring-1 ring-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-muted ring-1 ring-white/10">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag.en}
                          className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-muted"
                        >
                          {tag[locale]}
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
