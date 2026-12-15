/* The logo mark: the lunge figure from the original logo file, extracted
   with a transparent background (public/logo.png; logo-mark.webp is the small web copy). The same artwork is used
   for the browser-tab icon (app/icon.png) and the Apple touch icon.

   The `tone="light"` variant is used on the dark footer. */
export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-mark.webp"
        alt=""
        width={134}
        height={123}
        className={`h-10 w-auto sm:h-11 ${tone === "light" ? "brightness-0 invert" : ""}`}
      />
      <span className={`text-lg font-bold ${tone === "light" ? "text-cream" : "text-brand"}`}>
        PainFreeDiana
      </span>
    </span>
  );
}
