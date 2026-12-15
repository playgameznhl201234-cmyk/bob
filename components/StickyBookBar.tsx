"use client";

import { useEffect, useState } from "react";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

/**
 * Phone and tablet booking button at the bottom of the screen. It appears once the hero's own
 * button has scrolled away, and steps aside for the booking band, contact form and footer.
 */
export default function StickyBookBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setShow(visible.size === 0);
    });
    document.querySelectorAll("#hero-book, #book-band, #contact, #site-footer").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Book a session"
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream px-4 pt-3 transition-[translate,visibility] duration-250 ease-out lg:hidden ${
        show ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <Button href={bookHref("sticky")} className="w-full">
        Book a free 30-min session
      </Button>
    </aside>
  );
}
