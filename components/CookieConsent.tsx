"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  OPEN_EVENT,
  saveConsent,
  useConsent,
} from "@/lib/consent";

/**
 * Consent banner + preferences. Accept and Reject carry equal weight, nothing
 * optional is switched on before a choice, and the footer "Cookie settings"
 * link reopens this at any time so withdrawing is as easy as giving.
 */
export default function CookieConsent() {
  const consent = useConsent();
  const [open, setOpen] = useState(false); // preferences panel
  const [forced, setForced] = useState(false); // reopened from the footer
  // null = untouched, so the toggle shows what is currently saved
  const [draft, setDraft] = useState<boolean | null>(null);
  const recaptcha = draft ?? consent?.recaptcha ?? false;

  useEffect(() => {
    const reopen = () => {
      setForced(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (consent === null) return null;
  if (consent.decided && !forced) return null;

  function choose(value: boolean) {
    saveConsent({ recaptcha: value });
    setForced(false);
    setOpen(false);
    setDraft(null);
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-h-[85dvh] max-w-xl overflow-y-auto rounded-2xl border border-line bg-white p-4 shadow-float sm:bottom-5 sm:p-5"
    >
      <h2 id="consent-title" className="font-heading text-base text-brand sm:text-lg">
        Your privacy choices
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
        We only use what the site needs. One optional service: Google
        reCAPTCHA, a spam check on the contact form that sends a little data to
        Google. Without it you get a slider check. Read our{" "}
        <Link href="/privacy" className="font-semibold text-brand underline">
          privacy policy
        </Link>
        .
      </p>

      {open && (
        <div className="mt-4 space-y-3 rounded-xl bg-cream-deep p-4 text-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-ink">Strictly necessary</p>
              <p className="text-ink-soft">
                Remembers this choice and whether you closed the booking
                pop-up. Always on.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-brand/10 px-3 py-1 text-sm font-bold text-brand">
              Always on
            </span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-ink" id="rc-label">
                Spam protection (Google reCAPTCHA)
              </p>
              <p className="text-ink-soft">
                Loads Google&rsquo;s &ldquo;I&rsquo;m not a robot&rdquo; check on
                the contact form. Google may set cookies and process your IP
                address.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={recaptcha}
              aria-labelledby="rc-label"
              onClick={() => setDraft(!recaptcha)}
              className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${
                recaptcha ? "bg-brand" : "bg-line-strong"
              }`}
            >
              <span
                className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${
                  recaptcha ? "left-[1.375rem]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </div>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:flex">
        {open ? (
          <button
            type="button"
            onClick={() => choose(recaptcha)}
            className="col-span-2 cursor-pointer rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-deep sm:order-1 sm:flex-1"
          >
            Save my choices
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="col-span-2 order-last min-h-11 cursor-pointer rounded-full px-5 py-2 text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-deep sm:order-first sm:flex-1 sm:border sm:border-brand/30 sm:no-underline sm:hover:border-brand"
          >
            Customize
          </button>
        )}
        <button
          type="button"
          onClick={() => choose(false)}
          className="cursor-pointer rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-deep sm:flex-1"
        >
          Reject optional
        </button>
        <button
          type="button"
          onClick={() => choose(true)}
          className="cursor-pointer rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-deep sm:flex-1"
        >
          Accept all
        </button>
      </div>
    </div>
  );
}
