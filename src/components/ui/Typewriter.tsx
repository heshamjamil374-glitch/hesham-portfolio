"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type TypewriterProps = {
  words: string[];
  className?: string;
};

const VISIBLE_MS = 2500;
const TRANSITION_S = 0.5;

export function Typewriter({ words, className }: TypewriterProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, VISIBLE_MS);
    return () => clearInterval(id);
  }, [words.length]);

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className="relative inline-grid">
      {/* Invisible sizer reserves width so surrounding layout never shifts */}
      <span aria-hidden className="invisible whitespace-nowrap [grid-area:1/1]">
        {longest}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
          transition={{ duration: TRANSITION_S, ease: [0.16, 1, 0.3, 1] }}
          className={`whitespace-nowrap [grid-area:1/1] ${className ?? ""}`}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
