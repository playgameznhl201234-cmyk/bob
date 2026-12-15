import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy | PainFreeDiana",
  description:
    "How PainFreeDiana collects, uses, and protects your personal information.",
};

/* PLACEHOLDER: this policy was drafted to match how the site actually works
   (contact form → email, online booking, optional Google reCAPTCHA, hosting on
   Vercel). It is NOT legal advice: have a lawyer in Saskatchewan review it
   before relying on it, and update it if analytics or other services are
   added later (and add the matching toggle in components/CookieConsent). */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="December 15, 2026">
      <p>
        This policy explains what personal information{" "}
        <strong>{siteConfig.businessName}</strong> ({siteConfig.trainerName}) collects through this website, how it is used,
        and the choices you have. We keep it simple because what we collect is
        simple.
      </p>

      <h2>What we collect</h2>
      <p>
        The only personal information we collect is what you type in. On the
        contact form that is your name, email address and message, plus your
        phone number, goal and preferred time if you choose to add them. On the
        free-session booking page it is your name, email address, phone number,
        what you would like to work on, the time you choose, and any note you add. If a
        parent or guardian books for a young person, we also collect the young
        person&rsquo;s name and age and the parent or guardian&rsquo;s name. We do
        not collect health information through this website, so please do not
        include it; Diana will talk with you about it in person. There are no
        user accounts and no hidden data collection.
      </p>

      <h2>How we use it</h2>
      <p>
        Your details are used to respond to your request, schedule and run your
        free session, and communicate with you about training services. We
        do not sell, rent, or share your information with anyone for
        marketing.
      </p>

      <h2>How it&rsquo;s delivered and stored</h2>
      <p>
        Form submissions are delivered to our email inbox by{" "}
        <a
          href="https://formsubmit.co"
          target="_blank"
          rel="noopener noreferrer"
        >
          FormSubmit
        </a>
        , a form-to-email service that processes your submission in order to
        deliver it. Depending on your choice, your request may instead be sent
        from your own email app.
      </p>
      <p>
        Free-session bookings are saved in Diana&rsquo;s private scheduling
        system, which is hosted online and protected by a login that only she
        uses. This website is hosted by Vercel. Our service providers (FormSubmit,
        Vercel, the scheduling system&rsquo;s database host, and Google if you
        choose reCAPTCHA) may store or process information on servers outside
        Canada, including in the United States, where the laws on access to
        personal information may differ from Canada&rsquo;s.
      </p>
      <p>
        We keep correspondence and booking details for as long as needed to
        serve you, and you can ask us to delete them at any time.
      </p>

      <h2>Cookies and similar technologies</h2>
      <p>
        This site does not use advertising or analytics cookies.{" "}
        {siteConfig.recaptcha
          ? "It stores one small item on your device: your cookie choice."
          : "It does not store anything on your device."}
      </p>
      {siteConfig.recaptcha && (
      <p>
        One optional service is available and is <strong>off until you
        allow it</strong>: Google reCAPTCHA, a spam check on the contact form.
        If you allow it, Google loads its own scripts, may set cookies and
        receives technical information such as your IP address, under{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google&rsquo;s privacy policy
        </a>
        . If you decline, you get a simple slider check instead and nothing is
        sent to Google. You can change your choice at any time with the{" "}
        <strong>Cookie settings</strong> link at the bottom of every page.
      </p>
      )}
      <p>
        Links to our Instagram and Facebook profiles take you to those
        platforms, which have their own policies.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask what information we hold about you, ask us to correct it,
        withdraw your consent, or ask us to delete it. Just send the request
        through the{" "}
        <Link href="/#contact">contact form</Link> on our home page. We handle
        personal information in line with Canada&rsquo;s Personal Information
        Protection and Electronic Documents Act (PIPEDA).
      </p>

      <h2>Children</h2>
      <p>
        This website is not directed at children. Training services for minors
        are only arranged with a parent or guardian.
      </p>

      <h2>Changes</h2>
      <p>
        If our practices change (for example, if we add analytics), this page
        will be updated and the date above revised.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Please reach out through the{" "}
        <Link href="/#contact">contact form</Link> on our home page and we’ll get
        back to you.
      </p>
    </LegalPage>
  );
}
