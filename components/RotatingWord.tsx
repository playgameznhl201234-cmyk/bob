"use client";

import { useEffect, useState } from "react";

const WORDS = ["more confidence", "more freedom", "more ease"];
const TURNS = WORDS.length * 2; // twice round, then it rests on the first

/** Cycles the end of the headline a couple of times, then stops. Still for anyone who asked for less motion. */
export default function RotatingWord() {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (turn >= TURNS || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setTurn(turn + 1), 2200);
    return () => clearTimeout(id);
  }, [turn]);

  return (
    <span aria-hidden="true" className="inline-grid justify-items-center lg:justify-items-start">
      {WORDS.map((word, i) => {
        const on = turn % WORDS.length === i;
        return (
          <span
            key={word}
            className={`relative col-start-1 row-start-1 whitespace-nowrap text-teal-deep transition-[opacity,translate] duration-500 ease-out ${
              on ? "" : "translate-y-3 opacity-0"
            }`}
          >
            {word}
            <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full text-teal">
              <path
                d="M2 8 C 40 2, 90 12, 130 6 S 185 4, 198 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        );
      })}
    </span>
  );
}
