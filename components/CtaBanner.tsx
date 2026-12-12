"use client";

import Reveal from "./Reveal";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

/** Post-social-proof call to action, placed after the results section. */
export default function CtaBanner() {
  return (
    <section aria-label="Book a free assessment" className="bg-brand">
      <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-16">
        <Reveal>
          <h2 className="font-heading text-h2 text-white">
            Ready to feel your best?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lead text-cream/90">
            It starts with a free, friendly conversation about where you are
            and where you&rsquo;d love to be.
          </p>
          <Button href={bookHref("banner")} variant="accent" size="lg" className="mt-7">
            Book your free assessment
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
