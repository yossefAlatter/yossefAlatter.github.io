import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/config";
import { projects, getProjectBySlug } from "@/lib/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuroraBlobs, GridBackground } from "@/components/Backgrounds";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    projects.map((p) => ({ lang, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const dict = await getDictionary(lang);
  const title = `${project.title[lang]} — ${dict.meta.ogTitle}`;
  return {
    title,
    description: project.summary[lang],
    openGraph: { title, description: project.summary[lang] },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const dict = await getDictionary(locale);
  const t = dict.projects;
  const BackIcon = locale === "ar" ? ArrowRight : ArrowLeft;

  return (
    <div className="relative min-h-screen">
      <AuroraBlobs />
      <GridBackground />
      <Navbar locale={locale} dict={dict} />

      <main className="mx-auto max-w-4xl px-6 pb-20 pt-32">
        <Link
          href={`/${locale}#projects`}
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <BackIcon size={16} />
          {t.backToProjects}
        </Link>

        <div className="mt-8">
          <p className="font-mono text-sm text-accent-soft">{t.section}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="gradient-text animate-aurora">{project.title[locale]}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {project.summary[locale]}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <span
                key={tag.en}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
              >
                {tag[locale]}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="glow-ring inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                <ExternalLink size={16} />
                {t.liveDemo}
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:bg-white/5"
              >
                <GithubIcon size={16} />
                {t.sourceCode}
              </a>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-6">
          <div className="glass rounded-2xl p-7">
            <h2 className="text-lg font-semibold">{t.overview}</h2>
            <p className="mt-3 leading-relaxed text-muted">
              {project.description[locale]}
            </p>
          </div>

          <div className="glass rounded-2xl p-7">
            <h2 className="text-lg font-semibold">{t.highlights}</h2>
            <ul className="mt-4 space-y-3">
              {project.highlights[locale].map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-soft" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-2xl p-7">
            <h2 className="text-lg font-semibold">{t.techStack}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-white/5 px-3 py-1.5 font-mono text-xs text-accent-soft ring-1 ring-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer dict={dict} />
    </div>
  );
}
