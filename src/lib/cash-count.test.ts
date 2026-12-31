import { describe, expect, it } from 'vitest';
import { cashExample, cashGroups, cashReport, validateCash, type CashInput } from './cash-count';
import { money } from './tool-numbers';

const day = new Date('2026-12-31T01:00:00Z');
function close(input: CashInput) {
  const result = validateCash(input, day);
  if ('issue' in result) throw new Error(result.issue.message);
  return cashReport(result.data);
}

describe('cashReport', () => {
  it('produces the same shortage from the manual example and its note breakdown', () => {
    const summary = { expected: 9_650_000, counted: 9_600_000, difference: -50_000, status: 'Faltante', totalSales: 17_000_000 };
    expect(close(cashExample)).toMatchObject(summary);
    expect(close({ ...cashExample, mode: 'pieces' })).toMatchObject(summary);
    expect(close(cashExample).text).toContain('Faltante · ' + money(500));
  });

  it('keeps electronic sales out of the drawer and other cash movements out of sales', () => {
    const report = close({
      mode: 'total', counted: '100', sales: '75', opening: '50', other: '40',
      expenses: '65', transfers: '100', cards: '20', wallets: '5',
    });
    expect(report).toMatchObject({ expected: 10000, totalSales: 20000, difference: 0, status: 'Caja cuadrada' });
    expect(report.text).toContain(money(-65));
  });

  it('counts both kinds of ten pesos, fractional coins and whole notes', () => {
    const pieces = { 'Billetes-1000': '2', 'Monedas-1000': '1', 'Monedas-25': '3', 'Monedas-1': '9' };
    const report = close({ mode: 'pieces', sales: '30,83', counted: '1000', pieces });
    expect(report).toMatchObject({ counted: 3084, difference: 1, status: 'Sobrante' });
    expect(report.text).toContain('3 × 25 ctvs.');
    expect(report.text).toContain('Billetes');
    expect(report.text).toContain('Monedas');
  });

  it('avoids fractional-cent differences and preserves zero counts', () => {
    expect(close({ mode: 'total', sales: '0,10', opening: '0.20', counted: '0,30' }).difference).toBe(0);
    expect(close({ mode: 'total', sales: '0,01', counted: '0' }).difference).toBe(-1);
    expect(close({ mode: 'pieces', pieces: { 'Monedas-1': '0' } }).counted).toBe(0);
    expect(close({ mode: 'total', sales: '999.999.999.999,99', counted: '999.999.999.999,98' }).difference).toBe(-1);
  });

  it('includes every entered denomination, even the smallest cent coins', () => {
    const units = cashGroups.flatMap(group => group.pieces);
    const pieces = Object.fromEntries(units.map(({ id }) => [id, '1']));
    // One of each bill totals 33,880 pesos, plus 18.91 in coins.
    expect(close({ mode: 'pieces', pieces }).counted).toBe(3_389_891);
  });

  it('uses the Argentine date unless an explicit calendar date is given', () => {
    expect(close({ mode: 'total', counted: '0', date: '' }).date).toBe('30/12/2026');
    expect(close({ mode: 'total', counted: '0', date: '2024-02-29' }).date).toBe('29/02/2024');
  });

  it.each<Partial<CashInput>>([
    { counted: '' }, { counted: '-1' }, { sales: 'us$5' }, { expenses: '-5' }, { cards: '1,234' },
    { date: '2026-02-29' }, { date: '30/12/2026' }, { mode: 'pieces', pieces: {} },
    { mode: 'pieces', pieces: { 'Monedas-1': '1.5' } }, { mode: 'pieces', pieces: { 'Monedas-1': '-1' } },
    { mode: 'pieces', pieces: { 'Billetes-2000000': '50000000' } },
  ])('rejects impossible dates, missing counts and bad amounts %j', (patch) => {
    expect(validateCash({ ...cashExample, ...patch }, day)).toHaveProperty('issue');
  });
});
