"use client";

import { openConsentSettings } from "@/lib/consent";

/** Reopens the consent panel, so withdrawing consent is as easy as giving it. */
export default function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie settings
    </button>
  );
}
