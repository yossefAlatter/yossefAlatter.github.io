"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Contact({ dict }: { dict: Dictionary }) {
  const t = dict.contact;
  const contactOptions = [
    {
      icon: Mail,
      label: t.labels.email,
      value: "yossefalatter@gmail.com",
      href: "mailto:yossefalatter@gmail.com",
    },
    {
      icon: Phone,
      label: t.labels.phone,
      value: "+20 102 792 5481",
      href: "tel:+201027925481",
    },
    {
      icon: LinkedinIcon,
      label: t.labels.linkedin,
      value: "linkedin.com/in/yossef-alatter",
      href: "https://www.linkedin.com/in/yossef-alatter-4b865a1b6",
    },
    {
      icon: GithubIcon,
      label: t.labels.github,
      value: "github.com/yossefAlatter",
      href: "https://github.com/yossefAlatter",
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left */}
          <Reveal>
            <p className="mb-3 font-mono text-sm text-accent-soft">
              {t.section}
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              {t.title}{" "}
              <span className="gradient-text animate-aurora">{t.titleAccent}</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              {t.description}
            </p>

            <div className="mt-8 flex items-center gap-2 text-sm text-muted">
              <MapPin size={16} className="shrink-0 text-accent-soft" />
              {t.location}
            </div>

            <a
              href="mailto:yossefalatter@gmail.com"
              className="glow-ring mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              <Send size={16} />
              {t.sayHello}
            </a>
          </Reveal>

          {/* Right: contact cards */}
          <Reveal delay={0.15}>
            <div className="grid gap-4">
              {contactOptions.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noreferrer"}
                  className="gradient-border group flex items-center gap-4 rounded-xl transition-transform hover:-translate-y-0.5"
                >
                  <div className="glass flex w-full items-center gap-4 rounded-xl p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-white transition-transform group-hover:scale-110">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted">
                        {label}
                      </p>
                      <p className="truncate font-medium text-foreground/90">
                        {value}
                      </p>
                    </div>
                    <span className="ms-auto text-accent-soft opacity-0 transition-opacity group-hover:opacity-100" dir="ltr">
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
