"use client";

import { useEffect, useState } from "react";

const words = [
  "scalable web apps.",
  "Next.js applications.",
  "responsive UIs.",
  "real-time dashboards.",
  "delightful experiences.",
];

export default function Typewriter() {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const timeout = setTimeout(
      () => {
        setText((prev) => {
          if (!deleting && prev.length < word.length) {
            return word.slice(0, prev.length + 1);
          }
          if (!deleting && prev.length === word.length) {
            setDeleting(true);
            return prev;
          }
          if (deleting && prev.length > 1) {
            return word.slice(0, prev.length - 1);
          }
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
          return prev;
        });
      },
      deleting ? 32 : 70,
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex]);

  return (
    <span className="relative inline-block min-w-[6ch] text-accent-soft">
      {text}
      <span className="ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.15em] animate-pulse bg-accent-soft" />
    </span>
  );
}