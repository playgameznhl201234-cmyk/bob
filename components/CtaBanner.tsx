import Reveal from "./Reveal";
import Button from "./ui/Button";
import { bookHref } from "@/lib/config";

export default function CtaBanner() {
  return (
    <section
      aria-label="Book a free 30-min session"
      id="book-band" className="bg-brand"
    >
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="font-heading text-h2 text-white">
            Start with 30 free minutes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-balance text-lead text-white/90">
            Meet Diana, talk about what you&rsquo;d like to do, and see if it feels right.
          </p>
          <Button href={bookHref("banner")} variant="onBrand" size="lg" className="mt-8">
            Book a free 30-min session
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
