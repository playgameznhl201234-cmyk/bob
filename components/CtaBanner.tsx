"use client";

import Reveal from "./Reveal";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

/** Closing call to action on a night band, with slowly drifting glows. */
export default function CtaBanner() {
  return (
    <section
      aria-label="Book a free assessment"
      className="relative overflow-hidden bg-night"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="drift absolute -left-16 -top-16 h-72 w-72 rounded-full bg-brand/50 blur-3xl" />
        <div className="drift absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-teal/20 blur-3xl [animation-delay:-5s]" />
        <div className="bob absolute left-[12%] top-[22%] h-6 w-6 rounded-full border-2 border-teal/50" />
        <div className="bob absolute right-[14%] top-[30%] h-4 w-4 rounded-full bg-coral/70 [animation-delay:-3s]" />
        <div className="bob absolute bottom-[18%] left-[26%] h-3 w-3 rounded-full bg-white/40 [animation-delay:-5s]" />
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
          <Button href={bookHref("banner")} variant="accent" size="lg" className="pulse-ring mt-8">
            Book your free assessment
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
