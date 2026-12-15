import type { Metadata, Viewport } from "next";
import { Lora, Raleway, Dancing_Script } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
  preload: false, // only the word “Diana” in the logo script uses it
});

export const metadata: Metadata = {
  metadataBase: new URL("https://painfreediana.com"),
  // "./" resolves per route, so each page is canonical to itself, not to the home page.
  alternates: { canonical: "./" },
  title: "Personal Trainer in Saskatoon | PainFreeDiana",
  description:
    "One-on-one personal training in Saskatoon with Diana Kovalenko for adults and youth athletes, in English or Ukrainian. Your first 30 minutes are free.",
  openGraph: {
    title: "Personal Trainer in Saskatoon | PainFreeDiana",
    description:
      "One-on-one personal training in Saskatoon. Your first 30 minutes with Diana are free.",
    type: "website",
    locale: "en_CA",
    siteName: "PainFreeDiana",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f3ea",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${raleway.variable} ${dancing.variable}`}
    >
      <body className="antialiased">
        <noscript>
          {/* scroll-reveal is JS-driven — keep content visible without it */}
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
        {siteConfig.recaptcha && <CookieConsent />}
      </body>
    </html>
  );
}
