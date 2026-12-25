import type { Dictionary } from "@/i18n/dictionaries";

export default function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear().toString();
  return (
    <footer className="relative mt-10 border-t border-white/10 py-10 text-center font-mono text-xs text-muted">
      <div className="mx-auto max-w-6xl px-6">
        <p className="gradient-text text-lg font-bold">
          yossef<span className="text-accent-soft">.dev</span>
        </p>
        <p className="mt-3">{dict.footer.crafted.replace("{year}", year)}</p>
        <p className="mt-1 text-muted/70">{dict.footer.built}</p>
      </div>
    </footer>
  );
}
