"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Fades content in as it scrolls into view.
 *
 * Content is VISIBLE BY DEFAULT and only hidden once we've positively confirmed it sits
 * below the fold. Any uncertainty (no layout yet, no IntersectionObserver, a hash link
 * straight to a section) leaves it visible. A missed animation is a nit; a permanently
 * blank section is a broken site.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const rect = el.getBoundingClientRect();
    // A zero-size rect means layout isn't ready; leave it visible.
    if (rect.height === 0 && rect.width === 0) return;
    if (rect.top <= window.innerHeight * 0.92) return;

    el.dataset.reveal = "wait";
    const show = () => {
      el.dataset.reveal = "in";
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    const observer = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && show(), {
      rootMargin: "0px 0px -60px 0px",
    });
    observer.observe(el);
    // Backstop in case the observer never reports (throttled tab, etc.).
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
