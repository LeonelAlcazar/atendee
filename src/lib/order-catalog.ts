import { site } from '@/content/site';
import { buildPriceList } from './price-list-maker';
import { makeWhatsAppLink } from './whatsapp-link';
import { money } from './tool-numbers';

export const deliveryOptions = ['Retiro en el local', 'Envío a domicilio', 'Retiro o envío'] as const;
export type CatalogDraft = {
  business: string;
  phone: string;
  products: string;
  delivery: typeof deliveryOptions[number];
};
export type Catalog = Omit<CatalogDraft, 'products'> & {
  items: { name: string; cents: number }[];
};

const base = site.url + '/mi-pedido';
const version = '#v1.';
const maxLength = 1200;
const badText = /[\p{Cc}\p{Cs}\p{Bidi_Control}\u200b\u2028\u2029\ufeff<>]|https?:|www\./iu;
const maxPriceCents = 9_999_999_999;
export const catalogLimit = 18;
export const maxUnits = 99;
type Issue = { ok: false; field: keyof CatalogDraft; error: string };
type Result = Issue | { ok: true; catalog: Catalog; url: string };

function encode(catalog: Catalog): string {
  const data = [catalog.business, catalog.phone, deliveryOptions.indexOf(catalog.delivery),
    ...catalog.items.map(item => [item.name, item.cents])];
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  const payload = btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  return base + version + payload;
}

export function createCatalog(draft: CatalogDraft): Result {
  const business = draft.business.trim();
  if (!business || business.length > 55 || badText.test(business)) {
    return { ok: false, field: 'business', error: 'Escribí el nombre del negocio sin enlaces, en hasta 55 caracteres.' };
  }
  const link = makeWhatsAppLink(draft.phone, '', 'ar');
  if (!link) return { ok: false, field: 'phone', error: 'Revisá el celular argentino. Incluí el código de área y el número.' };
  if (!deliveryOptions.includes(draft.delivery)) return { ok: false, field: 'delivery', error: 'Elegí una modalidad de entrega.' };
  const invalid = (error: string): Issue => ({ ok: false, field: 'products', error });
  if (draft.products.length > 3000) return invalid('Acortá la lista para que entre en el enlace.');
  const list = buildPriceList({ products: draft.products });
  if (!list.ok) return invalid(list.errors[0]);
  if (list.items.length > catalogLimit) return invalid(`Usá hasta ${catalogLimit} productos por catálogo.`);
  const names = new Set<string>();
  for (const { name, price } of list.items) {
    if (badText.test(name) || name.length > 50) return invalid('Usá hasta 50 caracteres por producto, sin enlaces.');
    const key = name.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
    if (names.has(key)) return invalid(`«${name}» se repite. Diferenciá cada producto por tamaño o presentación.`);
    names.add(key);
    if (price <= 0 || Math.round(price * 100) > maxPriceCents) return invalid(`Revisá el precio de «${name}». Usá un importe positivo de hasta ocho cifras enteras.`);
  }
  const catalog = {
    business, phone: new URL(link).pathname.slice(1), delivery: draft.delivery,
    items: list.items.map(({ name, price }) => ({ name, cents: Math.round(price * 100) })),
  };
  const url = encode(catalog);
  if (url.length > maxLength) return invalid('El enlace es muy largo para el QR. Acortá algunos nombres o dividí la lista en dos catálogos.');
  return { ok: true, catalog, url };
}

export function editCatalog(catalog: Catalog): CatalogDraft {
  const { business, phone, delivery, items } = catalog;
  const products = items.map(({ name, cents }) => name + '\t' + (cents / 100).toFixed(2).replace('.', ',')).join('\n');
  return { business, phone, delivery, products };
}

// The fragment is public, editable input. It never supplies an arbitrary URL,
// HTML, a user ID or an instruction to send a message.
export function parseCatalog(url: string): Catalog | null {
  if (!url.startsWith(base + version) || url.length > maxLength) return null;
  const payload = url.slice(base.length + version.length);
  if (!/^[A-Za-z0-9_-]+$/.test(payload)) return null;
  try {
    const bytes = Uint8Array.from(atob(payload.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
    const data: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (!Array.isArray(data) || data.length < 4 || data.length > catalogLimit + 3) return null;
    const [business, phone, method, ...rows] = data;
    if (typeof business !== 'string' || typeof phone !== 'string' || !Number.isInteger(method) || !deliveryOptions[method]) return null;
    const items: Catalog['items'] = [];
    for (const row of rows) {
      if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== 'string'
        || !Number.isSafeInteger(row[1]) || row[1] <= 0 || row[1] > maxPriceCents) return null;
      items.push({ name: row[0], cents: row[1] });
    }
    const check = createCatalog(editCatalog({ business, phone, delivery: deliveryOptions[method], items }));
    return check.ok && check.url === url ? check.catalog : null;
  } catch {
    return null;
  }
}

export function catalogFromHash(hash: string) {
  return parseCatalog(base + hash);
}

export function orderSummary(catalog: Catalog, counts: number[], shipping: boolean, note: string) {
  const lines: string[] = [];
  let cents = 0;
  let units = 0;
  for (const [index, item] of catalog.items.entries()) {
    const qty = counts[index];
    if (!Number.isInteger(qty) || qty < 1 || qty > maxUnits) continue;
    cents += item.cents * qty;
    units += qty;
    lines.push(`• ${qty} × ${item.name} — ${money(item.cents * qty / 100)}`);
  }
  const delivery = catalog.delivery === deliveryOptions[2] ? deliveryOptions[Number(shipping)] : catalog.delivery;
  const total = money(cents / 100);
  const comments = note.replace(/\s+/g, ' ').trim().slice(0, 160);
  const text = [
    `Hola, ${catalog.business}. Quisiera pedir`, ...lines, '', `Total de productos: ${total}`, delivery,
    ...(comments ? [`Aclaración: ${comments}`] : []),
    delivery === deliveryOptions[1] ? '¿Me confirmás disponibilidad y costo de envío?' : '¿Me confirmás disponibilidad y horario de retiro?',
  ].join('\n');
  const url = units ? makeWhatsAppLink(catalog.phone, text, 'ar') : null;
  return { total, units, text, url, needsCopy: !!units && (!url || url.length > 2000) };
}
