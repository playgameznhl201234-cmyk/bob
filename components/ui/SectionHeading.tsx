import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import Reveal from "../Reveal";

/**
 * Eyebrow → heading → intro, the block that opens almost every section.
 * It was retyped nine times before this existed, which is how the sizes
 * drifted apart. Extra content passed as `children` rides along inside the
 * same reveal, so a section's opening still animates as one unit.
 */
export default function SectionHeading({
  id,
  as: Heading = "h2",
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
  className,
  children,
}: {
  /** Matches the `labelledBy` given to the surrounding Section. */
  id?: string;
  /** Use "h1" on inner pages, where this is the page's main heading. */
  as?: "h1" | "h2";
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "onBrand";
  className?: string;
  children?: ReactNode;
}) {
  const onBrand = tone === "onBrand";

  return (
    <Reveal
      className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-sm font-bold uppercase tracking-widest",
            onBrand ? "text-teal" : "text-teal-ink",
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <Heading
        id={id}
        className={cn(
          "font-heading text-h2 text-balance",
          eyebrow && "mt-3",
          onBrand ? "text-white" : "text-brand",
        )}
      >
        {title}
      </Heading>

      {intro ? (
        <p
          className={cn(
            "mt-4 text-lead",
            onBrand ? "text-cream/90" : "text-ink-soft",
          )}
        >
          {intro}
        </p>
      ) : null}

      {children}
    </Reveal>
  );
}
