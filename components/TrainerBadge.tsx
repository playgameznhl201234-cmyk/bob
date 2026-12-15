import Image from "next/image";

const FACTS = ["One-on-one, in person", "Adults and youth athletes", "Free 30-minute session"];

/**
 * Profile card for the Meet Diana page, styled like an ID badge on a lanyard.
 * Inspired by team-section components on 21st.dev; written from scratch.
 * Only facts already on the site.
 */
export default function TrainerBadge() {
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div aria-hidden="true" className="mx-auto h-10 w-3 rounded-b bg-brand" />
      <div className="lift overflow-hidden rounded-3xl border border-line bg-white shadow-float">
        <div className="mx-auto -mt-0 h-3 w-16 rounded-b-full bg-cream-deeper" aria-hidden="true" />
        <Image
          src="/images/diana-portrait.jpg"
          alt="Diana Kovalenko, personal trainer, in her Saskatoon studio"
          width={816}
          height={952}
          priority
          className="mt-4 aspect-[6/7] w-full object-cover"
        />
        <figcaption className="p-6 text-center">
          <p className="font-heading text-2xl text-brand">Diana Kovalenko</p>
          <p className="mt-1 text-sm font-bold uppercase tracking-widest text-teal-ink">Personal trainer · Saskatoon</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {FACTS.map((f) => (
              <li key={f} className="rounded-full bg-cream-deep px-3 py-1 text-sm font-semibold text-ink">
                {f}
              </li>
            ))}
          </ul>
        </figcaption>
      </div>
    </figure>
  );
}
