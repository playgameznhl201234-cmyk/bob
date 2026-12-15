"use client";

import { useState } from "react";
import Image from "next/image";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import { siteConfig } from "@/lib/config";

/** Tap or hover a photo and it opens wide while the other folds back. */
export default function StudioGallery() {
  const [active, setActive] = useState(0);

  return (
    <Section id="studio" tone="warm" labelledBy="studio-heading">
      <SectionHeading id="studio-heading" title="Where you’ll train" intro="Tap a photo to open it." />
      <div className="grow-in mt-10 flex h-[32rem] flex-col gap-3 md:h-[28rem] md:flex-row">
        {siteConfig.studioPhotos.map((photo, i) => {
          const open = active === i;
          return (
            <button
              key={photo.src}
              type="button"
              aria-pressed={open}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`relative min-h-0 min-w-0 flex-1 basis-0 cursor-pointer overflow-hidden rounded-2xl bg-cream-deep text-left transition-[flex-grow] duration-500 ease-out ${
                open ? "grow-[2.6]" : "grow"
              }`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="(min-width: 1152px) 780px, 100vw"
                className="object-cover"
              />
              <span
                className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/90 to-transparent p-5 pt-12 font-semibold text-white transition-opacity duration-300 ${
                  open ? "opacity-100" : "opacity-0"
                }`}
              >
                {photo.caption}
              </span>
            </button>
          );
        })}
      </div>
    </Section>
  );
}
