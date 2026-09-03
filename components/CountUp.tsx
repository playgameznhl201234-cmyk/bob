"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { animate, useReducedMotion } from "motion/react";

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * A number that counts up from zero the first time it scrolls into view.
 *
 * Follows the same fail-open rule as Reveal: the FINAL value renders by
 * default, and we only rewind to zero once we've positively confirmed the
 * number sits below the fold and can be animated. Anything uncertain — no
 * layout yet, no IntersectionObserver, reduced motion, a throttled tab —
 * simply shows the real number. A missed count-up is a nit; a stat frozen
 * at "0" is a broken page.
 *
 * Usage:
 *   <CountUp to={4.9} decimals={1} />
 *   <CountUp to={120} suffix="+" />
 */
export default function CountUp({
  to,
  decimals = 0,
  duration = 1.4,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number;
  decimals?: number;
  duration?: number;
  prefix?: ReactNode;
  suffix?: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(to);
  const [armed, setArmed] = useState(false);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;
    if (typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    // A zero-size rect means layout isn't ready — leave the real number up.
    if (rect.height === 0 && rect.width === 0) return;
    // Only rewind what is genuinely below the fold.
    if (rect.top <= window.innerHeight * 0.92) return;

    setValue(0);
    setArmed(true);
  }, [reduceMotion]);

  useEffect(() => {
    if (!armed) return;
    const el = ref.current;
    if (!el) return;

    let controls: ReturnType<typeof animate> | undefined;
    let settle: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      if (controls) return;
      controls = animate(0, to, {
        duration,
        ease: "easeOut",
        onUpdate: setValue,
        onComplete: () => setValue(to),
      });
      // If the frame loop never runs (backgrounded tab, throttled device),
      // land on the real number anyway rather than sitting at zero.
      settle = setTimeout(() => setValue(to), (duration + 1) * 1000);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start();
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);

    // Backstop in case the observer never reports (throttled tab, etc.).
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
        start();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      controls?.stop();
      if (settle) clearTimeout(settle);
    };
  }, [armed, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {/* tabular figures keep the width steady while the digits change */}
      <span className="tabular-nums">{value.toFixed(decimals)}</span>
      {suffix}
    </span>
  );
}
