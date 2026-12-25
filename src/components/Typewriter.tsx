"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const word = words[wordIndex % words.length];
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
          return "";
        });
      },
      deleting ? 32 : 70,
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  // reset when words change (locale switch)
  useEffect(() => {
    setText("");
    setWordIndex(0);
    setDeleting(false);
  }, [words]);

  return (
    <span className="relative inline-block min-w-[6ch] text-accent-soft">
      {text}
      <span className="ms-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.15em] animate-pulse bg-accent-soft" />
    </span>
  );
}
