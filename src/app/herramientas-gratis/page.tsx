import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, Barcode, BellRing, Boxes, Calculator, ChartNoAxesCombined,
  Banknote, ContactRound, FileText, Gift, HandCoins, Link2, ListOrdered, MessageCircle,
  MessagesSquare, QrCode, ShoppingBag, TrendingUp, Trophy,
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
  card: ContactRound, bio: Link2, gift: Gift, cash: Banknote, flow: TrendingUp,
  welcome: MessagesSquare, collection: HandCoins,
  price: Calculator, quote: FileText, list: ListOrdered, qr: QrCode, linkGenerator: MessageCircle,
  reminder: BellRing, stock: Boxes, balance: ChartNoAxesCombined, barcode: Barcode, draw: Trophy,
};
const groups = [
  { id: 'clientes', label: 'WhatsApp', tools: ['welcome', 'linkGenerator', 'reminder', 'collection'] },
  { id: 'redes', label: 'Diseño y redes', tools: ['card', 'gift', 'bio', 'draw'] },
  { id: 'ventas', label: 'Precios y ventas', tools: ['quote', 'price', 'list', 'balance'] },
  { id: 'caja', label: 'Caja', tools: ['cash', 'flow'] },
  { id: 'inventario', label: 'Local e inventario', tools: ['stock', 'barcode', 'qr'] },
] as const;
const order: ToolId[] = ['orders', ...groups.flatMap(group => [...group.tools])];
const card = (id: ToolId) => toolCards.find(item => item.id === id)!;

function FeaturedTool() {
  return (
    <Link href={pages.orders.path} prefetch={false}
      className="group relative flex items-center justify-between gap-5 overflow-hidden rounded-3xl bg-forest px-6 py-7 text-white shadow-card transition-shadow hover:shadow-float sm:px-10 sm:py-10">
      <div className="relative z-10 max-w-md sm:w-[55%]">
        <h2 className="text-balance text-[1.75rem] font-semibold leading-[1.1] tracking-tight sm:text-4xl">{card('orders').name}</h2>
        <p className="mt-3 max-w-sm text-pretty leading-snug text-white/85 sm:text-lg">{card('orders').detail}</p>
        <span className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-surface px-5 text-[0.9375rem] font-semibold text-forest">
          Crear mi catálogo gratis <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-7 right-[6%] hidden w-[33%] max-w-[270px] rotate-[5deg] rounded-[2rem] border-[5px] border-white bg-white p-4 pb-10 text-ink shadow-float transition-transform duration-300 group-hover:rotate-2 sm:block">
        <div className="mb-2 flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-coral-tint text-coral-strong"><ShoppingBag size={19} /></span>
          <p className="text-lg font-semibold tracking-tight">Café del Río</p>
        </div>
        {['Café molido', 'Pan de campo'].map((product, i) => (
          <div key={product} className="flex items-center justify-between gap-1 border-b py-3 text-sm font-semibold">
            <span>{product}</span>
            <span className="flex items-center gap-1.5 rounded-full bg-bg pl-2">− {i + 1}<span className="grid size-6 place-items-center rounded-full bg-forest text-white">+</span></span>
          </div>
        ))}
        <div className="mt-4 rounded-full bg-coral-fill px-1 py-2.5 text-center text-sm font-semibold text-white">Pedir por WhatsApp</div>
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
          Armá tu catálogo, diseñá tarjetas o cerrá la caja del día. Sin registro, desde el celular o la compu.
        </p>
      </header>
      <nav aria-label="Herramientas gratis para negocios" className="mt-6">
        <div className="mb-6 flex flex-wrap gap-1.5 sm:mb-8 sm:gap-2">
          {groups.map(group => (
            <a key={group.id} href={'#' + group.id} className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-3 text-sm font-semibold hover:bg-white sm:px-4">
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
                  <li key={id} className={id === 'qr' ? 'sm:col-span-2' : undefined}>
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
