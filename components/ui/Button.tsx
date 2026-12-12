"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * The one button on this site.
 *
 * Before this existed the same class string was retyped at 14 call sites and
 * had already drifted — three different paddings for the same button, and a
 * focus ring on some copies but not others. Add a variant here rather than
 * hand-rolling another pill.
 *
 * Renders an <a> when given `href`, otherwise a <button>. The hover/press
 * feel is built in; MotionConfig reducedMotion="user" drops it for anyone who
 * asks for reduced motion.
 */
type Variant = "primary" | "outline" | "onBrand" | "accent" | "onNight";
type Size = "sm" | "md" | "lg";

const base = cn(
  "inline-flex cursor-pointer select-none items-center justify-center",
  "rounded-full text-center font-semibold transition-[background-color,box-shadow] duration-200",
  "disabled:opacity-60",
);

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-card hover:bg-brand-deep hover:shadow-lift",
  outline: "border border-brand/30 text-brand hover:border-brand hover:bg-white",
  // The booking action: coral, the loudest thing on any screen it appears on.
  accent:
    "shine bg-coral-deep text-white shadow-card hover:bg-coral-dark hover:shadow-lift focus-visible:outline-coral",
  // Quiet companion button on the night hero.
  onNight:
    "border border-white/35 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white",
  // For use on the brand-blue band, where the default focus ring would vanish.
  onBrand:
    "bg-white text-brand shadow-card hover:bg-cream-deep hover:shadow-lift focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-6 py-3.5 text-base",
  lg: "px-8 py-4 text-base",
};

const press = { type: "spring", stiffness: 400, damping: 26 } as const;

type Common = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type Props = Common &
  (
    | ({ href: string } & Omit<HTMLMotionProps<"a">, "children" | "className">)
    | ({ href?: never } & Omit<
        HTMLMotionProps<"button">,
        "children" | "className"
      >)
  );

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const isDisabled = "disabled" in rest && rest.disabled === true;
  const feel = isDisabled
    ? {}
    : { whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 } };

  if ("href" in rest && rest.href !== undefined) {
    return (
      <motion.a
        className={classes}
        transition={press}
        {...feel}
        {...(rest as HTMLMotionProps<"a">)}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      transition={press}
      {...feel}
      {...(rest as HTMLMotionProps<"button">)}
    >
      {children}
    </motion.button>
  );
}
