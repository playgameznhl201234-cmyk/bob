"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Section from "./ui/Section";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";
import SectionHeading from "./ui/SectionHeading";

const STEPS = [
  {
    title: "A free 30-minute session, in person",
    body: "Diana asks about your goals and watches how you move. You leave with an outline of your first four weeks, whether or not you decide to train with her.",
  },
  {
    title: "Your personalized plan",
    body: "You get a program shaped around your body, your goals, and your schedule — thoughtfully designed for you, never a one-size-fits-all template.",
  },
  {
    title: "Coaching by your side",
    body: "We train together, one-on-one in Saskatoon. Every session is guided and adjusted to how you're feeling, so you keep progressing with confidence.",
  },
  {
    title: "Celebrate your progress",
    body: "We track what matters — strength, mobility, how you feel — and evolve your plan as you grow, so your wins keep building.",
  },
];

/**
 * A vertical timeline: a line fills as you scroll and each step's card sits on
 * alternating sides on wide screens (one column on phones). Same four steps as
 * before; the look is inspired by a scroll-animated timeline on 21st.dev, written
 * from scratch for this site. The line is a scaled bar (compositor only) and is
 * simply full for anyone who asked for less motion.
 */
export default function HowItWorks() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section id="how-it-works" labelledBy="how-heading" width="prose">
      <SectionHeading
        id="how-heading"
        title="How it works"
        intro="A simple, supportive process — the same caring approach for every client, always meeting you exactly where you are."
      />

      <ol ref={list} className="relative mt-14">
        {/* track + progress line */}
        <span aria-hidden="true" className="absolute bottom-3 left-[1.375rem] top-3 w-0.5 bg-line md:left-1/2 md:-translate-x-1/2" />
        <motion.span
          aria-hidden="true"
          style={reduce ? undefined : { scaleY: fill }}
          className="absolute bottom-3 left-[1.375rem] top-3 w-0.5 origin-top bg-teal-deep md:left-1/2 md:-translate-x-1/2"
        />
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative pb-10 pl-16 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 flex h-11 w-11 items-center justify-center rounded-full border-4 border-cream bg-brand font-heading text-lg text-white shadow-card md:left-1/2 md:-translate-x-1/2"
            >
              {i + 1}
            </span>
            <div className={`lift rounded-2xl border border-line bg-white p-6 shadow-card ${i % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}>
              <h3 className="font-heading text-xl text-brand">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 text-center">
        <Button href={bookHref("visit")} variant="accent" size="lg" className="w-full sm:w-auto">
          Book a free 30-min session
        </Button>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
          Ongoing training prices are private. Diana explains them at your free session, with no pressure.
        </p>
      </div>
    </Section>
  );
}
