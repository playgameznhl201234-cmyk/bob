"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Reveal from "./Reveal";
import { FAQS } from "@/lib/faqs";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";

function FaqItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <li className="border-b border-line last:border-b-0">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-semibold text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-lg"
        >
          {question}
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"
            aria-hidden="true"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </motion.span>
        </button>
      </h3>
      {/* Always mounted. Unmounting the closed panel kept every answer out
          of the served HTML — invisible to crawlers and to in-page search —
          so it collapses to zero height instead. `inert` keeps a closed
          answer out of the accessibility tree and out of the tab order. */}
      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <p className="pb-5 pr-12 leading-relaxed text-ink-soft">{answer}</p>
      </motion.div>
    </li>
  );
}

export default function FAQ() {
  return (
    <Section
      id="faq"
      tone="warm"
      border="top"
      width="narrow"
      labelledBy="faq-heading"
    >
      <SectionHeading
        id="faq-heading"
        eyebrow="Common questions"
        title="Frequently asked questions"
      />
      <Reveal delay={100}>
        <ul className="mt-10">
          {FAQS.map((faq, i) => (
            <FaqItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              index={i}
            />
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
