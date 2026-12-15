import Section from "./ui/Section";

/* Real client testimonials, word for word: do not edit the quotes. To add more, copy an entry and keep the format
   (quote + first name and last initial). */
const TESTIMONIALS = [
  {
    quote:
      "Diana has been working with my son for a few months and has shown so much improvement not only in his athletic ability but his confidence as well. She is great with kids and would highly recommend.",
    name: "Jennifer G.",
  },
  {
    quote:
      "Diana is very professional, has an individual technique for a client. 100% recommend.",
    name: "Andrei K.",
  },
  {
    quote:
      "Highly recommend Diana! My son injured his leg playing lacrosse, and Diana helped him immensely with his recovery. He is doing great now and continues to train with her to stay in top shape. Thank you so much, Diana, for your professional help and support!",
    name: "Elena S.",
  },
];

const [jennifer, andrei, elena] = TESTIMONIALS;

function Quote({ t, large }: { t: (typeof TESTIMONIALS)[number]; large?: boolean }) {
  return (
    <blockquote className="lift flex h-full flex-col rounded-2xl border border-line bg-white p-6 sm:p-8">
      <span aria-hidden="true" className="h-7 font-heading text-6xl leading-none text-teal">
        &ldquo;
      </span>
      <p className={`mt-3 flex-1 text-ink ${large ? "text-lg leading-relaxed lg:text-[1.4rem] lg:leading-[1.65]" : "leading-relaxed"}`}>
        {t.quote}
      </p>
      <footer className="mt-5 font-bold text-teal-ink">{t.name}</footer>
    </blockquote>
  );
}

export default function Testimonials() {
  return (
    <Section id="reviews" labelledBy="testimonials-heading">
      <h2 id="testimonials-heading" className="text-center font-heading text-h2 text-brand">
        What clients say
      </h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="grid gap-5 md:grid-rows-[1fr_auto]">
          <Quote t={jennifer} />
          <Quote t={andrei} />
        </div>
        <Quote t={elena} large />
      </div>
    </Section>
  );
}
