import Image from "next/image";
import Link from "next/link";
import { GOALS } from "@/lib/goals";

/** Photo cards linking to each "What we help with" page. `heading` keeps the outline right on each page. */
export default function GoalCards({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
      {GOALS.map((g) => (
        <li key={g.slug}>
          <Link
            href={`/help/${g.slug}`}
            className="lift group flex h-full overflow-hidden rounded-2xl border border-line bg-white shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:flex-col"
          >
            <span className="relative block w-[34%] shrink-0 bg-cream-deep md:aspect-[4/3] md:w-full">
              <Image src={g.image} alt="" fill sizes="(min-width: 768px) 360px, 34vw" className="object-cover" />
            </span>
            <span className="flex flex-1 flex-col p-5 md:p-6">
              <Heading className="font-heading text-xl text-brand">{g.name}</Heading>
              <span className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{g.short}</span>
              <span className="mt-3 font-semibold text-brand group-hover:underline">
                Read more<span className="sr-only"> about {g.name.toLowerCase()}</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
