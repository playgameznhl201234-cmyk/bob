import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import Section from "./ui/Section";
import { Arrow } from "./ui/Button";

const FACTS = [
  ["Works on", "Strength, mobility, returning to training"],
  ["Coaches", "Adults and youth athletes, one at a time"],
  ["Speaks", "English and Ukrainian"],
];

export default function About() {
  return (
    <Section
      id="about"
      tone="warm"
      labelledBy="about-heading"
      innerClassName="grid items-center gap-8 md:grid-cols-[5fr_6fr] md:gap-12 lg:gap-16"
    >
      <Image
        src="/images/diana-portrait.jpg"
        alt="Diana Kovalenko, personal trainer, in her studio"
        width={816}
        height={952}
        sizes="(min-width: 1152px) 470px, (min-width: 768px) 45vw, 100vw"
        className="aspect-[5/5.4] w-full rounded-3xl object-cover shadow-card"
      />
      <Reveal>
        <h2 id="about-heading" className="font-heading text-h2 text-brand">
          Hi, I’m Diana
        </h2>
        <div className="mt-4 space-y-4 text-lead text-ink-soft">
          <p>
            I work with people one at a time: young athletes training for their sport, desk workers with stiff
            backs, new moms, and adults over 55 who refuse to slow down.
          </p>
          <p>
            I kept meeting people who’d been told to simply “rest” or “stop”. So I ask what you’d like to be able to
            do, I watch how you move, and we build from there.
          </p>
        </div>
        <dl className="mt-6 border-t border-line-strong">
          {FACTS.map(([term, value]) => (
            <div key={term} className="grid grid-cols-[6rem_1fr] gap-3 border-b border-line-strong py-3">
              <dt className="text-ink-soft">{term}</dt>
              <dd className="font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        <Link
          href="/about"
          className="group mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-deep"
        >
          More about Diana <Arrow />
        </Link>
      </Reveal>
    </Section>
  );
}
