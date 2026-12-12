import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";

/**
 * Contact endpoint with server-side Google reCAPTCHA verification.
 *
 * Flow: the browser sends the form fields + the reCAPTCHA token here. We
 * verify the token with Google using the SECRET key (which never touches the
 * browser), and only if Google confirms the visitor is human do we deliver
 * the email. This is what makes the reCAPTCHA real — a bot can't get an
 * email through without passing Google's challenge.
 *
 * Requires the RECAPTCHA_SECRET_KEY env var (see README "Google reCAPTCHA").
 * If it isn't set, returns 501 and the form falls back to the slide-to-verify
 * check on the client.
 */
/* shortcut: this counter lives in one server instance's memory, so it slows a
   single abuser but resets on a cold start and isn't shared across instances.
   Move to a shared store (e.g. Upstash Redis) if the form is ever hammered. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_HITS;
}

const LIMITS = { name: 100, email: 150, phone: 40, goal: 150, preferred_time: 150, message: 2000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ error: "not_configured" }, { status: 501 });
  }

  // Only accept JSON posted from this site's own pages.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "bad_request" }, { status: 415 });
  }
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, string> & { token?: string };
  try {
    const raw = await request.text();
    if (raw.length > 8000) {
      return NextResponse.json({ error: "too_large" }, { status: 413 });
    }
    body = JSON.parse(raw);
    if (typeof body !== "object" || body === null) throw new Error("shape");
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  for (const [key, max] of Object.entries(LIMITS)) {
    const v = body[key];
    if (v !== undefined && (typeof v !== "string" || v.length > max)) {
      return NextResponse.json({ error: "invalid_field" }, { status: 400 });
    }
  }
  if (!body.name?.trim() || !EMAIL.test(body.email ?? "")) {
    return NextResponse.json({ error: "invalid_field" }, { status: 400 });
  }

  const token = body.token;
  if (!token) {
    return NextResponse.json({ error: "missing_token" }, { status: 400 });
  }

  // 1. Verify the reCAPTCHA token with Google.
  try {
    const verifyRes = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }),
      },
    );
    const verify: { success?: boolean; score?: number } = await verifyRes.json();
    if (!verify.success) {
      return NextResponse.json({ error: "recaptcha_failed" }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: "verify_error" }, { status: 502 });
  }

  // 2. Human confirmed — deliver the email via FormSubmit (server-side).
  const payload = {
    name: body.name ?? "",
    email: body.email ?? "",
    phone: body.phone ?? "",
    goal: body.goal ?? "",
    preferred_time: body.preferred_time ?? "",
    message: body.message ?? "",
    _subject: "New free assessment request — PainFreeDiana website",
  };

  try {
    const fsRes = await fetch(
      `https://formsubmit.co/ajax/${siteConfig.email}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          // FormSubmit requires a browser-like Referer for server-side calls.
          Referer: `${siteConfig.url}/`,
          Origin: siteConfig.url,
        },
        body: JSON.stringify(payload),
      },
    );
    const fs: { success?: string } = await fsRes.json().catch(() => ({}));
    if (fsRes.ok && `${fs.success}` === "true") {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "delivery_error" }, { status: 502 });
  }
}
