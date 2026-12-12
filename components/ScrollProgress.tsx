"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";

/** Thin turquoise reading-progress bar pinned to the very top of the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();

  // Purely decorative — nothing on the page depends on it, so visitors who
  // ask for reduced motion don't get a bar sliding around as they scroll.
  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-teal-deep via-teal to-coral"
    />
  );
}
