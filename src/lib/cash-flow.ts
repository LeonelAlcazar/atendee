import { argentinaToday } from './dates';
import { money, parseAmount } from './tool-numbers';

export const flowLimit = 12;
export type FlowRow = { income: string; expense: string };
export type FlowInput = { month: string; initial: string; rows: FlowRow[] };
export const flowExample = {
  initial: '80.000',
  rows: [
    { income: '450.000', expense: '390.000' },
    { income: '320.000', expense: '490.000' },
    { income: '510.000', expense: '410.000' },
  ],
};
const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const validMonth = /^[1-9]\d{3}-(0[1-9]|1[0-2])$/;

export function monthLabel(start: string, offset: number) {
  if (!validMonth.test(start)) return `Mes ${offset + 1}`;
  const index = Number(start.slice(5)) - 1 + offset;
  const year = Number(start.slice(0, 4)) + Math.floor(index / 12);
  return `${months[index % 12]} ${year}`;
}

type Period = { month: string; income: number; expense: number };
type FlowData = { initial: number; periods: Period[] };
export type FlowIssue = { field: string; message: string };

export function validateFlow(input: FlowInput, now = new Date()): { data: FlowData } | { issue: FlowIssue } {
  const month = input.month.trim() || argentinaToday(now).slice(0, 7);
  if (!validMonth.test(month)) {
    return { issue: { field: 'month', message: 'Elegí el mes y el año de inicio.' } };
  }
  const raw = input.initial.trim();
  const negative = /^[-−]/.test(raw);
  const amount = parseAmount(negative ? raw.slice(1) : raw || '0');
  if (amount === null) {
    return { issue: { field: 'initial', message: 'Revisá el saldo inicial. Podés usar un importe negativo, como −12.500,50.' } };
  }
  if (input.rows.length > flowLimit) {
    return { issue: { field: 'month', message: `Podés proyectar hasta ${flowLimit} meses por vez.` } };
  }

  // A blank month inside the period carries the previous balance. A typed
  // zero deliberately includes a month even when it is the final one.
  let count = input.rows.length;
  while (count && !input.rows[count - 1].income.trim() && !input.rows[count - 1].expense.trim()) count--;
  if (!count) {
    return { issue: { field: 'income-0', message: 'Ingresá un ingreso o un egreso. Para un mes sin movimientos, escribí 0.' } };
  }

  const periods: Period[] = [];
  for (const [index, row] of input.rows.slice(0, count).entries()) {
    const income = parseAmount(row.income.trim() || '0');
    const expense = parseAmount(row.expense.trim() || '0');
    const label = monthLabel(month, index);
    if (income === null || expense === null) {
      return { issue: {
        field: `${income === null ? 'income' : 'expense'}-${index}`,
        message: `${label} · Cargá ingresos y egresos sin signo, con hasta dos decimales.`,
      } };
    }
    periods.push({ month: label, income: Math.round(income * 100), expense: Math.round(expense * 100) });
  }
  const initial = Math.round(amount * 100) * (negative && amount ? -1 : 1);
  return { data: { initial, periods } };
}

// Inputs are capped at 10^14 cents each. Even a full year of movements
// plus the opening balance stays within JavaScript's safe integer range.
export function cashFlowReport({ initial, periods }: FlowData) {
  let closing = initial;
  let incomeTotal = 0;
  let expenseTotal = 0;
  const rows = periods.map((period) => {
    const opening = closing;
    const net = period.income - period.expense;
    closing += net;
    incomeTotal += period.income;
    expenseTotal += period.expense;
    return { ...period, opening, net, closing };
  });
  const negative = rows.filter((row) => row.closing < 0);
  const note = negative.length
    ? `${negative.length === 1 ? '1 mes en rojo' : `${negative.length} meses en rojo`}. Primer cierre negativo en ${negative[0].month} por ${money(Math.abs(negative[0].closing) / 100)}.`
    : 'Todos los meses cierran con saldo positivo o en cero.';
  const text = [
    '*Flujo de caja mensual · ARS*',
    `Saldo inicial · ${money(initial / 100)}`,
    `Ingresos · ${money(incomeTotal / 100)}`,
    `Egresos · ${money(expenseTotal / 100)}`,
    '',
    '*Saldo al cierre de cada mes*',
    ...rows.map((row) => `${row.month} · ${money(row.closing / 100)}`),
    '',
    note,
  ].join('\n');
  return { rows, initial, closing, incomeTotal, expenseTotal, note, text, negativeCount: negative.length };
}

export type FlowReport = ReturnType<typeof cashFlowReport>;

export function cashFlowCsv({ rows }: FlowReport) {
  // Only generated month labels and validated numeric amounts enter the file.
  const lines = rows.map(({ month, opening, income, expense, net, closing }) => {
    const amounts = [opening, income, expense, net, closing].map((cents) =>
      (cents / 100).toFixed(2).replace('.', ','),
    );
    return [month, ...amounts].join(';');
  });
  return '\uFEFFMes;Saldo inicial;Ingresos;Egresos;Neto del mes;Saldo al cierre\r\n' + lines.join('\r\n') + '\r\n';
}
