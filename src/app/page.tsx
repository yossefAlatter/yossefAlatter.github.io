import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { AuroraBlobs, GridBackground } from "@/components/Backgrounds";

function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/10 py-10 text-center font-mono text-xs text-muted">
      <div className="mx-auto max-w-6xl px-6">
        <p className="gradient-text text-lg font-bold">
          yossef<span className="text-accent-soft">.dev</span>
        </p>
        <p className="mt-3">
          © {new Date().getFullYear()} Yossef Alatter · Crafted with Next.js,
          React &amp; Tailwind CSS
        </p>
        <p className="mt-1 text-muted/70">
          Designed &amp; built by me — every pixel and particle counts.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <div className="relative">
        <AuroraBlobs />
        <GridBackground />

        <Navbar />
        <Hero />
        <Marquee />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  );
}