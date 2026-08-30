"use client";

import { Briefcase } from "lucide-react";
import Reveal from "./Reveal";

const jobs = [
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
      "Optimized performance via code splitting, lazy loading, bundle analysis",
      "Collaborated cross-functionally from concept to production",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Mostaql.com",
    location: "Egypt",
    period: "May 2021 — Feb 2023",
    current: false,
    points: [
      "Delivered full-stack projects for startups and established businesses",
      "Wrote unit and integration tests with Jest for reliability",
      "Managed multiple concurrent projects on tight deadlines",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-16 text-center">
          <p className="mb-3 font-mono text-sm text-accent-soft">
            &lt;experience /&gt;
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            My <span className="gradient-text animate-aurora">Journey</span>
          </h2>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          {/* Left intro / deco */}
          <Reveal className="relative hidden lg:block">
            <div className="glass sticky top-28 rounded-2xl p-8">
              <Briefcase size={28} className="text-accent-soft" />
              <h3 className="mt-4 text-2xl font-bold">
                4+ years shipping
                <br />
                production web apps
              </h3>
              <p className="mt-3 text-muted">
                Across SaaS, e-commerce, and healthcare — always pushing for
                clean code and measurable results.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-block text-sm font-medium text-accent-soft underline-offset-4 hover:underline"
              >
                Work with me →
              </a>
            </div>
          </Reveal>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-[7px] top-0 h-full w-px bg-gradient-to-b from-accent via-accent-2/60 to-transparent" />
            <div className="space-y-10">
              {jobs.map((job) => (
                <Reveal key={job.role}>
                  <div className="relative pl-10">
                    <span
                      className={`absolute left-0 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                        job.current
                          ? "bg-emerald-400 animate-pulse-dot"
                          : "bg-accent/60"
                      }`}
                    />
                    <div className="gradient-border group rounded-2xl">
                      <div className="glass rounded-2xl p-6 transition-colors group-hover:border-transparent">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-lg font-semibold">
                            {job.role}
                          </h3>
                          {job.current && (
                            <span className="rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/30">
                              ● Current
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-accent-soft">
                          {job.company} · {job.location}
                        </p>
                        <p className="mt-1 font-mono text-xs text-muted">
                          {job.period}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {job.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-sm text-muted"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-soft" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}