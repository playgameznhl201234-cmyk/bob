"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import { siteConfig } from "@/lib/config";

// Captions name only what is visible in each photo, in the same order as the config.
const CAPTIONS = [
  "Dumbbells, an air bike and treadmills, with a turf lane beside them.",
  "A squat rack with rings and cables, a bench and a sled. The PainFreeDiana sign is on the wall.",
];

/**
 * The studio as an image accordion: tap or hover a photo and it opens wide while the
 * other folds back. The whole frame also grows from inset to full width as it scrolls
 * into view (skipped for anyone who asked for less motion).
 */
export default function StudioGallery() {
  const photos = siteConfig.firstVisitPhotos;
  const [active, setActive] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "center center"] });
  const width = useTransform(scrollYProgress, [0, 1], ["84%", "100%"]);
  const radius = useTransform(scrollYProgress, [0, 1], [32, 16]);

  return (
    <Section id="studio" tone="night" labelledBy="studio-heading">
      <SectionHeading
        id="studio-heading"
        tone="onBrand"
        eyebrow="The studio"
        title="Where you will train"
        intro="Tap a photo to open it."
      />
      <div ref={frame} className="mt-12 flex justify-center">
        <motion.div
          style={reduce ? undefined : { width, borderRadius: radius }}
          className="flex h-[34rem] w-full flex-col gap-3 overflow-hidden md:h-[30rem] md:flex-row"
        >
          {photos.map((photo, i) => {
            const open = active === i;
            return (
              <button
                key={photo.src}
                type="button"
                aria-pressed={open}
                aria-label={`${open ? "Showing" : "Open"} photo ${i + 1}: ${photo.alt}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`group relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-night-soft text-left motion-safe:transition-[flex-grow] motion-safe:duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal ${
                  open ? "grow-[3]" : "grow"
                } flex-1 basis-0`}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 1152px) 800px, 100vw"
                  className={`object-cover motion-safe:transition-transform motion-safe:duration-700 ${open ? "scale-100" : "scale-110"}`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-5 text-[15px] leading-relaxed text-white motion-safe:transition-opacity motion-safe:duration-300 ${
                    open ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {CAPTIONS[i]}
                </span>
              </button>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}
