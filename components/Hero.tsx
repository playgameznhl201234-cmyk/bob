import Button from "./ui/Button";
import CountUp from "./CountUp";
import IntroVideo from "./IntroVideo";
import RotatingWord from "./RotatingWord";
import { bookHref } from "@/lib/config";
import type { GoogleRating } from "@/lib/google-reviews";

const PROOF = [
  "One-on-one, in person",
  "Adults and youth athletes",
  "Free 30-minute session",
];

/**
 * Night-blue hero: headline and booking button first (so booking never depends
 * on the video), the focal frame (studio photo, video once filmed) beside it on desktop and
 * directly below on phones. Entrance uses CSS keyframes that start visible (see .rise), so the
 * copy can never be stuck hidden.
 */
export default function Hero({ googleRating }: { googleRating?: GoogleRating | null }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-night text-white"
    >
      {/* ambient colour */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand/50 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(47,213,200,0.12),transparent_60%)]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 sm:pt-16 sm:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="text-center lg:text-left">
          <p className="rise inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-teal">
            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
            Personal training · Saskatoon
          </p>
          <h1
            id="hero-heading"
            className="rise mt-6 font-heading text-display text-white [--d:100ms] sm:text-[3.25rem] lg:text-[3.6rem]"
          >
            <span className="sr-only">Build strength and move with more confidence</span>
            <span aria-hidden="true">Build strength and move with{" "}</span>
            <span className="relative inline-block whitespace-nowrap">
              <RotatingWord words={["more confidence", "more freedom", "more ease"]} />
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="draw absolute -bottom-1 left-0 h-2.5 w-full text-coral"
              >
                <path
                  d="M2 8 C 40 2, 90 12, 130 6 S 185 4, 198 7"
                  pathLength="1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-xl text-lead text-white/80 [--d:200ms] lg:mx-0">
            One-on-one personal training for adults and youth athletes. Start
            with a free 30-minute, in-person session: Diana learns your
            goals, watches how you move, and maps your first four weeks.
          </p>

          <div className="rise mt-9 flex flex-col items-center gap-4 [--d:300ms] sm:flex-row sm:justify-center lg:justify-start">
            <Button
              href={bookHref("hero")}
              variant="accent"
              size="lg"
              className="w-full sm:w-auto"
            >
              Book a free 30-min session
            </Button>
            <Button
              href="#how-it-works"
              variant="onNight"
              size="lg"
              className="w-full sm:w-auto"
            >
              See how it works
            </Button>
          </div>
          <p className="rise mt-4 text-[15px] text-white/80 [--d:350ms]">
            30 minutes with Diana, in person. Free, with no commitment.
          </p>

          <ul className="rise mt-8 hidden flex-wrap justify-center gap-2 [--d:400ms] sm:flex lg:justify-start">
            {PROOF.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white/90"
              >
                {item}
              </li>
            ))}
          </ul>

          {googleRating && (
            <a
              href={googleRating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
            >
              <span className="text-amber-400" aria-hidden="true">★★★★★</span>
              <CountUp to={googleRating.rating} decimals={1} /> on Google ·{" "}
              <CountUp to={googleRating.count} /> review
              {googleRating.count === 1 ? "" : "s"}
            </a>
          )}
        </div>

        <div className="rise [--d:250ms]">
          <IntroVideo />
        </div>
      </div>

      {/* curve into the page */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="relative block h-8 w-full text-cream sm:h-12"
      >
        <path fill="currentColor" d="M0 48V20C240 0 480 0 720 12s480 20 720 4v32z" />
      </svg>
    </section>
  );
}
