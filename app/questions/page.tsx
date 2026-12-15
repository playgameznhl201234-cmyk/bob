import type { Metadata } from "next";
import SubPage from "@/components/SubPage";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import QuestionSearch from "@/components/QuestionSearch";
import { FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Questions | PainFreeDiana",
  description:
    "Answers to common questions about one-on-one personal training with Diana Kovalenko and the free 30-minute session.",
};

// DRAFT: the extra answers below are written only from facts already on the site.
// Diana to approve before this page goes live.
const EXTRA = [
  {
    question: "Is the 30-minute session really free?",
    answer: "Yes, and there's no pressure to sign up for anything afterwards.",
  },
  {
    question: "How do I book my free session?",
    answer: "Use any booking button on this site. Pick a day, pick a time, and add your name and contact details.",
  },
  {
    question: "Can a parent book for their teen?",
    answer: "Yes. Choose “My teen” when you book, and add your own name as the parent or guardian.",
  },
];

export default function QuestionsPage() {
  return (
    <SubPage>
      <Section width="narrow" labelledBy="questions-heading">
        <SectionHeading
          id="questions-heading"
          as="h1"
          eyebrow="Questions"
          title="What people ask before they start"
          intro="Search for a word, or open any question below."
        />
        <div className="mt-10">
          <QuestionSearch items={[...FAQS, ...EXTRA]} />
        </div>
      </Section>
    </SubPage>
  );
}
