import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./ui/Button";
import { GOALS } from "@/lib/goals";

/** Photo cards linking to each "What we help with" page. `heading` keeps the outline right on each page. */
export default function GoalCards({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-7">
      {GOALS.map((g) => (
        <li key={g.slug}>
          <Link href={`/help/${g.slug}`} className="group block rounded-2xl">
            <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-cream-deep md:aspect-[4/3]">
              <Image
                src={g.image}
                alt=""
                fill
                sizes="(min-width: 1152px) 350px, (min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
              />
            </span>
            <Heading className="mt-4 flex items-center justify-between gap-3 font-heading text-2xl text-brand">
              {g.name} <Arrow />
            </Heading>
            <span className="mt-1.5 block leading-relaxed text-ink-soft">{g.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
