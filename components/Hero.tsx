import Image from "next/image";
import Link from "next/link";
import RotatingWord from "./RotatingWord";
import Button, { Arrow } from "./ui/Button";
import { bookHref, siteConfig } from "@/lib/config";

export default function Hero() {
  const photo = siteConfig.heroPhoto;
  return (
    <section id="home" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:pb-20 lg:pt-14">
        <div className="text-center lg:text-left">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-ink">Personal training in Saskatoon</p>
          <h1 id="hero-heading" className="mt-4 font-heading text-display text-brand">
            <span className="sr-only">Build strength and move with more confidence</span>
            <span aria-hidden="true">Build strength and move with </span>
            <RotatingWord />
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lead text-ink-soft lg:mx-0">
            Diana Kovalenko coaches adults and youth athletes one-on-one, in English or Ukrainian. Your first 30
            minutes are free.
          </p>
          <div className="mt-7 flex flex-col items-center gap-x-6 gap-y-2 sm:flex-row sm:justify-center lg:justify-start">
            <Button id="hero-book" href={bookHref("hero")} size="lg" className="w-full sm:w-auto">
              Book a free 30-min session
            </Button>
            <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
              Meet Diana <Arrow />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-line bg-cream-deep shadow-float">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1152px) 580px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
