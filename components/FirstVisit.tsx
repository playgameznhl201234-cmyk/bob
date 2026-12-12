import Image from "next/image";
import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import { bookHref, siteConfig } from "@/lib/config";

const STEPS = [
  {
    title: "Diana asks about your goals",
    body: "What you want to get back to, what you want to feel stronger doing, and anything that has been holding you back.",
  },
  {
    title: "She watches how you move",
    body: "A few simple movements, so any guidance is based on your body today, never a generic questionnaire.",
  },
  {
    title: "You see your first four weeks",
    body: "You leave with an idea of what your first four weeks of training could look like, whether or not you decide to train with her.",
  },
];

export default function FirstVisit() {
  return (
    <Section id="first-visit" labelledBy="first-visit-heading" innerClassName="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <Reveal>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-cream-deep shadow-card">
          <Image
            src={siteConfig.firstVisitPhoto}
            alt="The gym in Saskatoon where Diana coaches her one-on-one sessions"
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover object-[50%_30%]"
          />
        </div>
      </Reveal>
      <SectionHeading
        id="first-visit-heading"
        eyebrow="Your first visit"
        title="A free 30-minute assessment, in person"
        intro="It's a relaxed conversation and a look at how you move. Here's what happens:"
        align="left"
      >
        <ol className="mt-8 space-y-5">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <p className="leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">{step.title}.</span>{" "}
                {step.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">
          Ongoing training prices are private. Diana is happy to explain
          pricing at your assessment, with no pressure.
        </p>
        <Button href={bookHref("visit")} variant="accent" size="lg" className="mt-7 w-full sm:w-auto">
          Book a free assessment
        </Button>
      </SectionHeading>
    </Section>
  );
}
