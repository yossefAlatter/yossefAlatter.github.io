"use client";

import { motion } from "motion/react";
import { Braces, Gauge, Layers, Toolbox, Zap } from "lucide-react";
import Reveal, { StaggerGroup, StaggerItem } from "./Reveal";

const skillGroups: {
  icon: typeof Braces;
  category: string;
  items: { name: string; level: number }[];
}[] = [
  {
    icon: Layers,
    category: "Frameworks",
    items: [
      { name: "Next.js (App Router · SSR · SSG · ISR)", level: 95 },
      { name: "React.js", level: 92 },
      { name: "Redux / Zustand / React Query", level: 88 },
      { name: "Vue.js", level: 80 },
    ],
  },
  {
    icon: Braces,
    category: "Languages",
    items: [
      { name: "TypeScript", level: 90 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "HTML5 & CSS3", level: 94 },
      { name: "Tailwind CSS / Bootstrap / SASS", level: 92 },
    ],
  },
  {
    icon: Zap,
    category: "API & Backend",
    items: [
      { name: "RESTful API Integration", level: 90 },
      { name: "GraphQL", level: 74 },
      { name: "Node.js / Express.js", level: 82 },
      { name: "PostgreSQL / MongoDB", level: 78 },
    ],
  },
  {
    icon: Toolbox,
    category: "Tools & Delivery",
    items: [
      { name: "Git / GitHub / Bitbucket", level: 92 },
      { name: "Docker & CI/CD (GitHub Actions)", level: 80 },
      { name: "Testing — Jest / RTL / Cypress", level: 78 },
      { name: "Optimization & Performance", level: 86 },
    ],
  },
];

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "20+", label: "Projects Shipped" },
  { value: "3", label: "Industries Served" },
  { value: "100%", label: "Commitment" },
];

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-foreground/85">{name}</span>
        <span className="font-mono text-xs text-accent-soft">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent-3"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          {/* Left: heading + stats */}
          <div>
            <Reveal>
              <p className="mb-3 font-mono text-sm text-accent-soft">
                &lt;skills /&gt;
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                My Toolbox,{" "}
                <span className="gradient-text animate-aurora">
                  sharpened daily
                </span>
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                A focused frontend stack honed over 4+ years of building
                production web applications — from pixel-perfect responsive UI
                to API integration and performance optimization.
              </p>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="group glass rounded-xl p-5 transition-all hover:-translate-y-1">
                    <div className="text-3xl font-bold gradient-text">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-muted">{stat.label}</div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <Reveal delay={0.1}>
              <div className="glass mt-6 flex items-center gap-3 rounded-xl p-4">
                <Gauge size={20} className="shrink-0 text-accent-soft" />
                <p className="text-sm text-muted">
                  Obsessed with performance, accessibility, and pixel-perfect
                  cross-browser consistency.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: skill groups */}
          <StaggerGroup className="grid gap-5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <StaggerItem
                key={group.category}
                className="gradient-border group rounded-2xl"
              >
                <div className="glass h-full rounded-2xl p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-white">
                      <group.icon size={19} />
                    </span>
                    <h3 className="font-semibold">{group.category}</h3>
                  </div>
                  <div className="space-y-4">
                    {group.items.map((item) => (
                      <SkillBar
                        key={item.name}
                        name={item.name}
                        level={item.level}
                      />
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}