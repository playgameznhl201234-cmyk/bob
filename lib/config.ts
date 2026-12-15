/**
 * Central site configuration — edit contact details and service wiring here.
 */
export const siteConfig = {
  // Live production domain (used by sitemap.xml, robots.txt, and the
  // LocalBusiness structured data)
  url: "https://painfreediana.com",
  businessName: "PainFreeDiana",
  trainerName: "Diana Kovalenko",
  tagline: "Helping you move pain-free & live your best life",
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
  /**
   * Intro video for the hero. While `src` is empty the hero shows Diana's
   * photo and a "coming soon" note, with no play button. After filming, drop
   * the file in public/videos/, set `src` (and a `poster` frame), and re-time
   * public/videos/intro-captions.vtt to the real audio.
   */
  introVideo: {
    src: "",
    poster: "/images/diana.jpg",
    captions: "/videos/intro-captions.vtt",
  },
  /**
   * Stand-in shown in the hero's video frame until the intro above is filmed:
   * a real, self-hosted coaching clip (the lightest of the three, ~5 MB).
   */
  heroClip: {
    src: "/videos/ankle-to-lacrosse.mp4",
    poster: "/videos/ankle-to-lacrosse.jpg",
    label: "Real coaching: a young athlete's ankle recovery and return to lacrosse",
  },
  /** Real studio photos for the "your first visit" walkthrough (no address or location data). */
  firstVisitPhotos: [
    { src: "/images/studio-1.webp", alt: "The studio: dumbbell rack, air bike, treadmills, rubber floor and turf lane" },
    { src: "/images/studio-2.webp", alt: "The studio: squat rack with rings and cables, bench, sled and turf lane under the PainFreeDiana sign" },
  ],
  location: "Saskatoon, SK, Canada",
  instagram: "https://www.instagram.com/painfreediana/",
  facebook: "https://www.facebook.com/profile.php?id=61572342303798",
};

/**
 * Where a "Book a free assessment" button goes. While `bookingUrl` is empty
 * (booking not yet live) every button scrolls to the contact form, so nothing
 * is ever a dead link. `src` records which button led to the booking.
 */
export function bookHref(src: "hero" | "sticky" | "visit" | "stories" | "banner" | "popup" | "nav") {
  if (!siteConfig.bookingUrl) return "#contact";
  const url = siteConfig.bookingUrl.replace(/\/+$/, "");
  return `${url}?src=${src}`;
}
