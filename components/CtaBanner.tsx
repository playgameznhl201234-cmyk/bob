"use client";

import Reveal from "./Reveal";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

/** Closing call to action on a night band, . */
export default function CtaBanner() {
  return (
    <section
      aria-label="Book a free 30-min session"
      className="relative overflow-hidden bg-night"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-brand/50 blur-3xl" />
        <div className="absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-teal/20 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="font-heading text-h2 text-white">
            Ready to feel stronger and move with confidence?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lead text-white/80">
            It starts with a free, friendly 30-minute conversation about where
            you are and where you&rsquo;d love to be.
          </p>
          <Button href={bookHref("banner")} variant="accent" size="lg" className="mt-8">
            Book a free 30-min session
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
