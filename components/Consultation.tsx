import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import ContactForm from "./ContactForm";
import { bookHref } from "@/lib/config";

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
        title="Have a question first?"
        intro={
          <>
            Send Diana a note and she’ll reply within one business day. Ready already?{" "}
            <a href={bookHref("contact")} className="font-semibold text-brand-deep underline underline-offset-4">
              Pick a time for your free session
            </a>
            .
          </>
        }
        align="left"
      >
      </SectionHeading>

      <Reveal delay={100}>
        <ContactForm />
      </Reveal>
    </Section>
  );
}
