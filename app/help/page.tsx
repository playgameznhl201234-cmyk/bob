import type { Metadata } from "next";
import SubPage from "@/components/SubPage";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import GoalCards from "@/components/GoalCards";
import { NOT_MEDICAL } from "@/lib/goals";

export const metadata: Metadata = {
  title: "What we help with | PainFreeDiana, Saskatoon",
  description:
    "Strength, returning to training and easing stiffness: how Diana Kovalenko coaches one-on-one in Saskatoon, starting with a free session.",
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
          intro="Pick the one that sounds most like you. Every path starts with the same free 30-minute session."
        />
        <GoalCards heading="h2" />
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-ink-soft">{NOT_MEDICAL}</p>
      </Section>
    </SubPage>
  );
}
