import { decimal, parseAmount } from './tool-numbers';

export const stockLimit = 500;
export const stockExample = [
  'Producto; Actual; Objetivo',
  'Café 250 g; 4; 12',
  'Té verde; 15; 10',
  'Yerba 1 kg; 0; 6',
].join('\n');

type Item = { name: string; current: number; target: number; restock: number };
export type StockPlan =
  | { ok: false; errors: string[] }
  | { ok: true; items: Item[]; missing: number; message: string };

// A copied sheet uses tabs. The downloaded CSV uses semicolons, quotes the
// name and doubles embedded quotes. Preserve empty cells in both formats.
function columns(line: string) {
  const product = /^"((?:[^"]|"")*)"([;\t])/.exec(line);
  const separator = product?.[2] ?? (line.includes('\t') ? '\t' : ';');
  const cells = product
    ? [product[1].replaceAll('""', '"'), ...line.slice(product[0].length).split(separator)]
    : line.split(separator);
  return cells.map((cell, i) => {
    const value = cell.trim();
    return i && /^"[^"]*"$/.test(value) ? value.slice(1, -1) : value;
  });
}

function isHeader(cells: string[]) {
  const [name, current, target, restock] = cells.map((cell) =>
    cell.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/\s+/g, ' '),
  );
  return /^(producto|articulo|nombre|nombre del producto)$/.test(name)
    && /^(stock|actual|cantidad|disponible|stock actual|cantidad actual)$/.test(current)
    && /^(stock |cantidad )?(objetivo|minimo|minima|deseado|deseada)$/.test(target)
    && (cells.length === 3 || (cells.length === 4 && /^(a reponer|reponer|reposicion|faltante)$/.test(restock)));
}

function quantity(value: string) {
  return /^[\d.,]+$/.test(value) ? parseAmount(value) : null;
}

export function buildStockPlan(products: string): StockPlan {
  const items: Item[] = [];
  const errors: string[] = [];
  let first = true;
  let hasRestockColumn = false;
  let count = 0;
  for (const [index, line] of products.replace(/^\uFEFF/, '').split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue;
    const cells = columns(line);
    if (first && isHeader(cells)) {
      first = false;
      hasRestockColumn = cells.length === 4;
      continue;
    }
    first = false;
    if (++count > stockLimit) {
      errors.push(`Podés revisar hasta ${stockLimit} productos por vez.`);
      break;
    }

    const row = `Fila ${index + 1}`;
    const [name, actual, desired] = cells;
    if (cells.length !== 3 && !(hasRestockColumn && cells.length === 4)) {
      errors.push(`${row} · Separá el producto, el stock actual y el objetivo con punto y coma o tabulaciones.`);
      continue;
    }
    if (!name || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(name)) {
      errors.push(`${row} · Escribí el nombre del producto en una sola celda.`);
      continue;
    }
    const current = quantity(actual);
    const target = quantity(desired);
    if (current === null || target === null) {
      const field = current === null ? 'stock actual' : 'objetivo';
      errors.push(`${row} · Revisá el ${field}. Usá cero o una cantidad positiva con hasta dos decimales.`);
      continue;
    }

    // Recompute even when the user pastes a previously exported result.
    const restock = Math.max(0, Math.round(target * 100) - Math.round(current * 100)) / 100;
    items.push({ name, current, target, restock });
  }
  if (!count) errors.push('Agregá al menos un producto con el stock actual y el objetivo.');
  if (errors.length) return { ok: false, errors };

  const needed = items.filter((item) => item.restock > 0);
  const message = needed.length
    ? [
        'Hola, ¿me pasás precio y disponibilidad para reponer estos productos?',
        ...needed.map(({ name, restock }) => `• ${name} — ${decimal(restock)}`),
      ].join('\n')
    : 'Revisé el inventario. Todos los productos alcanzan el stock objetivo.';
  return { ok: true, items, missing: needed.length, message };
}

function csvProduct(name: string) {
  // Excel can interpret even a quoted field as a formula. Keep a protective
  // tab inside the quotes for those names, including full-width variants.
  const normalized = name.normalize('NFKC').replace(/^[\s\p{Cf}]+/u, '');
  const prefix = /^[=+@-]/.test(normalized) ? '\t' : '';
  return `"${prefix}${name.replaceAll('"', '""')}"`;
}

export function stockCsv(items: Item[]) {
  const rows = items.map(({ name, current, target, restock }) =>
    [csvProduct(name), ...[current, target, restock].map((value) => String(value).replace('.', ','))].join(';'),
  );
  return '\uFEFFProducto;Stock actual;Objetivo;A reponer\r\n' + rows.join('\r\n') + '\r\n';
}
