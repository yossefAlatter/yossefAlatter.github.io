"use client";

import { motion } from "motion/react";
import { Braces, Gauge, Layers, Toolbox, Zap } from "lucide-react";
import Reveal, { StaggerGroup, StaggerItem } from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

const icons = [Layers, Braces, Zap, Toolbox];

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

export default function Skills({ dict }: { dict: Dictionary }) {
  const t = dict.skills;
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          {/* Left: heading + stats */}
          <div>
            <Reveal>
              <p className="mb-3 font-mono text-sm text-accent-soft">
                {t.section}
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                {t.title}{" "}
                <span className="gradient-text animate-aurora">
                  {t.titleAccent}
                </span>
              </h2>
              <p className="mt-5 leading-relaxed text-muted">{t.description}</p>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-2 gap-4">
              {t.stats.map((stat) => (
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
                <p className="text-sm text-muted">{t.note}</p>
              </div>
            </Reveal>
          </div>

          {/* Right: skill groups */}
          <StaggerGroup className="grid gap-5 sm:grid-cols-2">
            {t.groups.map((group, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <StaggerItem
                  key={group.category}
                  className="gradient-border group rounded-2xl"
                >
                  <div className="glass h-full rounded-2xl p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-white">
                        <Icon size={19} />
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
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
