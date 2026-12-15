"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import { siteConfig } from "@/lib/config";

// Captions name only what is visible in each photo, in the same order as the config.
const CAPTIONS = [
  "Dumbbells, an air bike and treadmills, with a turf lane beside them.",
  "A squat rack with rings and cables, a bench and a sled. The PainFreeDiana sign is on the wall.",
];

export default function StudioGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(0);
  const photos = siteConfig.firstVisitPhotos;

  const show = (i: number, el: HTMLElement) => {
    opener.current = el;
    setOpen(i);
    dialogRef.current?.showModal(); // native dialog: Escape, focus trap, inert page
  };
  const close = () => dialogRef.current?.close();

  return (
    <Section id="studio" tone="night" labelledBy="studio-heading">
      <SectionHeading
        id="studio-heading"
        tone="onBrand"
        eyebrow="The studio"
        title="Where you will train"
        intro="Tap a photo to see it larger."
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-6">
        {photos.map((photo, i) => (
          <Reveal key={photo.src} delay={i * 120}>
            <figure>
              <button
                type="button"
                onClick={(e) => show(i, e.currentTarget)}
                aria-label={`Enlarge photo: ${photo.alt}`}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/15 bg-night-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 1152px) 560px, (min-width: 768px) 45vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="mt-4 max-w-md text-[15px] leading-relaxed text-white/80">
                {CAPTIONS[i]}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Studio photo"
        onClose={() => opener.current?.focus()}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto max-h-[100dvh] w-full max-w-5xl bg-transparent p-3 text-white backdrop:bg-night/95 sm:p-6"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-night-soft">
          <Image
            src={photos[open].src}
            alt={photos[open].alt}
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-contain"
          />
        </div>
        <div className="mt-3 flex items-start justify-between gap-4">
          <p className="text-sm leading-relaxed text-white/85">{CAPTIONS[open]}</p>
          <button
            type="button"
            onClick={close}
            autoFocus
            className="shrink-0 rounded-full bg-coral-deep px-5 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Close
          </button>
        </div>
      </dialog>
    </Section>
  );
}
