"use client";

import { motion } from "motion/react";
import { ArrowDown, Mail, Sparkles } from "lucide-react";
import ParticleCanvas from "./ParticleCanvas";
import Typewriter from "./Typewriter";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const socials = [
  {
    icon: (props: { size?: number }) => <GithubIcon size={18} {...props} />,
    href: "https://github.com/yossefAlatter",
    label: "GitHub",
  },
  {
    icon: (props: { size?: number }) => <LinkedinIcon size={18} {...props} />,
    href: "https://www.linkedin.com/in/yossef-alatter-4b865a1b6",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:yossefalatter@gmail.com", label: "Email" },
];

const floatingBadges = [
  { label: "React", className: "top-6 -left-10", delay: "0s" },
  { label: "Next.js", className: "top-1/3 -right-8", delay: "1.5s" },
  { label: ".NET", className: "bottom-1/4 -left-12", delay: "0.8s" },
  { label: "TypeScript", className: "bottom-2 -right-10", delay: "2.2s" },
];

export default function Hero({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const t = dict.hero;
  const isAr = locale === "ar";
  return (
    <section id="about" className="relative flex min-h-screen items-center">
      <ParticleCanvas />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-28 md:grid-cols-2">
        {/* Left column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-muted"
          >
            <Sparkles size={14} className="text-accent-soft" />
            {t.badge}
            <span className="ml-1 inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-3 text-sm font-medium tracking-widest text-accent-soft"
          >
            {t.hello}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {t.name} <span className="gradient-text animate-aurora">{t.nameAccent}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 text-2xl font-semibold text-muted sm:text-3xl"
          >
            {t.rolePrefix} <Typewriter words={t.typewriter} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 max-w-md leading-relaxed text-muted"
          >
            {t.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="glow-ring group relative overflow-hidden rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t.viewWork}
                <ArrowDown
                  size={16}
                  className="transition-transform group-hover:translate-y-0.5"
                />
              </span>
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:bg-white/5"
            >
              {t.getInTouch}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex items-center gap-3"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-muted">
              {t.findMe}
            </span>
            <span className="h-px w-8 bg-white/15" />
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-muted transition-all hover:border-accent/50 hover:text-foreground hover:shadow-[0_0_20px_-6px_rgba(99,102,241,0.7)]"
              >
                <Icon />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right column: code window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden md:block"
        >
          <div className="gradient-border rounded-2xl">
            <div className="glass glow-ring overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-mono text-xs text-muted">
                  developer.ts
                </span>
              </div>
              <div className="p-6 font-mono text-[13px] leading-7" dir="ltr">
                <p>
                  <span className="text-fuchsia-400">const</span>{" "}
                  <span className="text-sky-300">developer</span>{" "}
                  <span className="text-muted">=</span>{" "}
                  <span className="text-emerald-300">{"{"}</span>
                </p>
                <p className="pl-5">
                  name: <span className="text-amber-300">&quot;{t.code.name}&quot;</span>,
                </p>
                <p className="pl-5">
                  role: <span className="text-amber-300">&quot;{t.code.role}&quot;</span>,
                </p>
                <p className="pl-5">
                  stack: <span className="text-emerald-300">[</span>
                  <span className="text-amber-300">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;React&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;.NET&quot;</span>
                  <span className="text-emerald-300">]</span>,
                </p>
                <p className="pl-5">
                  experience: <span className="text-amber-300">&quot;{t.code.experience}&quot;</span>,
                </p>
                <p className="pl-5">
                  location: <span className="text-amber-300">&quot;{t.code.location}&quot;</span>,
                </p>
                <p className="pl-5">
                  remote: <span className="text-orange-300">true</span>,
                </p>
                <p className="pl-5">
                  hireable: <span className="text-orange-300">()</span>{" "}
                  <span className="text-emerald-300">=&gt;</span>{" "}
                  <span className="text-orange-300">true</span>,
                </p>
                <p className="text-emerald-300">{"};"}</p>
                <p className="mt-1 text-muted">
                  <span className="text-sky-300">export</span> default{" "}
                  <span className="text-amber-300">developer</span>;
                </p>
              </div>
            </div>
          </div>

          {floatingBadges.map(({ label, className, delay }) => (
            <div
              key={label}
              className={`animate-float absolute ${className} rounded-xl border border-white/10 bg-[#0d1017]/90 px-4 py-2 font-mono text-xs text-foreground/90 shadow-xl backdrop-blur`}
              style={{ animationDelay: delay }}
            >
              <span className={`${isAr ? "ml-1.5" : "mr-1.5"} text-accent-2`}>▲</span>
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
