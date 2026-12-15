type QA = { question: string; answer: string };

/** Native <details>: works without JavaScript, and every answer stays in the page for search and find-in-page. */
export default function Faqs({ items }: { items: QA[] }) {
  return (
    <ul className="border-t border-line-strong">
      {items.map((x) => (
        <li key={x.question} className="border-b border-line-strong">
          <details className="faq group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-semibold text-ink transition-colors duration-200 hover:text-brand [&::-webkit-details-marker]:hidden">
              {x.question}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="max-w-[65ch] pb-6 leading-relaxed text-ink-soft">{x.answer}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
