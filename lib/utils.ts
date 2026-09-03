import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * The theme adds custom font sizes (text-display, text-h2, text-lead).
 * tailwind-merge doesn't know them, so by default it classifies them as text
 * *colours* and silently drops them whenever a colour class follows — every
 * section heading quietly falls back to 16px. Register them as font sizes.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h2", "lead"] }],
    },
  },
});

/**
 * Joins class names and lets later ones win over earlier ones.
 *
 * Without the merge step, passing `className="px-4"` to a component whose
 * base classes already say `px-8` leaves both in the string and the result
 * depends on stylesheet order. This makes overrides predictable.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
