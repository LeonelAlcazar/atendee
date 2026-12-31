import { argentinaToday } from './dates';
import { decimal, money, parseAmount } from './tool-numbers';

export const cashFields = {
  opening: 'Saldo inicial',
  sales: 'Ventas en efectivo',
  other: 'Otros ingresos',
  expenses: 'Retiros y gastos',
  cards: 'Tarjetas',
  transfers: 'Transferencias',
  wallets: 'QR o billeteras',
};

// Face values in cents. The $10 note and coin are separate counts.
// https://www.bcra.gob.ar/archivos/Pdfs/comytexord/C102644.pdf
export const cashGroups = [
  { title: 'Billetes', values: [2_000_000, 1_000_000, 200_000, 100_000, 50_000, 20_000, 10_000, 5000, 2000, 1000] },
  { title: 'Monedas', values: [1000, 500, 200, 100, 50, 25, 10, 5, 1] },
].map(({ title, values }) => ({
  title,
  pieces: values.map((cents) => ({
    cents,
    id: `${title}-${cents}`,
    label: cents < 100 ? `${cents} ctvs.` : `$ ${decimal(cents / 100)}`,
  })),
}));

type Movement = keyof typeof cashFields;
export type CashInput = Partial<Record<Movement, string>> & {
  date?: string;
  mode: 'total' | 'pieces';
  counted?: string;
  pieces?: Record<string, string>;
};
export const cashExample: CashInput = {
  mode: 'total', opening: '20.000', sales: '83.500', other: '1.000', expenses: '8.000',
  cards: '46.000', transfers: '27.500', wallets: '13.000', counted: '96.000',
  pieces: { 'Billetes-2000000': '4', 'Billetes-1000000': '1', 'Billetes-200000': '3' },
};

type Row = { label: string; cents: number };
type Section = { title: string; rows: Row[] };
type CashData = {
  date: string;
  movements: Record<Movement, number>;
  counted: number;
  breakdown: Section[];
};
type Issue = { field: string; message: string };

export function validateCash(input: CashInput, now = new Date()): { data: CashData } | { issue: Issue } {
  const date = input.date?.trim() || argentinaToday(now);
  const day = new Date(date + 'T00:00:00Z');
  if (!/^[1-9]\d{3}-\d\d-\d\d$/.test(date) || isNaN(day.getTime()) || !day.toISOString().startsWith(date)) {
    return { issue: { field: 'date', message: 'Revisá la fecha del cierre.' } };
  }
  const movements = {} as Record<Movement, number>;
  for (const field of Object.keys(cashFields) as Movement[]) {
    const amount = parseAmount(input[field]?.trim() || '0');
    if (amount === null) {
      return { issue: { field, message: `${cashFields[field]} · Usá un importe de cero o más, con hasta dos decimales.` } };
    }
    movements[field] = Math.round(amount * 100);
  }

  let counted = 0;
  const breakdown: Section[] = [];
  if (input.mode === 'total') {
    const amount = parseAmount(input.counted ?? '');
    if (amount === null) {
      return { issue: { field: 'counted', message: 'Ingresá el efectivo contado. Si la caja está vacía, escribí 0.' } };
    }
    counted = Math.round(amount * 100);
  } else {
    let entered = false;
    for (const { title, pieces } of cashGroups) {
      const rows: Row[] = [];
      for (const { id, cents, label } of pieces) {
        const value = input.pieces?.[id]?.trim();
        if (!value) continue;
        entered = true;
        const quantity = Number(value);
        if (!/^\d+$/.test(value) || !Number.isSafeInteger(quantity)) {
          return { issue: { field: id, message: `${title} de ${label} · Escribí una cantidad entera de cero o más.` } };
        }
        if (!quantity) continue;
        const subtotal = quantity * cents;
        if (counted + subtotal > 99_999_999_999_999) {
          return { issue: { field: id, message: 'Revisá las cantidades. El efectivo contado supera el máximo de la calculadora.' } };
        }
        counted += subtotal;
        rows.push({ label: `${decimal(quantity)} × ${label}`, cents: subtotal });
      }
      if (rows.length) breakdown.push({ title, rows });
    }
    if (!entered) {
      return { issue: { field: cashGroups[0].pieces[0].id, message: 'Ingresá al menos una cantidad. Si la caja está vacía, escribí 0.' } };
    }
  }
  return { data: { date: date.split('-').reverse().join('/'), movements, counted, breakdown } };
}

// All sums, differences and comparisons use integer cents. The drawer and
// the sales total answer different questions and only share cash sales.
export function cashReport({ date, movements, counted, breakdown }: CashData) {
  const { opening, sales, other, expenses, cards, transfers, wallets } = movements;
  const expected = opening + sales + other - expenses;
  const difference = counted - expected;
  const status = difference < 0 ? 'Faltante' : difference > 0 ? 'Sobrante' : 'Caja cuadrada';
  const totalSales = sales + cards + transfers + wallets;
  const sections: Section[] = [
    { title: 'Movimientos en efectivo', rows: [
      { label: cashFields.opening, cents: opening },
      { label: cashFields.sales, cents: sales },
      { label: cashFields.other, cents: other },
      { label: cashFields.expenses, cents: expenses ? -expenses : 0 },
    ] },
    { title: 'Ventas del día', rows: [
      { label: 'Efectivo', cents: sales },
      { label: cashFields.cards, cents: cards },
      { label: cashFields.transfers, cents: transfers },
      { label: cashFields.wallets, cents: wallets },
      { label: 'Total de ventas', cents: totalSales },
    ] },
    ...breakdown,
  ];
  const text = [
    `*Cierre de caja · ${date}*`,
    `Efectivo esperado · ${money(expected / 100)}`,
    `Efectivo contado · ${money(counted / 100)}`,
    difference ? `*${status} · ${money(Math.abs(difference) / 100)}*` : '*Caja cuadrada · Sin diferencia*',
    ...sections.flatMap(({ title, rows }) => [
      '', `*${title}*`, ...rows.map(({ label, cents }) => `${label} · ${money(cents / 100)}`),
    ]),
  ].join('\n');
  return { date, expected, counted, difference, status, totalSales, sections, text };
}
