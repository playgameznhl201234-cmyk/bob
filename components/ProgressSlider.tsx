"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

// The client agreed to these two photos being shown (told to us by the family, December 2026).
// Only add another person here once they, or a parent for a minor, have agreed in writing.
const RESULT = {
  before: "/images/progress-before.webp",
  after: "/images/progress-after.webp",
  beforeAlt: "Client performing a seated good morning with a light dumbbell at the start of training",
  afterAlt: "The same client performing a barbell seated good morning with Diana coaching alongside",
};

// The drag gesture needs the animation library, so the photo shows first and the slider follows.
const BeforeAfter = dynamic(() => import("./BeforeAfter"), { ssr: false, loading: () => <Still /> });

function Still() {
  return (
    <div className="relative aspect-[3/4] w-full">
      <Image
        src={RESULT.after}
        alt={RESULT.afterAlt}
        fill
        preload
        fetchPriority="high"
        sizes="(max-width: 640px) 100vw, 480px"
        className="object-cover"
      />
    </div>
  );
}

/** The hero's before and after: drag, tap, or use the arrow keys to compare. */
export default function ProgressSlider() {
  return (
    <figure className="mx-auto w-full max-w-[25rem] overflow-hidden rounded-3xl border border-line bg-white shadow-float">
      <BeforeAfter {...RESULT} />
      <figcaption className="px-5 py-4">
        <span className="block font-heading text-lg text-brand">Seated good morning progression</span>
        <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
          One client&rsquo;s progress with Diana, shared with his permission. Results vary.
        </span>
      </figcaption>
    </figure>
  );
}
