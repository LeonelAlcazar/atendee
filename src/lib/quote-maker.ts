import { argentinaToday } from './dates';
import { decimal, money, parseAmount } from '@/lib/tool-numbers';

export type QuoteLine = { description: string; quantity: string; price: string };
export type QuoteDetails = {
  business?: string;
  customer?: string;
  reference?: string;
  terms?: string;
};
export type QuoteIssue = { index: number; field: keyof QuoteLine; message: string };
export type Quote = {
  title: string;
  date: string;
  business: string;
  customer: string;
  terms: string;
  lines: { description: string; calculation: string; cents: number }[];
  totalCents: number;
  text: string;
};

const maxCents = 99_999_999_999_999;

export function createQuote(
  items: readonly QuoteLine[],
  details: QuoteDetails = {},
  now = new Date(),
): { quote: Quote; issue?: never } | { issue: QuoteIssue; quote?: never } {
  const lines: Quote['lines'] = [];
  let totalCents = 0;

  if (!items.length) {
    return { issue: { index: 0, field: 'description', message: 'Agregá un producto o servicio.' } };
  }
  for (const [index, item] of items.entries()) {
    const description = item.description.trim();
    if (!description) {
      return { issue: { index, field: 'description', message: 'Escribí el producto o servicio.' } };
    }
    const quantity = parseAmount(item.quantity);
    if (!quantity) {
      return { issue: { index, field: 'quantity', message: 'Usá una cantidad mayor que cero con hasta dos decimales.' } };
    }
    const price = parseAmount(item.price);
    if (!price) {
      return { issue: { index, field: 'price', message: 'Usá un precio mayor que cero con hasta dos decimales.' } };
    }

    // Multiply hundredths of a unit by cents without overflowing Number.
    // Round each displayed line half up, then sum those exact cents.
    const product = BigInt(Math.round(quantity * 100)) * BigInt(Math.round(price * 100));
    const cents = (product + 50n) / 100n;
    if (!cents) {
      return { issue: { index, field: 'price', message: 'El importe del renglón tiene que llegar a un centavo.' } };
    }
    if (cents > BigInt(maxCents - totalCents)) {
      return { issue: { index, field: 'price', message: `El total no puede superar ${money(maxCents / 100)}.` } };
    }
    totalCents += Number(cents);
    lines.push({ description, calculation: `${decimal(quantity)} × ${money(price)}`, cents: Number(cents) });
  }

  const date = argentinaToday(now).split('-').reverse().join('/');
  const title = ['Presupuesto', details.reference?.trim()].filter(Boolean).join(' ');
  const business = details.business?.trim() ?? '';
  const customer = details.customer?.trim() ?? '';
  const terms = details.terms?.trim() ?? '';
  const text = [
    [`*${title}*`, date, business && `De ${business}`, customer && `Para ${customer}`].filter(Boolean).join('\n'),
    lines.map((line) => `• ${line.description}\n${line.calculation} = ${money(line.cents / 100)}`).join('\n'),
    `*Total (ARS) ${money(totalCents / 100)}*`,
    terms,
  ].filter(Boolean).join('\n\n');
  return { quote: { title, date, business, customer, terms, lines, totalCents, text } };
}
