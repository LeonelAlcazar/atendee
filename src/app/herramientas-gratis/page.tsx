import Link from 'next/link';
import { ArrowUpRight, Calculator, FileText, ListOrdered, MessageCircle, QrCode } from 'lucide-react';
import { pages } from '@/content/pages';
import { site } from '@/content/site';
import { toolCards } from '@/content/tools';
import { createPageMetadata } from '@/lib/metadata';
import { pageGraph } from '@/lib/structured-data';
import { JsonLd } from '@/components/jsonld';

const page = pages.tools;
export const metadata = createPageMetadata(page);
const icons = { price: Calculator, quote: FileText, list: ListOrdered, qr: QrCode, linkGenerator: MessageCircle };

export default function FreeTools() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-20 pt-9 sm:px-8 sm:pt-16">
      <header className="max-w-3xl">
        <h1 className="text-balance text-headline">Herramientas gratis para tu negocio<span className="text-coral">.</span></h1>
        <p className="mt-4 text-pretty text-lead text-muted">
          Calculá precios, prepará una cotización o creá un QR para tu local. Sin registro, desde el celular o la compu.
        </p>
      </header>
      <nav aria-label="Herramientas gratis para negocios" className="mt-8 sm:mt-10">
        <ul className="grid gap-4 sm:grid-cols-2">
          {toolCards.map(({ id, name, detail }) => {
            const Icon = icons[id];
            const featured = id === 'quote';
            return (
              <li key={id} className={featured ? 'sm:col-span-2' : ''}>
                <Link href={pages[id].path} prefetch={false}
                  className={`group flex h-full items-start gap-3 rounded-3xl p-5 shadow-card transition-shadow hover:shadow-float sm:gap-5 sm:p-7 ${featured ? 'bg-forest text-white' : 'bg-surface'}`}>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full sm:size-12 ${featured ? 'bg-white/10' : 'bg-forest-tint text-forest'}`}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden />
                  </span>
                  <div className="flex-1">
                    <h2 className="text-balance text-xl font-semibold leading-tight tracking-tight sm:text-2xl">{name}</h2>
                    <p className={`mt-2 text-pretty leading-snug ${featured ? 'text-white/85' : 'text-muted'}`}>{detail}</p>
                  </div>
                  <ArrowUpRight size={19} aria-hidden className="mt-1 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div data-consent-slot />
      <JsonLd value={pageGraph({
        ...page, extra: [{
          '@type': 'ItemList',
          name: page.title,
          itemListElement: toolCards.map(({ id, name }, index) => ({
            '@type': 'ListItem', name, position: index + 1, url: site.url + pages[id].path,
          })),
        }],
      })} />
    </div>
  );
}
