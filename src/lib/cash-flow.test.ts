import { describe, expect, it } from 'vitest';
import { cashFlowCsv, cashFlowReport, flowExample, monthLabel, validateFlow, type FlowInput } from './cash-flow';

const example = { ...flowExample, month: '2026-12' };
const empty = { income: '', expense: '' };
function project(patch: Partial<FlowInput> = {}) {
  const result = validateFlow({ ...example, ...patch }, new Date('2027-01-01T02:00:00Z'));
  if ('issue' in result) throw new Error(result.issue.message);
  return cashFlowReport(result.data);
}

describe('cashFlowReport', () => {
  it('rolls each ending balance into the next month across the new year', () => {
    const result = project();
    expect(result.rows.map(row => [row.month, row.opening, row.closing])).toEqual([
      ['Dic 2026', 8_000_000, 14_000_000],
      ['Ene 2027', 14_000_000, -3_000_000],
      ['Feb 2027', -3_000_000, 7_000_000],
    ]);
    expect(result.negativeCount).toBe(1);
    expect(result.note).toContain('Ene 2027');
    expect(result.incomeTotal).toBe(128_000_000);
    expect(result.expenseTotal).toBe(129_000_000);
    expect(result.text).toContain('Feb 2027');
  });

  it('defaults to the calendar month in Argentina and supports the final month of a projection', () => {
    expect(project({ month: '' }).rows[0].month).toBe('Dic 2026');
    expect(monthLabel('2026-11', 11)).toBe('Oct 2027');
  });

  it('handles negative opening balances, missing amounts and cent-level differences', () => {
    const result = project({
      initial: '−1.000,30',
      rows: [{ income: '1.000,10', expense: '' }, { income: '0.20', expense: '0' }],
    });
    expect(result.initial).toBe(-100030);
    expect(result.rows[0].closing).toBe(-20);
    expect(result.negativeCount).toBe(1);
    expect(result.closing).toBe(0);
  });

  it('counts negative balances rather than monthly losses', () => {
    const result = project({ initial: '10', rows: [{ income: '', expense: '5' }] });
    expect(result.rows[0].net).toBe(-500);
    expect(result.negativeCount).toBe(0);
  });

  it('retains interior blank months and explicit zeroes, dropping only trailing blanks', () => {
    const result = project({ initial: '', rows: [{ income: '3', expense: '' }, empty, { ...empty, expense: '0' }, empty] });
    expect(result.rows.map(row => row.closing)).toEqual([300, 300, 300]);
  });

  it('preserves cents at the maximum annual total', () => {
    const highest = '999.999.999.999,99';
    const result = project({ initial: highest, rows: Array(12).fill({ income: highest, expense: '' }) });
    expect(result.closing).toBe(13 * 99_999_999_999_999);
    expect(cashFlowCsv(result)).toContain(';12999999999999,87\r\n');
  });

  it('builds an Argentine Excel CSV from validated numbers and generated labels', () => {
    const result = project({ initial: '-1,05', rows: [{ income: '0,7', expense: '0,95' }] });
    expect(cashFlowCsv(result)).toBe(
      '\uFEFFMes;Saldo inicial;Ingresos;Egresos;Neto del mes;Saldo al cierre\r\nDic 2026;-1,05;0,70;0,95;-0,25;-1,30\r\n',
    );
  });

  it.each<Partial<FlowInput>>([
    { rows: [] }, { rows: [empty, empty, empty] }, { rows: Array(13).fill(empty) },
    { month: '2026-13' }, { month: '2026-00' }, { month: '=2+2' },
    { initial: '--12' }, { initial: '-' }, { initial: '1,001' },
    { rows: [{ income: '-1', expense: '1' }] }, { rows: [{ income: '', expense: '-1' }] },
    { rows: [{ income: '=1+1', expense: '' }] },
  ])('rejects invalid months, amounts and empty projections %j', patch => {
    expect(validateFlow({ ...example, ...patch })).toHaveProperty('issue');
  });
});
