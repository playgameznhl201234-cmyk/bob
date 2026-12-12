"use client";

import { useSyncExternalStore } from "react";

/**
 * Cookie / device-storage consent.
 *
 * Only categories that actually exist on this site are listed. Strictly
 * necessary storage (this choice itself, the "consult popup dismissed" flag)
 * is always on and not a choice. To add analytics later, add a key here, a
 * toggle in CookieConsent, and gate the script on `consent.analytics`.
 */
export const CONSENT_KEY = "pfd-consent";
export const CONSENT_EVENT = "pfd-consent-change";
export const OPEN_EVENT = "pfd-open-consent";

export type Consent = { recaptcha: boolean };
export type ConsentState = { decided: boolean; recaptcha: boolean };

const UNDECIDED = "";

function read(): string {
  try {
    return localStorage.getItem(CONSENT_KEY) ?? UNDECIDED;
  } catch {
    return UNDECIDED; // storage blocked: treat as "no consent given"
  }
}

export function saveConsent(consent: Consent) {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ v: 1, ...consent, savedAt: new Date().toISOString() }),
    );
  } catch {
    /* storage blocked: the choice applies for this page view only */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function parse(raw: string): ConsentState {
  if (!raw) return { decided: false, recaptcha: false };
  try {
    const v = JSON.parse(raw);
    return { decided: v?.v === 1, recaptcha: v?.recaptcha === true };
  } catch {
    return { decided: false, recaptcha: false };
  }
}

/** null on the server and first paint, so nothing flashes before we know. */
export function useConsent(): ConsentState | null {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return raw === null ? null : parse(raw);
}
