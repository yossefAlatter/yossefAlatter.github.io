import type { Dictionary } from "@/i18n/dictionaries";

export default function Marquee({ dict }: { dict: Dictionary }) {
  const row = [...dict.marquee, ...dict.marquee];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-4" dir="ltr">
      <div className="animate-marquee flex w-max gap-10">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-muted"
          >
            {item}
            <span className="text-accent-soft opacity-60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
