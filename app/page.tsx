import Hero from "@/components/Hero";
import GoalCards from "@/components/GoalCards";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Results from "@/components/Results";
import HowItWorks from "@/components/HowItWorks";
import StudioGallery from "@/components/StudioGallery";
import CtaBanner from "@/components/CtaBanner";
import FAQ from "@/components/FAQ";
import Consultation from "@/components/Consultation";
import Header from "@/components/Header";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Footer from "@/components/Footer";
import StickyBookBar from "@/components/StickyBookBar";
import { siteConfig } from "@/lib/config";
import { FAQS } from "@/lib/faqs";

/* City only, on purpose: the street address stays off the public site. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.businessName,
  description:
    "One-on-one personal training for adults and youth athletes: strength, mobility and returning to training.",
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  areaServed: { "@type": "City", name: "Saskatoon" },
  knowsLanguage: ["en", "uk"],
  founder: {
    "@type": "Person",
    name: siteConfig.trainerName,
  },
  sameAs: [siteConfig.instagram, siteConfig.facebook],
};

/* The accordion collapses each answer to zero height, so this is what makes
   the FAQ content machine-readable. Generated from the same source the
   accordion renders, so the two can't drift. */
const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Section id="goals" labelledBy="goals-heading" className="border-t border-line">
          <SectionHeading id="goals-heading" title="What do you want to get back to?" />
          <GoalCards heading="h3" />
        </Section>
        <About />
        <Testimonials />
        <Results />
        <HowItWorks />
        <StudioGallery />
        <FAQ />
        <CtaBanner />
        <Consultation />
      </main>
      <Footer />
      <StickyBookBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
    </>
  );
}
