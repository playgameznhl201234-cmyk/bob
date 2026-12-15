"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Cycles the end of the headline. The full headline stays in the page text for
 * screen readers and crawlers (see Hero), and every word is laid out invisibly
 * in one grid cell so the line never changes width or jumps.
 */
export default function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2800);
    return () => clearInterval(id);
  }, [reduce, words.length]);

  return (
    <span className="inline-grid align-bottom" aria-hidden="true">
      {words.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {w}
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="shimmer col-start-1 row-start-1 whitespace-nowrap text-teal"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
