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
  studioPhotos: [
    { src: "/images/studio-sign.webp", caption: "The squat rack, with rings, cables and a bench" },
    { src: "/images/studio-cardio.webp", caption: "Dumbbells, an air bike and treadmills" },
    { src: "/images/studio-floor.webp", caption: "Open floor for moving, stretching and learning" },
  ],
  /** Google reCAPTCHA is the only optional service; without its key there is nothing to ask consent for. */
  recaptcha: Boolean(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY),
  instagram: "https://www.instagram.com/painfreediana/",
  facebook: "https://www.facebook.com/profile.php?id=61572342303798",
};

