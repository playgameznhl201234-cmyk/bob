import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";

const STEPS = [
  {
    title: "Your free 30 minutes",
    body: "Diana asks about your goals and looks at how you move. You leave with an outline of your first four weeks, whether or not you train with her.",
  },
  {
    title: "A plan that’s yours",
    body: "If you’d like to keep going, you get a program built around your body, your goals and your schedule.",
  },
  {
    title: "Coaching beside you",
    body: "You train one-on-one. Diana watches your technique and adjusts each session to how you feel that day.",
  },
  {
    title: "Building from there",
    body: "She keeps track of your strength and mobility, and changes the plan as you get stronger.",
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-heading" width="prose">
      <SectionHeading id="how-heading" title="How it works" />
      <ol className="timeline relative mt-12">
        <span aria-hidden="true" className="absolute bottom-8 left-[1.375rem] top-10 w-0.5 -translate-x-1/2 bg-line-strong md:left-1/2" />
        <span
          aria-hidden="true"
          className="timeline-fill absolute bottom-8 left-[1.375rem] top-10 w-0.5 origin-top -translate-x-1/2 bg-teal-deep md:left-1/2"
        />
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative pb-6 pl-16 last:pb-0 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
            <span
              aria-hidden="true"
              className="absolute left-0 top-5 flex h-11 w-11 items-center justify-center rounded-full border-4 border-cream bg-brand font-heading text-lg text-white md:left-1/2 md:-translate-x-1/2"
            >
              {i + 1}
            </span>
            <div
              className={`lift rounded-2xl border border-line bg-white p-6 shadow-card ${
                i % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-2"
              }`}
            >
              <h3 className="font-heading text-xl text-brand">{step.title}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
