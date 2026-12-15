"use client";

import { useId, useMemo, useState } from "react";
import Faqs from "./Faqs";

type QA = { question: string; answer: string };

/**
 * Searchable questions. Every answer is a native <details>, so it works without
 * scripting and stays in the page text for search engines.
 */
export default function QuestionSearch({ items }: { items: QA[] }) {
  const [q, setQ] = useState("");
  const id = useId();
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? items.filter((x) => (x.question + " " + x.answer).toLowerCase().includes(t)) : items;
  }, [q, items]);

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        Search the questions
      </label>
      <input
        id={id}
        type="search"
        name="q"
        autoComplete="off"
        spellCheck={false}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search the questions…"
        className="w-full rounded-full border border-line-strong bg-white px-5 py-3.5 text-base text-ink shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />
      <p className="mt-3 text-sm text-ink-soft" role="status" aria-live="polite">
        {shown.length === 0 ? "Nothing matches that word. Try another, or send Diana a message." : `${shown.length} of ${items.length} questions`}
      </p>
      <div className="mt-6">{shown.length > 0 && <Faqs items={shown} />}</div>
    </div>
  );
}
