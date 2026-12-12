import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import ContactForm from "./ContactForm";
import { siteConfig } from "@/lib/config";

const INCLUDED = [
  {
    title: "A 30-minute in-person assessment",
    body: "We meet face to face in Saskatoon — after you reach out, we'll text you the time and location details.",
  },
  {
    title: "A caring movement & history check",
    body: "We look at how you move and how you're feeling, so any guidance is based on your body — never a generic questionnaire.",
  },
  {
    title: "A look at your first four weeks",
    body: "You'll leave with a clear picture of what your first four weeks of training could look like.",
  },
];

export default function Consultation() {
  return (
    <Section
      id="contact"
      tone="warmDeep"
      border="top"
      labelledBy="contact-heading"
      innerClassName="grid items-start gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <SectionHeading
        id="contact-heading"
        eyebrow="Free assessment"
        title="Prefer to message Diana?"
        intro="Send a note and she’ll reply within one business day to set up your free assessment. Here’s what it includes:"
        align="left"
      >
        <ul className="mt-8 space-y-5">
          {INCLUDED.map((item) => (
            <li key={item.title} className="flex gap-4">
              <span
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal/20 text-teal-ink"
                aria-hidden="true"
              >
                <svg
                  width="15"
                  height="15"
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
              <p className="leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">
                  {item.title}.
                </span>{" "}
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </SectionHeading>

      <Reveal delay={100}>
        <ContactForm />
        {siteConfig.bookingUrl && (
          <p className="mt-5 text-center text-sm text-ink-soft">
            Prefer to skip the form?{" "}
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
            >
              Book your assessment time directly
            </a>
          </p>
        )}
      </Reveal>
    </Section>
  );
}
