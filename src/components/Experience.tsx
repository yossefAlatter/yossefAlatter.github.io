"use client";

import { Briefcase } from "lucide-react";
import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Experience({ dict }: { dict: Dictionary }) {
  const t = dict.experience;
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-16 text-center">
          <p className="mb-3 font-mono text-sm text-accent-soft">
            {t.section}
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            {t.title} <span className="gradient-text animate-aurora">{t.titleAccent}</span>
          </h2>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          {/* Left intro / deco */}
          <Reveal className="relative hidden lg:block">
            <div className="glass sticky top-28 rounded-2xl p-8">
              <Briefcase size={28} className="text-accent-soft" />
              <h3 className="mt-4 whitespace-pre-line text-2xl font-bold">
                {t.introTitle}
              </h3>
              <p className="mt-3 text-muted">{t.introBody}</p>
              <a
                href="#contact"
                className="mt-6 inline-block text-sm font-medium text-accent-soft underline-offset-4 hover:underline"
              >
                {t.workWithMe}
              </a>
            </div>
          </Reveal>

          {/* Timeline */}
          <div className="relative">
            <div className="timeline-line absolute top-0 h-full w-px bg-gradient-to-b from-accent via-accent-2/60 to-transparent ltr:left-[7px] rtl:right-[7px]" />
            <div className="space-y-10">
              {t.jobs.map((job) => (
                <Reveal key={job.role + job.company}>
                  <div className="relative ps-10">
                    <span
                      className={`absolute start-0 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                        job.current
                          ? "bg-emerald-400 animate-pulse-dot"
                          : "bg-accent/60"
                      }`}
                    />
                    <div className="gradient-border group rounded-2xl">
                      <div className="glass rounded-2xl p-6 transition-colors group-hover:border-transparent">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-lg font-semibold">{job.role}</h3>
                          {job.current && (
                            <span className="rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/30">
                              ● {t.current}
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
