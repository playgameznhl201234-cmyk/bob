import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stories from "@/components/Stories";
import StudioGallery from "@/components/StudioGallery";
import Testimonials from "@/components/Testimonials";
import GoalCards from "@/components/GoalCards";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import Results from "@/components/Results";
import CtaBanner from "@/components/CtaBanner";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Consultation from "@/components/Consultation";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import StickyBookBar from "@/components/StickyBookBar";
import ConsultPopup from "@/components/ConsultPopup";
import { siteConfig } from "@/lib/config";
import { getGoogleRating } from "@/lib/google-reviews";
import { FAQS } from "@/lib/faqs";

/* LocalBusiness structured data — helps Google surface the site for local
   searches like "personal trainer Saskatoon". Once there are real Google
   reviews, this is also where an aggregateRating could be added. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.businessName,
  description:
    "One-on-one personal training in Saskatoon focused on training after injury, mobility, and strength.",
  url: siteConfig.url,
  founder: {
    "@type": "Person",
    name: siteConfig.trainerName,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Saskatoon",
    addressRegion: "SK",
    addressCountry: "CA",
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

export default async function Home() {
  const googleRating = await getGoogleRating();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero googleRating={googleRating} />
        <Section id="goals" labelledBy="goals-heading">
          <SectionHeading
            id="goals-heading"
            title="What do you want to get back to?"
            intro="You don’t need to push harder. You need a plan that honours your body, your history, and where you want to go."
          />
          <GoalCards heading="h3" />
        </Section>
        <Stories />
        <Testimonials />
        <StudioGallery />
        <HowItWorks />
        <Services />
        <Results />
        <About />
        <CtaBanner />
        <FAQ />
        <Consultation />
      </main>
      <Footer />
      <StickyBookBar />
      <ConsultPopup />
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
