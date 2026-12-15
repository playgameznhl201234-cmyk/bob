"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";

// The client agreed to these two photos being shown (told to us by the family, December 2026).
// Only add another person here once they, or a parent for a minor, have agreed in writing.
const RESULT = {
  before: "/images/progress-before.webp",
  after: "/images/progress-after.webp",
  beforeAlt: "Client performing a seated good morning with a light dumbbell at the start of training",
  afterAlt: "The same client performing a barbell seated good morning with Diana coaching alongside",
};

// The drag gesture needs the animation library, so it loads only as the photos come near.
const BeforeAfter = dynamic(() => import("./BeforeAfter"), { ssr: false, loading: () => <Still /> });

function Still() {
  return (
    <div className="relative aspect-[3/4] w-full">
      <Image src={RESULT.after} alt={RESULT.afterAlt} fill sizes="(max-width: 640px) 100vw, 480px" className="object-cover" />
    </div>
  );
}

export default function Results() {
  const frame = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver((e) => e[0].isIntersecting && setNear(true), { rootMargin: "800px" });
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="results" tone="warm" border="top" labelledBy="results-heading">
      <SectionHeading
        id="results-heading"
        eyebrow="Client results"
        title="Real people, real progress"
        intro="Different bodies, different starting points. Every one supported with care, patience, and a plan made just for them."
      />
      <figure
        ref={frame}
        className="mx-auto mt-10 max-w-md overflow-hidden rounded-2xl border border-line bg-white shadow-card"
      >
        {near ? <BeforeAfter {...RESULT} /> : <Still />}
        <figcaption className="p-6">
          <span className="block font-heading text-xl text-brand">Seated good morning progression</span>
          <span className="mt-2 block text-[15px] leading-relaxed text-ink-soft">
            From a light dumbbell and a cautious hinge to a loaded barbell with confident control. Drag the slider to
            compare.
          </span>
        </figcaption>
      </figure>
      <p className="mx-auto mt-6 max-w-md text-center text-sm leading-relaxed text-ink-soft">
        One person&rsquo;s experience, shared with his permission. It isn&rsquo;t a promise of the results you will get.
      </p>
    </Section>
  );
}
