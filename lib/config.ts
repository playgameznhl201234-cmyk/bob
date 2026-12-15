/**
 * Central site configuration — edit contact details and service wiring here.
 */
export const siteConfig = {
  // Live production domain (used by sitemap.xml, robots.txt, and the
  // LocalBusiness structured data)
  url: "https://painfreediana.com",
  businessName: "PainFreeDiana",
  trainerName: "Diana Kovalenko",
  tagline: "Helping you get stronger and move with more confidence",
  /**
   * Contact-form submissions are emailed here via FormSubmit.co — no account
   * needed. The FIRST submission triggers an activation email to this inbox;
   * click "Activate" in it once and every submission after that is delivered
   * automatically. If delivery ever fails, the form falls back to opening
   * the visitor's own email app, pre-addressed to this address.
   */
  email: "painfreediana@gmail.com",
  /**
   * Booking page URL — once Diana creates a Google Calendar appointment
   * schedule (see README.md "Set up direct booking"), paste its share link
   * here and a "book a time directly" button appears in the contact section.
   * Leave empty to hide the button.
   */
  // Go-live switch: set NEXT_PUBLIC_BOOKING_URL (the dashboard's /book page) at build time.
  // Left unset, every booking button falls back to the contact form.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  heroPhoto: {
    src: "/images/hero-studio.webp",
    alt: "Diana’s training studio: a squat rack with rings and a bench, under the Pain Free Diana sign",
  },
  studioPhotos: [
    { src: "/images/studio-cardio.webp", caption: "Dumbbells, an air bike and treadmills" },
    { src: "/images/studio-floor.webp", caption: "Open floor for moving, stretching and learning" },
  ],
  /** Google reCAPTCHA is the only optional service; without its key there is nothing to ask consent for. */
  recaptcha: Boolean(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY),
  instagram: "https://www.instagram.com/painfreediana/",
  facebook: "https://www.facebook.com/profile.php?id=61572342303798",
};

/**
 * Where a "Book a free 30-min session" button goes. While `bookingUrl` is empty
 * (booking not yet live) every button scrolls to the contact form, so nothing
 * is ever a dead link. `src` records which button led to the booking.
 */
export function bookHref(src: "hero" | "sticky" | "visit" | "stories" | "banner" | "popup" | "nav" | "contact") {
  if (!siteConfig.bookingUrl) return "#contact";
  const url = siteConfig.bookingUrl.replace(/\/+$/, "");
  return `${url}?src=${src}`;
}
