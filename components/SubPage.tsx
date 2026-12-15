import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import CtaBanner from "./CtaBanner";
import ScrollProgress from "./ScrollProgress";

/** Shared frame for the inner pages: same header, closing booking band and footer as the home page. */
export default function SubPage({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <Header home={false} />
      <main id="main">{children}</main>
      <CtaBanner />
      <Footer />
    </>
  );
}
