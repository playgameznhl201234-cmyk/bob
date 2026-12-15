import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubPage from "@/components/SubPage";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { bookHref } from "@/lib/config";
import { GOALS, NOT_MEDICAL } from "@/lib/goals";

export const dynamicParams = false;
export function generateStaticParams() {
  return GOALS.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const goal = GOALS.find((g) => g.slug === slug);
  return goal ? { title: `${goal.title} | PainFreeDiana`, description: goal.description } : {};
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed text-ink-soft">
          <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-deep" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default async function GoalPage({ params }: Props) {
  const { slug } = await params;
  const goal = GOALS.find((g) => g.slug === slug);
  if (!goal) notFound();

  return (
    <SubPage>
      <Section width="prose" labelledBy="goal-heading">
        <Link href="/help" className="text-sm font-semibold text-brand underline-offset-4 hover:underline">
          ← What we help with
        </Link>
        <h1 id="goal-heading" className="mt-4 font-heading text-h2 text-balance text-brand">
          {goal.title}
        </h1>
        <p className="mt-4 text-lead text-ink-soft">{goal.lead}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="lift rounded-2xl border border-line bg-white p-7 shadow-card">
            <h2 className="font-heading text-xl text-brand">This may be you if</h2>
            <Bullets items={goal.forYou} />
          </div>
          <div className="lift rounded-2xl border border-line bg-white p-7 shadow-card">
            <h2 className="font-heading text-xl text-brand">What we work on</h2>
            <Bullets items={goal.weWork} />
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-cream-deep p-7">
          <h2 className="font-heading text-xl text-brand-deep">Your first step is free</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">
            A 30-minute session in person in Saskatoon. Diana asks about your goals, watches how you move, and
            outlines your first four weeks, whether or not you train with her.
          </p>
          <Button href={bookHref("visit")} variant="accent" size="lg" className="mt-5 w-full sm:w-auto">
            Book a free 30-min session
          </Button>
        </div>
        <p className="mt-8 text-sm leading-relaxed text-ink-soft">{NOT_MEDICAL}</p>
      </Section>
    </SubPage>
  );
}
