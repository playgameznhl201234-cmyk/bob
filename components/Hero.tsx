"use client";

import Reveal from "./Reveal";
import Button from "./ui/Button";
import CountUp from "./CountUp";
import type { GoogleRating } from "@/lib/google-reviews";

function Stars() {
  return (
    <span className="flex text-amber-500" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l2.92 6.9 7.08.6-5.4 4.73 1.62 6.97L12 17.5 5.78 21.2 7.4 14.23 2 9.5l7.08-.6L12 2z" />
        </svg>
      ))}
    </span>
  );
}

export default function Hero({
  googleRating,
}: {
  googleRating?: GoogleRating | null;
}) {
  return (
    <section id="home" aria-labelledby="hero-heading">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pb-20 sm:pt-24">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-ink">
            One-on-one personal training · Saskatoon
          </p>
          <h1
            id="hero-heading"
            className="mt-5 font-heading text-display text-brand"
          >
            Move{" "}
            <span className="whitespace-nowrap">pain-free</span>
            {", feel strong, and thrive"}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lead text-ink-soft">
            Supportive, personalized coaching that helps you build lasting
            strength, mobility, and confidence — so you can move well and feel
            your best for years to come.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#contact" size="lg" className="w-full sm:w-auto">
              Book a free consultation
            </Button>
            <Button
              href="#services"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              See services
            </Button>
          </div>

          {googleRating ? (
            <a
              href={googleRating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-brand"
            >
              <Stars />
              <CountUp to={googleRating.rating} decimals={1} /> on Google ·{" "}
              <CountUp to={googleRating.count} /> review
              {googleRating.count === 1 ? "" : "s"}
            </a>
          ) : (
            /* Shown until Google reviews are connected via
               GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID (see README.md) — the
               real star rating and review count replace this automatically. */
            <p className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-ink-soft">
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full bg-teal/20 text-teal-ink"
                aria-hidden="true"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              Free consultation · No pressure, no commitment
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
