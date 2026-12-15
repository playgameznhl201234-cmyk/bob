"use client";

import { motion } from "motion/react";
import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

const FEATURES = [
  "A look at how you move and your history, so the plan fits you",
  "Supportive, hands-on technique coaching every session",
  "Intensity guided week to week, always at your pace",
  "Progress celebrated — strength, mobility, and how you feel",
  "Adults and youth athletes warmly welcome",
];

export default function Services() {
  return (
    <Section id="services" tone="warm" border="y" labelledBy="services-heading">
      <SectionHeading
        id="services-heading"
        eyebrow="Services"
        title="One-on-one coaching in Saskatoon"
        intro="We train together, face to face — with encouragement, attention, and every session shaped around how your body feels that day."
      />

      <Reveal delay={100}>
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="lift mx-auto mt-12 max-w-2xl rounded-2xl border border-line bg-white p-8 shadow-card"
        >
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand"
            aria-hidden="true"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.4 14.4 9.6 9.6" />
              <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
              <path d="m21.5 21.5-1.4-1.4" />
              <path d="M3.9 3.9 2.5 2.5" />
              <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
            </svg>
          </span>
          <h3 className="mt-5 font-heading text-2xl text-brand">
            In-person personal training
          </h3>
          <ul className="mt-5 space-y-3">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex gap-3">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/20 text-teal-ink"
                  aria-hidden="true"
                >
                  <svg
                    width="13"
                    height="13"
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
                <span className="text-[15px] leading-relaxed text-ink-soft">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
          <Button href={bookHref("visit")} className="mt-8">
            Book a free 30-min session
          </Button>
        </motion.article>
      </Reveal>
    </Section>
  );
}
