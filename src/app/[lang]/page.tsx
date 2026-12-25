import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { AuroraBlobs, GridBackground } from "@/components/Backgrounds";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  return (
    <div className="relative">
      <AuroraBlobs />
      <GridBackground />

      <Navbar locale={locale} dict={dict} />
      <Hero locale={locale} dict={dict} />
      <Marquee dict={dict} />
      <Skills dict={dict} />
      <Experience dict={dict} />
      <Projects locale={locale} dict={dict} />
      <Contact dict={dict} />
      <Footer dict={dict} />
    </div>
  );
}
