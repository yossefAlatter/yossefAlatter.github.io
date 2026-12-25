"use client";

import { useEffect, useState } from "react";
import { Menu, X, Languages } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: dict.nav.about, href: `/${locale}#about` },
    { label: dict.nav.skills, href: `/${locale}#skills` },
    { label: dict.nav.experience, href: `/${locale}#experience` },
    { label: dict.nav.projects, href: `/${locale}#projects` },
    { label: dict.nav.contact, href: `/${locale}#contact` },
  ];

  const otherLocale = locale === "ar" ? "en" : "ar";
  // switch locale while preserving the rest of the path
  const switchedPath = pathname
    ? pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${otherLocale}`)
    : `/${otherLocale}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#07080c]/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href={`/${locale}#about`} className="group flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-mono text-sm font-bold text-white">
            y
          </span>
          <span className="font-semibold tracking-tight">
            yossef<span className="text-accent-soft">.dev</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 text-sm text-muted md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-gradient-to-r after:from-accent after:to-accent-2 after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
          <Link
            href={switchedPath}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-foreground/90 transition-colors hover:border-accent/50 hover:text-foreground"
            aria-label={dict.common.switchTo}
            title={dict.common.switchTo}
          >
            <Languages size={14} className="text-accent-soft" />
            {dict.common.languageShort}
          </Link>
          <a
            href={`/${locale}#contact`}
            className="glow-ring rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105"
          >
            {dict.nav.hireMe}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href={switchedPath}
            className="rounded-lg border border-white/10 p-2 text-foreground/90"
            aria-label={dict.common.switchTo}
            title={dict.common.switchTo}
          >
            <Languages size={18} />
          </Link>
          <button
            className="rounded-lg border border-white/10 p-2 text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label={dict.nav.menu}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#07080c]/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm text-muted hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`/${locale}#contact`}
              onClick={() => setOpen(false)}
              className="rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-center text-sm font-medium text-white"
            >
              {dict.nav.hireMe}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
