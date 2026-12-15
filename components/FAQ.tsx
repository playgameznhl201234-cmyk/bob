import Faqs from "./Faqs";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import { FAQS } from "@/lib/faqs";

export default function FAQ() {
  return (
    <Section id="faq" width="narrow" labelledBy="faq-heading">
      <SectionHeading id="faq-heading" title="Good questions" className="mb-8" />
      <Faqs items={FAQS} />
    </Section>
  );
}
