/* NOT RENDERED: its media was removed until each client (or a parent) has agreed in writing. */
import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import ResultVideo from "./ResultVideo";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

/**
 * Two client stories right under the hero: one adult, one youth athlete.
 *
 * Every field must be a VERIFIED fact, and `permission` must be true (Diana
 * and the client, or the parent of a minor, agreed to share the footage and
 * the story). A story that is incomplete shows a clear "[Diana to confirm]"
 * marker locally, and in PRODUCTION the whole section stays hidden until every
 * story is complete, so a placeholder can never go live by accident.
 *
 * Already on the site before this section existed (so treated as known):
 *  - adult: the seated good morning progression and its before/after caption
 *  - youth: the clip's label, "from ankle pain to playing lacrosse confidently"
 */
type Story = {
  who: string;
  video: string;
  poster: string;
  label: string;
  wanted: string | null;
  worked: string | null;
  changed: string | null;
  permission: boolean;
};

const STORIES: Story[] = [
  {
    who: "Adult client",
    video: "/videos/progression.mp4",
    poster: "/videos/progression.jpg",
    label: "Adult client: seated good morning progression, before and after",
    wanted: null, // PLACEHOLDER: what this client wanted to get back to
    worked: "The seated good morning progression: building the hinge step by step.",
    changed:
      "From a light dumbbell and a cautious hinge to a loaded barbell with confident control.",
    permission: false, // PLACEHOLDER: set true once Diana and the client agree
  },
  {
    who: "Youth athlete",
    video: "/videos/ankle-to-lacrosse.mp4",
    poster: "/videos/ankle-to-lacrosse.jpg",
    label: "Youth athlete: from ankle pain to playing lacrosse confidently",
    wanted: "To get back to playing lacrosse.",
    worked: null, // PLACEHOLDER: what Diana worked on with this athlete
    changed: "From ankle pain to playing lacrosse confidently.",
    permission: false, // PLACEHOLDER: parent/guardian and Diana agree
  },
];

const TBD = "[Diana to confirm]";
const complete = (s: Story) => s.wanted && s.worked && s.changed && s.permission;

export default function Stories() {
  if (process.env.NODE_ENV === "production" && !STORIES.every(complete)) {
    return null;
  }
  return (
    <Section id="stories" tone="warm" border="y" labelledBy="stories-heading">
      <SectionHeading
        id="stories-heading"
        eyebrow="Client stories"
        title="What training with Diana looks like"
        intro="Two real clients, what they wanted to get back to, and what changed."
      />
      <div className="rail mt-12 md:[grid-template-columns:repeat(2,minmax(0,1fr))] md:gap-8">
        {STORIES.map((s, i) => (
          <Reveal key={s.who} delay={i * 100} className="h-full md:!flex-none">
            <article className="lift flex h-full flex-col gap-5 rounded-3xl border border-line bg-white p-5 shadow-card sm:p-6">
              <div className="mx-auto w-full max-w-[16rem]">
                <ResultVideo src={s.video} poster={s.poster} label={s.label} />
              </div>
              <h3 className="font-heading text-xl text-brand">
                <span className="mr-2 inline-block rounded-full bg-coral-deep px-3 py-0.5 align-middle text-xs font-bold uppercase tracking-wider text-white">
                  {i === 0 ? "Adult" : "Youth"}
                </span>
                {s.who}
              </h3>
              <dl className="space-y-3 text-[15px] leading-relaxed text-ink-soft">
                {(
                  [
                    ["Wanted to get back to", s.wanted],
                    ["What Diana worked on", s.worked],
                    ["What changed", s.changed],
                  ] as const
                ).map(([term, value]) => (
                  <div key={term}>
                    <dt className="font-semibold text-ink">{term}</dt>
                    <dd>{value ?? TBD}</dd>
                  </div>
                ))}
              </dl>
              {!s.permission && (
                <p className="rounded-lg bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-900">
                  {TBD}: permission to share this story and footage
                </p>
              )}
            </article>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-soft">
        Individual experiences, shared with permission. Results vary and are
        not guaranteed.
      </p>
      <div className="mt-6 text-center">
        <Button href={bookHref("stories")} variant="accent" size="lg" className="w-full sm:w-auto">
          Book a free assessment
        </Button>
      </div>
    </Section>
  );
}
