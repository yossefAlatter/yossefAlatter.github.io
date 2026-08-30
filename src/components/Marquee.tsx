const items = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Redux",
  "GraphQL",
  "REST APIs",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Git",
  "Vue.js",
  "AWS",
  "CI/CD",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-4">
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