import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The one button on this site. Renders an <a> when given `href`, otherwise a <button>.
 * Hover and press feedback is plain CSS, so it costs no JavaScript.
 */
type Variant = "primary" | "outline" | "onBrand";
type Size = "sm" | "md" | "lg";

const base = cn(
  "group inline-flex cursor-pointer select-none items-center justify-center gap-2",
  "rounded-full text-center font-semibold",
  "transition-[background-color,border-color,box-shadow,scale] duration-200 active:scale-[0.98]",
  "disabled:cursor-wait disabled:opacity-60",
);

const variants: Record<Variant, string> = {
  primary: "shine bg-brand text-white shadow-card hover:bg-brand-deep hover:shadow-lift",
  outline: "border border-brand/30 text-brand hover:border-brand hover:bg-white",
  // For use on the brand-blue band, where the default focus ring would vanish.
  onBrand:
    "bg-white text-brand shadow-card hover:bg-cream-deep hover:shadow-lift focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-5 text-sm",
  md: "min-h-12 px-6 text-base",
  lg: "min-h-14 px-8 text-base",
};

type Common = { variant?: Variant; size?: Size; arrow?: boolean; className?: string; children: ReactNode };
type Props = Common &
  (
    | ({ href: string } & Omit<ComponentProps<"a">, "children" | "className">)
    | ({ href?: never } & Omit<ComponentProps<"button">, "children" | "className">)
  );

/** Moves a few pixels when its parent `group` is hovered. */
export function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function Button({ variant = "primary", size = "md", arrow, className, children, ...rest }: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  if (rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as ComponentProps<"a">)}>
        {inner}
      </a>
    );
  }
  return (
    <button className={classes} {...(rest as ComponentProps<"button">)}>
      {inner}
    </button>
  );
}
