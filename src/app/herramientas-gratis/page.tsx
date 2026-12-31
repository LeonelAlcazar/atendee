import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, Barcode, BellRing, Boxes, Calculator, ChartNoAxesCombined,
  FileText, ListOrdered, MessageCircle, QrCode, ShoppingBag, Trophy,
} from 'lucide-react';
import { pages } from '@/content/pages';
import { site } from '@/content/site';
import { toolCards, type ToolId } from '@/content/tools';
import { createPageMetadata } from '@/lib/metadata';
import { pageGraph } from '@/lib/structured-data';
import { JsonLd } from '@/components/jsonld';

const page = pages.tools;
export const metadata = createPageMetadata(page);

const icons = {
  price: Calculator, quote: FileText, list: ListOrdered, qr: QrCode, linkGenerator: MessageCircle,
  reminder: BellRing, stock: Boxes, balance: ChartNoAxesCombined, barcode: Barcode, draw: Trophy,
};
const groups = [
  { id: 'clientes', label: 'Clientes y redes', tools: ['linkGenerator', 'reminder', 'qr', 'draw'] },
  { id: 'ventas', label: 'Precios y ventas', tools: ['quote', 'price', 'list', 'balance'] },
  { id: 'inventario', label: 'Inventario', tools: ['stock', 'barcode'] },
] as const;
const order: ToolId[] = ['bio', ...groups.flatMap(group => [...group.tools])];
const card = (id: ToolId) => toolCards.find(item => item.id === id)!;

function FeaturedTool() {
  return (
    <Link href={pages.bio.path} prefetch={false}
      className="group relative flex items-center justify-between gap-5 overflow-hidden rounded-3xl bg-forest px-6 py-7 text-white shadow-card transition-shadow hover:shadow-float sm:px-10 sm:py-10">
      <div className="relative z-10 max-w-md sm:w-[55%]">
        <h2 className="text-balance text-[1.75rem] font-semibold leading-[1.1] tracking-tight sm:text-4xl">{card('bio').name}</h2>
        <p className="mt-3 max-w-sm text-pretty leading-snug text-white/85 sm:text-lg">{card('bio').detail}</p>
        <span className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-surface px-5 text-[0.9375rem] font-semibold text-forest">
          Crear mi página gratis <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-7 right-[6%] hidden w-[32%] max-w-[264px] rotate-6 rounded-[2rem] border-[5px] border-white bg-[#ffe6db] p-4 pb-11 text-center text-ink shadow-float transition-transform duration-300 group-hover:rotate-3 sm:block">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-coral-fill text-xl font-semibold text-white">M</div>
        <p className="mb-4 mt-2 text-lg font-semibold tracking-tight">Mora Estudio</p>
        {([['Catálogo', ShoppingBag], ['WhatsApp', MessageCircle]] as const).map(([text, Icon]) => (
          <div key={text} className="mt-2 flex items-center gap-3 rounded-xl bg-white px-3 py-3 text-sm font-semibold shadow-card">
            <Icon aria-hidden size={17} />{text}<ArrowUpRight className="ml-auto" size={15} />
          </div>
        ))}
      </div>
    </Link>
  );
}

export default function FreeTools() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-20 pt-9 sm:px-8 sm:pt-14">
      <header className="max-w-3xl">
        <h1 className="text-balance text-headline">Herramientas gratis para tu negocio<span className="text-coral">.</span></h1>
        <p className="mt-4 text-pretty text-lead text-muted">
          Creá tu página, calculá precios o prepará un presupuesto. Sin registro, desde el celular o la compu.
        </p>
      </header>
      <nav aria-label="Herramientas gratis para negocios" className="mt-6">
        <div className="mb-6 flex flex-wrap gap-2 sm:mb-8">
          {groups.map(group => (
            <a key={group.id} href={'#' + group.id} className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-3 text-sm font-semibold hover:bg-white sm:px-5">
              {group.label}
            </a>
          ))}
        </div>
        <FeaturedTool />
        {groups.map(group => (
          <section key={group.id} className="mt-10 sm:mt-12" aria-labelledby={group.id}>
            <h2 id={group.id} className="mb-4 text-title">{group.label}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {group.tools.map(id => {
                const { name, detail } = card(id);
                const Icon = icons[id];
                return (
                  <li key={id}>
                    <Link href={pages[id].path} prefetch={false}
                      className="group flex h-full items-start gap-3 rounded-3xl bg-surface p-5 shadow-card transition-shadow hover:shadow-float sm:gap-4 sm:p-6">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest-tint text-forest sm:size-12">
                        <Icon size={22} strokeWidth={1.8} aria-hidden />
                      </span>
                      <div className="flex-1">
                        <h3 className="text-balance text-xl font-semibold leading-tight tracking-tight sm:text-2xl">{name}</h3>
                        <p className="mt-2 text-pretty leading-snug text-muted">{detail}</p>
                      </div>
                      <ArrowUpRight size={19} aria-hidden className="mt-1 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </nav>
      <div data-consent-slot />
      <JsonLd value={pageGraph({
        ...page, extra: [{
          '@type': 'ItemList',
          name: page.title,
          itemListElement: order.map((id, index) => ({
            '@type': 'ListItem', name: card(id).name, position: index + 1, url: site.url + pages[id].path,
          })),
        }],
      })} />
    </div>
  );
}
