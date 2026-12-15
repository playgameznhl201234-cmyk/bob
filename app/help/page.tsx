import type { Metadata } from "next";
import Link from "next/link";
import SubPage from "@/components/SubPage";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { GOALS, NOT_MEDICAL } from "@/lib/goals";

export const metadata: Metadata = {
  title: "What we help with | PainFreeDiana, Saskatoon",
  description:
    "Strength, returning to training and easing stiffness: how Diana Kovalenko coaches one-on-one in Saskatoon, starting with a free assessment.",
};

export default function HelpIndex() {
  return (
    <SubPage>
      <Section labelledBy="help-heading">
        <SectionHeading
          id="help-heading"
          as="h1"
          eyebrow="What we help with"
          title="Start with what you want to get back to"
          intro="Pick the one that sounds most like you. Every path starts with the same free 30-minute assessment."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {GOALS.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/help/${g.slug}`}
                className="lift flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <h2 className="font-heading text-xl text-brand">{g.name}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{g.lead}</p>
                <span className="mt-5 font-semibold text-brand">Read more →</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-ink-soft">{NOT_MEDICAL}</p>
      </Section>
    </SubPage>
  );
}
