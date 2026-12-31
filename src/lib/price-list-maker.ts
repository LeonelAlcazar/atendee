import { decimal, money, parseAmount } from '@/lib/tool-numbers';

export const productLimit = 500;
export type Adjustment = 'none' | 'increase' | 'discount';

type Input = {
  products: string;
  business?: string;
  adjustment?: Adjustment;
  percentage?: string;
};

type Item = { name: string; price: number };
type Result =
  | { ok: false; errors: string[]; percentageError?: string }
  | { ok: true; business: string; items: Item[]; text: string; adjustmentLabel: string };

// Keep empty spreadsheet cells, so a missing price never turns the last
// number of a product name into a price.
function columns(line: string) {
  if (line.includes('\t')) return line.split('\t').map((cell) => cell.trim());
  const parts = line.trim().split(/\s+/);
  if (parts.length === 1 && !/^[\d$]/.test(parts[0])) return [parts[0], ''];
  let price = parts.pop() ?? '';
  if (parts.at(-1) === '$') price = parts.pop() + price;
  if (parts.at(-1)?.toUpperCase() === 'ARS') price = parts.pop() + ' ' + price;
  return [parts.join(' '), price];
}

function adjustedPrice(price: number, factor: bigint) {
  // Both inputs have at most two decimals. Apply the percentage once,
  // then round half a cent up even for amounts beyond safe multiplication.
  const cents = BigInt(Math.round(price * 100));
  const result = (cents * factor + 5_000n) / 10_000n;
  return result <= 99_999_999_999_999n ? Number(result) / 100 : null;
}

export function buildPriceList({
  products, business = '', adjustment = 'none', percentage = '',
}: Input): Result {
  const errors: string[] = [];
  let percentageError: string | undefined;
  let factor = 10_000n;
  let adjustmentLabel = '';
  if (adjustment !== 'none') {
    const percent = parseAmount(percentage);
    const discount = adjustment === 'discount';
    if (percent === null || /[$a-z]/i.test(percentage)) {
      percentageError = 'Ingresá un porcentaje de cero o más con hasta dos decimales.';
    } else if (discount && percent > 100) {
      percentageError = 'El descuento puede ser de hasta el 100 %.';
    } else {
      factor += BigInt(Math.round(percent * 100)) * (discount ? -1n : 1n);
      adjustmentLabel = `${discount ? 'Descuento' : 'Aumento'} del ${decimal(percent)} % aplicado`;
    }
  }

  const items: Item[] = [];
  let count = 0;
  let first = true;
  for (const [index, line] of products.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue;
    const cells = columns(line);
    const [name, value] = cells;
    const header = first && cells.length === 2 && /^(producto|artículo|nombre)$/i.test(name)
      && /^precio( unitario| \(ARS\))?$/i.test(value);
    first = false;
    if (header) continue;
    if (++count > productLimit) {
      errors.push(`Podés crear listas de hasta ${productLimit} productos.`);
      break;
    }

    const row = `Fila ${index + 1}`;
    if (cells.length !== 2) {
      errors.push(`${row} · Pegá solo las columnas de producto y precio.`);
    } else if (!name) {
      errors.push(`${row} · Escribí el nombre del producto antes del precio.`);
    } else {
      const price = parseAmount(value);
      if (price === null) {
        errors.push(`${row} · Revisá el precio al final del renglón. Usá un importe como 4.500,50.`);
        continue;
      }
      const adjusted = adjustedPrice(price, factor);
      if (adjusted === null) {
        errors.push(`${row} · El precio ajustado supera el máximo de ${money(999_999_999_999.99)}.`);
      } else {
        items.push({ name, price: adjusted });
      }
    }
  }
  if (!count) errors.push('Agregá al menos un producto con su precio.');
  if (errors.length || percentageError) return { ok: false, errors, percentageError };

  const title = business.trim();
  const text = [
    title ? `${title} · Lista de precios` : 'Lista de precios',
    '',
    ...items.map(({ name, price }) => `${name} — ${money(price)}`),
  ].join('\n');
  return { ok: true, business: title, items, text, adjustmentLabel };
}
