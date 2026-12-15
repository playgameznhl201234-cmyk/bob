import type { Metadata } from "next";
import SubPage from "@/components/SubPage";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import QuestionSearch from "@/components/QuestionSearch";
import { FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Questions | PainFreeDiana, Saskatoon personal training",
  description:
    "Answers to common questions about one-on-one personal training with Diana Kovalenko in Saskatoon and the free 30-minute session.",
};

// DRAFT: the extra answers below are written only from facts already on the site.
// Diana to approve before this page goes live.
const EXTRA = [
  {
    question: "Is the 30-minute session really free?",
    answer: "Yes. The 30-minute session is free, with no pressure to sign up for anything afterwards.",
  },
  {
    question: "How do I book my free session?",
    answer:
      "Use the Book a free 30-min session button on any page. You choose a time, shown in Saskatoon time, and the exact location details are sent to you after you book.",
  },
  {
    question: "Can a parent book for their teen?",
    answer: "Yes. The booking form lets a parent book for their teen, and sessions for minors are arranged with a parent or guardian.",
  },
  {
    question: "Will I leave with a plan?",
    answer: "You leave with an outline of what your first four weeks could look like, whether or not you decide to train with Diana.",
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
          title="Everything people ask before they start"
          intro="Type a word to find your answer. Can't find it? Send Diana a message from the contact section."
        />
        <div className="mt-10">
          <QuestionSearch items={[...FAQS, ...EXTRA]} />
        </div>
      </Section>
    </SubPage>
  );
}
