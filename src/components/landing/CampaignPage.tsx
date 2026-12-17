import Link from 'next/link';
import { campaigns, type Campaign } from '@/content/campaigns';
import { buildDemoLink } from '@/lib/leads';
import { pageGraph } from '@/lib/structured-data';
import { JsonLd } from '@/components/jsonld';
import { Button } from '@/components/ui/Button';
import { ChatMockup } from '@/components/ui/ChatMockup';
import { Faq } from './Faq';

export function CampaignPage({ source }: { source: Campaign }) {
  const copy = campaigns[source];
  const href = buildDemoLink(source);
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-8 pb-12 md:px-8 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <p className="text-sm font-semibold text-coral-strong">{copy.audience}</p>
          <h1 className="mt-4 text-balance text-headline">
            {copy.title} <span className="text-faint">{copy.accent}</span>
          </h1>
          <p className="mt-5 max-w-lg text-pretty text-lead text-muted">{copy.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button size="lg" href={href} data-cta={source + '-hero-demo'} className="w-full sm:w-auto">{copy.cta}</Button>
            <Link href="/precios" data-cta={source + '-pricing'} className="inline-flex min-h-11 items-center font-semibold hover:underline">Ver precios</Link>
          </div>
        </div>
        <div className="rounded-4xl bg-forest p-3 sm:p-10" data-funnel-view="campaign_example">
          <ChatMockup messages={copy.messages} result={copy.result} className="mx-auto" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <h2 className="text-headline">Cómo funciona</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {copy.steps.map(([title, detail], i) => (
            <li key={title} className="border-t border-line-strong pt-5">
              <span className="font-semibold text-coral-strong">0{i + 1}</span>
              <h3 className="mt-3 text-title">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{detail}</p>
            </li>
          ))}
        </ol>
        <Button href={href} data-cta={source + '-steps-demo'} size="lg" className="mt-8 w-full sm:w-auto">{copy.cta}</Button>
      </section>
      <Faq items={copy.faq} />
      <JsonLd value={pageGraph({ ...copy.page, faq: copy.faq })} />
    </>
  );
}
