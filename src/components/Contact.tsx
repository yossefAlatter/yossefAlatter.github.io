"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const contactOptions = [
  {
    icon: Mail,
    label: "Email",
    value: "yossefalatter@gmail.com",
    href: "mailto:yossefalatter@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+20 102 792 5481",
    href: "tel:+201027925481",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/yossef-alatter",
    href: "https://www.linkedin.com/in/yossef-alatter-4b865a1b6",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/yossefAlatter",
    href: "https://github.com/yossefAlatter",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left */}
          <Reveal>
            <p className="mb-3 font-mono text-sm text-accent-soft">
              &lt;contact /&gt;
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="gradient-text animate-aurora">amazing</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              I&apos;m currently open to frontend and full-stack opportunities.
              Whether it&apos;s a project, a role, or just a hello — my inbox is
              always open. I&apos;ll get back to you as soon as I can.
            </p>

            <div className="mt-8 flex items-center gap-2 text-sm text-muted">
              <MapPin size={16} className="text-accent-soft" />
              Al Minufiyah, Egypt · Available worldwide (remote)
            </div>

            <a
              href="mailto:yossefalatter@gmail.com"
              className="glow-ring mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              <Send size={16} />
              Say Hello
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
                    <span className="ml-auto text-accent-soft opacity-0 transition-opacity group-hover:opacity-100">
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