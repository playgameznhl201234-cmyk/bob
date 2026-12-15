"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "/help", label: "What we help with" },
  { href: "/about", label: "Meet Diana" },
  { href: "/questions", label: "Questions" },
  { href: "#contact", label: "Contact" },
];

/** `home` is false on inner pages, so the section links point back to the home page. */
export default function Header({ home = true }: { home?: boolean }) {
  const to = (href: string) => (!home && href.startsWith("#") ? `/${href}` : href);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = NAV_LINKS.filter((l) => l.href.startsWith("#")).map((link) =>
      document.getElementById(link.href.slice(1)),
    ).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href={to("#home")}
          aria-label="PainFreeDiana — back to top"
          className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={to(link.href)}
                aria-current={isActive ? "true" : undefined}
                className={`rounded px-1 py-2 text-sm font-semibold transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${
                  isActive
                    ? "text-brand underline decoration-teal-deep decoration-2 underline-offset-8"
                    : "text-ink"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <Button href={bookHref("nav")} size="sm" variant="accent">
            Book a free 30-min session
          </Button>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink transition-colors hover:bg-cream-deep focus-visible:outline-2 focus-visible:outline-brand lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile-nav"
            id="mobile-nav"
            aria-label="Main"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-t border-line bg-cream shadow-float lg:hidden"
          >
            <div className="px-4 pb-6 pt-2">
              <ul>
                {NAV_LINKS.map((link) => {
                  const isActive = active === link.href.slice(1);
                  return (
                    <li key={link.href}>
                      <a
                        href={to(link.href)}
                        aria-current={isActive ? "true" : undefined}
                        className={`block rounded-lg px-3 py-3 text-base font-semibold transition-colors hover:bg-cream-deep hover:text-brand ${
                          isActive ? "text-brand" : "text-ink"
                        }`}
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <Button
                href={bookHref("nav")}
                variant="accent"
                className="mt-3 w-full"
                onClick={() => setOpen(false)}
              >
                Book a free 30-min session
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
