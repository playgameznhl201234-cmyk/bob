/* Real client testimonials. To add more, copy an entry and keep the format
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

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="pb-16 sm:pb-20">
      <h2
        id="testimonials-heading"
        className="mb-8 text-center text-sm font-bold uppercase tracking-widest text-teal-ink"
      >
        What clients say
      </h2>
      <ul className="mx-auto grid max-w-6xl gap-5 px-4 sm:px-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <li key={t.name}>
            <blockquote className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-line bg-white p-6 shadow-card">
              <p className="leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
              <footer className="font-bold text-teal-ink">{t.name}</footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
