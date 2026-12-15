import type { Metadata } from "next";
import Image from "next/image";
import SubPage from "@/components/SubPage";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import BrandName from "@/components/BrandName";
import { bookHref } from "@/lib/config";
import { NOT_MEDICAL } from "@/lib/goals";

export const metadata: Metadata = {
  title: "Meet Diana Kovalenko | Personal Trainer in Saskatoon",
  description:
    "Meet Diana Kovalenko, a Saskatoon personal trainer who coaches adults and youth athletes one-on-one. Book a free 30-minute assessment.",
};

// DRAFT: wording is the About text already on the home page, reused as is.
export default function AboutPage() {
  return (
    <SubPage>
      <Section labelledBy="about-page-heading" innerClassName="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <Image
          src="/images/diana.jpg"
          alt="Diana Kovalenko, personal trainer, in her Saskatoon studio"
          width={960}
          height={1120}
          priority
          className="mx-auto aspect-[6/7] w-full max-w-sm rounded-2xl border border-line object-cover shadow-card"
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-ink">Meet the trainer</p>
          <h1 id="about-page-heading" className="mt-3 font-heading text-h2 text-balance text-brand">
            Hi, I&rsquo;m Diana Kovalenko
          </h1>
          <div className="mt-5 space-y-4 text-lead text-ink-soft">
            <p>
              I&rsquo;m a Saskatoon-based personal trainer who specializes in one thing: helping people who hurt get
              strong again. Young athletes rebuilding after an injury, desk workers with stubborn backs, new moms
              rebuilding their core, and adults over 55 who refuse to slow down.
            </p>
            <p>
              A lot of my work is with teens and youth athletes, coming back from a sports injury or building the
              strength and movement quality that prevents the next one. Parents tell me the confidence their kids gain
              matters as much as the physical progress.
            </p>
            <p>
              I built <BrandName /> because I kept meeting people who&rsquo;d been told to simply &ldquo;rest&rdquo; or
              &ldquo;stop&rdquo; and who deserved so much more. I believe the right movement, guided with care, is one
              of the most powerful ways to feel better, grow stronger, and trust your body again.
            </p>
          </div>
          <Button href={bookHref("visit")} variant="accent" size="lg" className="mt-8 w-full sm:w-auto">
            Book a free assessment
          </Button>
        </div>
      </Section>

      <Section tone="warm" labelledBy="about-way-heading" width="prose">
        <SectionHeading id="about-way-heading" eyebrow="How Diana coaches" title="Understand you first, then train" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            ["Understanding you first", "Nobody gets a workout on day one. We start by understanding how you move and what your body needs."],
            ["Grounded in what works", "No quick fixes or fleeting trends, just caring, thoughtful coaching grounded in solid principles of movement and strength."],
            ["Working with your body", "We work with your body, not against it, so progress is steady and you feel supported."],
          ].map(([t, b]) => (
            <li key={t} className="lift rounded-2xl border border-line bg-white p-6 shadow-card">
              <h3 className="font-heading text-lg text-brand">{t}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{b}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-ink-soft">{NOT_MEDICAL}</p>
      </Section>
    </SubPage>
  );
}
