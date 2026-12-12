import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Every band on the page goes through here, so the vertical rhythm and the
 * cream / white cadence stay consistent instead of being retyped per section.
 * Padding comes from --space-section (see globals.css), which scales with the
 * viewport rather than stepping once at the `sm` breakpoint.
 */
type Tone = "paper" | "warm" | "warmDeep" | "brand" | "night";
type Border = "none" | "y" | "top";
type Width = "wide" | "prose" | "narrow";

const tones: Record<Tone, string> = {
  paper: "", // inherits the page surface
  warm: "bg-cream-deep",
  warmDeep: "bg-cream-deeper",
  brand: "bg-brand",
  night: "bg-night text-white",
};

const borders: Record<Border, string> = {
  none: "",
  y: "border-y border-line",
  top: "border-t border-line",
};

const widths: Record<Width, string> = {
  wide: "max-w-6xl",
  prose: "max-w-4xl",
  narrow: "max-w-3xl",
};

export default function Section({
  id,
  tone = "paper",
  border = "none",
  width = "wide",
  labelledBy,
  label,
  className,
  innerClassName,
  children,
}: {
  id?: string;
  tone?: Tone;
  border?: Border;
  width?: Width;
  /** id of the heading that names this section, for screen readers. */
  labelledBy?: string;
  /** Use instead of labelledBy when the section has no visible heading. */
  label?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cn(tones[tone], borders[border], className)}
    >
      <div
        className={cn(
          "section-y mx-auto px-4 sm:px-6",
          widths[width],
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
