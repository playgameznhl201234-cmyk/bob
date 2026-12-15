import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import ContactForm from "./ContactForm";
import Button from "./ui/Button";
import { bookHref, siteConfig } from "@/lib/config";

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
        intro="Send Diana a note and she’ll reply within one business day. When you’re ready, book your free 30-minute session any time."
        align="left"
      >
      </SectionHeading>

      <Reveal delay={100}>
        <ContactForm />
        {siteConfig.bookingUrl && (
          <div className="mt-5 text-center">
            <Button href={bookHref("contact")} variant="accent" className="w-full sm:w-auto">
              Book a free 30-min session
            </Button>
          </div>
        )}
      </Reveal>
    </Section>
  );
}
