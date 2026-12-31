import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { pages } from '@/content/pages';
import { site } from '@/content/site';
import { toolCards, toolDetails } from '@/content/tools';
import { ToolOfferProvider } from './ToolOffer';
import { JsonLd } from '@/components/jsonld';
import { pageGraph } from '@/lib/structured-data';

type Key = keyof typeof toolDetails;

export function ToolPage({ tool, children }: { tool: Key; children: ReactNode }) {
  const page = pages[tool];
  const { heading, intro, faq, guide, next } = toolDetails[tool];
  const url = site.url + page.path;
  const links = [
    ...next.map(id => ({
      href: pages[id].path,
      label: toolCards.find(card => card.id === id)!.name,
    })),
    guide,
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-3 sm:px-6 sm:pt-6">
      <Link href={pages.tools.path} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft size={15} aria-hidden /> Herramientas gratis
      </Link>
      <header className="mt-3 text-center sm:mt-5">
        <h1 className="text-balance text-headline">{heading}<span className="text-coral">.</span></h1>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-muted sm:text-lg">{intro}</p>
      </header>
      <section data-tool={tool} aria-label={heading} data-clarity-mask="true"
        className="mt-6 rounded-3xl bg-surface p-4 shadow-card sm:mt-8 sm:p-8">
        <ToolOfferProvider>{children}</ToolOfferProvider>
        <noscript>Activá JavaScript para usar esta herramienta en tu navegador.</noscript>
      </section>
      <p className="mt-4 text-center text-sm text-muted">Gratis y sin registro. Los datos se procesan en tu navegador.</p>
      <div data-consent-slot />
      <section className="mt-12 sm:mt-16" aria-labelledby="dudas">
        <h2 className="text-title" id="dudas">Preguntas frecuentes</h2>
        <div className="mt-3">
          {faq.map(({ q, a }) => (
            <details key={q} className="group border-b border-line">
              <summary className="flex min-h-14 items-center justify-between gap-4 py-4 font-semibold leading-snug">
                {q}
                <Plus className="shrink-0 group-open:rotate-45" size={18} aria-hidden />
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <nav aria-label="Herramientas y guías relacionadas" className="mt-12">
        <h2 className="text-title">Para seguir</h2>
        <ul className="mt-3">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link prefetch={false} className="flex min-h-12 items-center justify-between gap-3 py-2 font-semibold text-coral-strong hover:underline" href={href}>
                {label}<ArrowRight className="shrink-0" size={17} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <JsonLd value={pageGraph({
        ...page, faq,
        extra: [{
          '@type': 'WebApplication',
          '@id': url + '#herramienta',
          url,
          name: page.title,
          description: page.description,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'es-AR',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'ARS' },
          mainEntityOfPage: { '@id': url + '#webpage' },
        }],
      })} />
    </div>
  );
}
