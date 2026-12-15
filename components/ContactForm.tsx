"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/config";
import Button from "./ui/Button";
import Recaptcha from "./Recaptcha";
import { openConsentSettings, useConsent } from "@/lib/consent";

// The drag gesture needs the animation library, so it loads only as the form comes near.
const slidePlaceholder = <div className="h-14 rounded-full border border-line-strong bg-cream-deep" />;
const SlideToVerify = dynamic(() => import("./SlideToVerify"), {
  ssr: false,
  loading: () => slidePlaceholder,
});

// When a reCAPTCHA site key is configured, the form uses the real Google
// reCAPTCHA (verified server-side at /api/contact). Otherwise it falls back
// to the built-in slide-to-verify check. See README "Google reCAPTCHA".
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

const GOALS = [
  "Recover from an injury",
  "Live a pain-free life",
  "Move better & train smarter",
  "Build strength & real ability",
  "Something else",
];

const TIMES = [
  "Weekday mornings",
  "Weekday afternoons",
  "Weekday evenings",
  "Weekends",
  "Flexible — whatever works",
];

const OPTIONS = [
  { id: "goal", name: "goal", label: "Main goal", choose: "Choose a goal…", options: GOALS },
  { id: "preferred-time", name: "preferred_time", label: "Preferred time", choose: "Choose a time…", options: TIMES },
];

type Status = "idle" | "sending" | "success" | "mailto";

const inputClasses =
  "w-full rounded-lg border border-ink/40 bg-white px-4 py-3 text-base text-ink transition-colors duration-150 hover:border-ink/60 [&:user-invalid]:border-red-700 placeholder:text-ink-soft/60 focus:border-brand focus:outline-2 focus:outline-offset-1 focus:outline-brand/40";

/** Compose a mailto: link to Diana's inbox from the submitted fields. */
function buildMailtoUrl(data: FormData) {
  const subject = "Message — PainFreeDiana website";
  const body = [
    `Name: ${data.get("name") ?? ""}`,
    `Email: ${data.get("email") ?? ""}`,
    `Phone: ${data.get("phone") ?? ""}`,
    `Main goal: ${data.get("goal") ?? ""}`,
    `Preferred time: ${data.get("preferred_time") ?? ""}`,
    "",
    String(data.get("message") ?? ""),
  ].join("\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  // Google reCAPTCHA only runs after the visitor opts in (cookie settings).
  const consent = useConsent();
  const useRecaptcha = RECAPTCHA_SITE_KEY !== "" && consent?.recaptcha === true;
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const [botError, setBotError] = useState("");
  const [verified, setVerified] = useState(false); // slide-to-verify fallback
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  // When the form was rendered — used to reject instant (bot) submissions.
  // Set in an effect so nothing impure runs during render.
  const mountedAt = useRef(0);
  const [near, setNear] = useState(false);
  useEffect(() => {
    mountedAt.current = Date.now();
    const observer = new IntersectionObserver((e) => e[0].isIntersecting && setNear(true), { rootMargin: "800px" });
    observer.observe(document.getElementById("contact")!);
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const honeypotFilled = String(data.get("_honey") ?? "").trim() !== "";
    const tooFast = Date.now() - mountedAt.current < 3000;

    // Human check: real Google reCAPTCHA when configured, otherwise the
    // built-in slide-to-verify gesture.
    if (useRecaptcha) {
      if (!recaptchaToken) {
        setBotError("Please complete the “I’m not a robot” check before sending.");
        return;
      }
    } else if (!verified) {
      setBotError("Please slide to verify you’re human before sending.");
      return;
    }
    if (honeypotFilled || tooFast) {
      setBotError(
        "Please take a moment to complete the form — if you're a person, try again and it'll go right through.",
      );
      return;
    }
    setBotError("");
    setFirstName(String(data.get("name") ?? "").trim().split(" ")[0]);
    setStatus("sending");

    // reCAPTCHA path: verify + deliver on the server (/api/contact). Only a
    // real, Google-confirmed human gets an email through.
    if (useRecaptcha) {
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token: recaptchaToken,
            name: data.get("name"),
            email: data.get("email"),
            phone: data.get("phone"),
            goal: data.get("goal"),
            preferred_time: data.get("preferred_time"),
            message: data.get("message"),
          }),
        });
        if (res.ok) {
          setStatus("success");
          setRecaptchaToken(null);
          window.grecaptcha?.reset?.();
          form.reset();
        } else {
          window.location.href = buildMailtoUrl(data);
          setStatus("mailto");
        }
      } catch {
        window.location.href = buildMailtoUrl(data);
        setStatus("mailto");
      }
      return;
    }

    // Fallback path: email directly via FormSubmit from the browser.
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${siteConfig.email}`,
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        },
      );
      const result = await response.json().catch(() => null);
      if (response.ok && result && `${result.success}` === "true") {
        setStatus("success");
        setVerified(false);
        form.reset();
      } else {
        window.location.href = buildMailtoUrl(data);
        setStatus("mailto");
      }
    } catch {
      window.location.href = buildMailtoUrl(data);
      setStatus("mailto");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-teal-deep/30 bg-white p-10 text-center shadow-card"
      >
        <span
          className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/20 text-teal-ink"
          aria-hidden="true"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h3
          ref={(el) => {
            el?.focus({ preventScroll: true });
            el?.scrollIntoView({ block: "center" });
          }}
          tabIndex={-1}
          className="font-heading text-2xl text-brand outline-none"
        >
          Thanks{firstName ? `, ${firstName}` : ""}!
        </h3>
        <p className="max-w-sm leading-relaxed text-ink-soft">
          Your message is on its way. I’ll get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setVerified(false);
            setStatus("idle");
          }}
          className="mt-2 cursor-pointer text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8"
      aria-label="Send Diana a message"
    >
      {/* FormSubmit extras: subject line for the notification email +
          honeypot field for spam protection */}
      <input
        type="hidden"
        name="_subject"
        value="New message — PainFreeDiana website"
      />
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-5">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputClasses}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">
              Phone <span className="font-normal text-ink-soft">(optional)</span>
            </label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(306) 555-0123" className={inputClasses} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {OPTIONS.map((o) => (
            <div key={o.id}>
              <label htmlFor={o.id} className="mb-1.5 block text-sm font-semibold text-ink">
                {o.label} <span className="font-normal text-ink-soft">(optional)</span>
              </label>
              <select id={o.id} name={o.name} defaultValue="" className={`${inputClasses} cursor-pointer`}>
                <option value="">{o.choose}</option>
                {o.options.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            aria-describedby="message-note"
            className={inputClasses}
          />
          <p id="message-note" className="mt-2 text-sm text-ink-soft">
            Please leave out health details. You can talk about those in person.
          </p>
        </div>

        {useRecaptcha ? (
          <Recaptcha siteKey={RECAPTCHA_SITE_KEY} onToken={setRecaptchaToken} />
        ) : (
          <>
            {near ? <SlideToVerify onVerifiedChange={setVerified} /> : slidePlaceholder}
            {RECAPTCHA_SITE_KEY !== "" && (
              <p className="text-sm text-ink-soft">
                Prefer Google&rsquo;s spam check?{" "}
                <button
                  type="button"
                  onClick={openConsentSettings}
                  className="cursor-pointer font-semibold text-brand underline underline-offset-2"
                >
                  Change cookie settings
                </button>
              </p>
            )}
          </>
        )}

        {botError && (
          <p
            role="alert"
            className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium leading-relaxed text-amber-800"
          >
            {botError}
          </p>
        )}

        {status === "mailto" && (
          <p
            role="status"
            className="rounded-lg border border-teal-deep/30 bg-teal/10 px-4 py-3 text-sm font-medium leading-relaxed text-teal-ink"
          >
            Your email app should have opened with your message ready to go —
            just press send. If it didn’t open, please try the form again in a
            moment, or send me a message on{" "}
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              Instagram
            </a>
            .
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={status === "sending"}
          className="w-full disabled:cursor-wait"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>

        <p className="text-center text-sm leading-relaxed text-ink-soft">
          Your details are only used to reply to you. See our{" "}
          <a
            href="/privacy"
            className="underline underline-offset-2 hover:text-brand"
          >
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
