import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";

const STRUGGLES = [
  {
    title: "Resting alone hasn't fixed it",
    body: "Time off, gentle stretching, maybe a foam roller — it eases for a while, then returns. Real relief comes from building strength around the cause, not just calming the symptom.",
    icon: (
      <>
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
      </>
    ),
  },
  {
    title: "Your progress has stalled",
    body: "Same routine, same nagging aches, month after month. Working harder rarely helps — what changes things is a plan shaped around your body and how it moves.",
    icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  },
  {
    title: "Generic plans don't fit you",
    body: "Programs from the internet were built for someone else's body and history. With clear direction that fits you, every session moves you forward — safely.",
    icon: (
      <>
        <path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.8-1.1 2-1.7 3.3-1.7H22" />
        <path d="m18 2 4 4-4 4" />
        <path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2" />
        <path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8" />
        <path d="m18 14 4 4-4 4" />
      </>
    ),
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

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {STRUGGLES.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <article className="lift h-full rounded-2xl border border-line bg-white p-7">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand"
                aria-hidden="true"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {s.icon}
                </svg>
              </span>
              <h3 className="mt-5 font-heading text-xl text-brand">
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{s.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-12 max-w-2xl text-center">
        <p className="text-lead text-ink">
          Your body is capable of so much more than you’ve been told.{" "}
          <span className="font-semibold text-brand">
            With a thoughtful assessment and a plan built around you, you can
            move freely, grow stronger, and truly enjoy it.
          </span>
        </p>
      </Reveal>
    </Section>
  );
}
