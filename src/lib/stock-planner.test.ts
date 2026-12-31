import { describe, expect, it } from 'vitest';
import { buildStockPlan, stockCsv, stockExample, stockLimit } from './stock-planner';

function valid(text: string) {
  const plan = buildStockPlan(text);
  if (!plan.ok) throw new Error(plan.errors.join('\n'));
  return plan;
}

describe('buildStockPlan', () => {
  it('runs the visible example and lists only the shortfalls in the supplier message', () => {
    const plan = valid(stockExample);
    expect(plan.missing).toBe(2);
    expect(plan.items.map((row) => row.restock)).toEqual([8, 0, 6]);
    expect(plan.message).toContain('Café 250 g — 8');
    expect(plan.message).toContain('Yerba 1 kg — 6');
    expect(plan.message).not.toContain('Té verde');
  });

  it('pastes tab-separated Sheets rows, keeping the product and exact fractional quantities', () => {
    const plan = valid('\nArtículo\tStock actual\tMínimo\r\nAceite 1,5 L\t0,1\t0,3\r\nClavos\t1.200,50\t1.210,75');
    expect(plan.items).toEqual([
      { name: 'Aceite 1,5 L', current: 0.1, target: 0.3, restock: 0.2 },
      { name: 'Clavos', current: 1200.5, target: 1210.75, restock: 10.25 },
    ]);
    expect(plan.message).toContain('Clavos — 10,25');
  });

  it('accepts the displayed result headers and recalculates the last column', () => {
    const plan = valid('Producto\tActual\tObjetivo\tReponer\nTé verde\t2\t10\t999');
    expect(plan.items[0].restock).toBe(8);
  });

  it('handles equality, surplus, a zero target and a product literally named Producto', () => {
    const plan = valid('Producto;0;0\nTé;2;2\nCafé;10;2');
    expect(plan.items).toHaveLength(3);
    expect(plan.missing).toBe(0);
    expect(plan.message).toContain('Todos los productos alcanzan');
  });

  it('rejects the whole plan with the original line numbers when rows need correction', () => {
    const input = 'Producto\tActual\tObjetivo\n\nLeche 5\t\t8\nTé\t2\t3\nHuevos\t2\t';
    const result = buildStockPlan(input);
    expect(result).toEqual({ ok: false, errors: [expect.stringContaining('Fila 3'), expect.stringContaining('Fila 5')] });
  });

  it.each([
    '', 'Producto;Actual;Objetivo', ';1;2', 'Café;2', 'Café;1;2;99', 'Café;-1;2',
    'Té;1;-5', 'Té;1;0,123', 'Té;$1;5', 'Té;1;=A2', 'Té;1;NaN', 'Té;1;1.000.000.000.000',
    'Té\t2\t', 'Té\t\t4', '\t1\t3', 'Té\u0000;2;1', 'Té\nverde;1;2',
  ])('does not silently reinterpret a missing or invalid value in %j', (text) => {
    expect(buildStockPlan(text).ok).toBe(false);
  });

  it('counts products separately from blank lines and the header', () => {
    const rows = Array.from({ length: stockLimit }, (_, i) => `Producto ${i};0;1`);
    const data = ['Producto;Actual;Objetivo', '', ...rows].join('\n');
    expect(valid(data).items).toHaveLength(stockLimit);
    expect(buildStockPlan(data + '\nOtro;0;1').ok).toBe(false);
  });
});

describe('stockCsv', () => {
  it('writes an Argentine Excel CSV with BOM, semicolons, decimal commas and CRLF', () => {
    const plan = valid('Café;0.5;1.25\nTé\t2.300,75\t100');
    const csv = stockCsv(plan.items);
    expect(csv).toBe('\uFEFFProducto;Stock actual;Objetivo;A reponer\r\n"Café";0,5;1,25;0,75\r\n"Té";2300,75;100;0\r\n');
    expect(valid(csv)).toEqual(plan);
    expect(valid(csv.replace('0,5;1,25', '1;1,25')).items[0].restock).toBe(0.25);
  });

  it('quotes product names containing separators and double quotes without creating new cells', () => {
    const plan = valid('Fideos; "fino", 250 g\t2\t10\nCaja";=2+2\t1\t1');
    const csv = stockCsv(plan.items);
    expect(csv).toContain('"Fideos; ""fino"", 250 g";2;10;8');
    expect(csv).toContain('"Caja"";=2+2";1;1;0');
    expect(valid(csv)).toEqual(plan);
  });

  it.each(['=2+2', '+IVA', '-1+2', '@SUMA(1)', '＝1', '＋1', '－1', '＠1', '\u200B=2+2'])(
    'guards the Excel cell for %j while preserving the original name on reimport',
    (name) => {
      const plan = valid(`  ${name}\t2\t3`);
      const csv = stockCsv(plan.items);
      expect(csv.split('\r\n')[1]).toBe(`"\t${name}";2;3;1`);
      expect(valid(csv)).toEqual(plan);
    },
  );
});
