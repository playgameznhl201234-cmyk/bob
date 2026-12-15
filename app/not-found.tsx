import type { Metadata } from "next";
import SubPage from "@/components/SubPage";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found | PainFreeDiana" };

export default function NotFound() {
  return (
    <SubPage>
      <Section width="narrow" labelledBy="missing-heading" className="text-center">
        <SectionHeading
          id="missing-heading"
          as="h1"
          title="That page isn’t here"
          intro="The link may be old or mistyped. Everything else is one tap away."
        />
        <Button href="/" size="lg" className="mt-8">
          Go to the home page
        </Button>
      </Section>
    </SubPage>
  );
}
