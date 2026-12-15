import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";

const STRUGGLES = [
  {
    title: "Resting alone hasn't fixed it",
    body: "It eases for a while, then returns. Real relief comes from building strength around the cause.",
  },
  {
    title: "Your progress has stalled",
    body: "Working harder rarely helps. A plan shaped around how your body moves does.",
  },
  {
    title: "Generic plans don't fit you",
    body: "Programs from the internet were built for someone else's body and history.",
  },
];

export default function Problem() {
  return (
    <Section tone="warm" border="y" labelledBy="problem-heading">
      <SectionHeading
        id="problem-heading"
        title="Does this sound like you?"
        intro="You don’t need to push harder or do more. You need a plan that honours your body, your history, and where you want to go."
      />

      <ul className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-3 md:gap-10">
        {STRUGGLES.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <li>
              <h3 className="font-heading text-xl text-brand">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
