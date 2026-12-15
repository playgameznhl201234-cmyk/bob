"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

const NAV_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/help", label: "What we help with" },
  { href: "/about", label: "Meet Diana" },
  { href: "/questions", label: "Questions" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver((e) => setAtContact(e[0].isIntersecting), {
      rootMargin: "-40% 0px -55% 0px",
    });
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  // While the phone menu is open: the page behind stays put and out of reach, Escape closes it,
  // and turning the device to a wide screen closes it too.
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    behind.forEach((el) => (el.inert = open));
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => setOpen(false);
    wide.addEventListener("change", onWide);
    window.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", onWide);
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  const isCurrent = (href: string) => {
    if (href === "/#contact") return path === "/" && atContact;
    if (href === "/#home") return path === "/" && !atContact;
    return path === href || path.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/#home" aria-label="PainFreeDiana, home" className="rounded" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className={`flex min-h-11 items-center text-[15px] font-semibold underline decoration-2 underline-offset-8 transition-colors duration-200 hover:text-brand ${
                isCurrent(link.href) ? "text-brand decoration-teal-deep" : "text-ink decoration-transparent"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button href={bookHref("nav")} size="sm">
            Book a free session
          </Button>
        </nav>

        <button
          ref={toggle}
          type="button"
          className="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink transition-colors hover:bg-cream-deep lg:hidden"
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
            aria-hidden="true"
          >
            <path d={open ? "M18 6 6 18M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Phone menu"
        inert={!open}
        className={`absolute inset-x-0 top-full grid overflow-hidden bg-cream transition-[grid-template-rows,visibility] duration-250 ease-out lg:hidden ${
          open ? "visible grid-rows-[1fr] border-b border-line shadow-float" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="max-h-[calc(100dvh-4rem)] min-h-0 overflow-y-auto px-4">
          <ul className="pt-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className={`flex min-h-14 items-center text-lg font-semibold ${isCurrent(link.href) ? "text-brand" : "text-ink"}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={bookHref("nav")} size="lg" className="my-5 w-full" onClick={() => setOpen(false)}>
            Book a free 30-min session
          </Button>
        </div>
      </nav>
    </header>
  );
}
