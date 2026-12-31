import { describe, expect, it } from 'vitest';
import { calculateBreakEven, type BalanceInput } from './break-even';

const example: BalanceInput = { fixed: '300.000', variable: '2.500', price: '5.000', goal: '150.000', days: '24' };

describe('monthly break-even calculator', () => {
  it('separates monthly minima from whole daily targets', () => {
    expect(calculateBreakEven(example)).toEqual({
      fixed: 300000, variable: 2500, price: 5000, goal: 150000, contribution: 2500, days: 24,
      breakEven: { units: 120, revenue: 600000, profit: 0, daily: { units: 5, revenue: 25000 } },
      target: { units: 180, revenue: 900000, profit: 150000, daily: { units: 8, revenue: 40000 } },
    });
  });

  it('computes sales on the rounded-up unit count and includes the actual remainder in profit', () => {
    expect(calculateBreakEven({ fixed: '10', variable: '2,50', price: '5,50', goal: '2,01', days: '3' })).toMatchObject({
      breakEven: { units: 4, revenue: 22, profit: 2, daily: { units: 2, revenue: 11 } },
      target: { units: 5, revenue: 27.5, profit: 5, daily: { units: 2, revenue: 11 } },
    });
  });

  it('avoids an extra unit when binary floating point would give 3.0000000000000004', () => {
    expect(calculateBreakEven({ fixed: '0,30', variable: '0,20', price: '0,30', goal: '', days: '' })).toMatchObject({
      contribution: 0.1, breakEven: { units: 3, revenue: 0.9, profit: 0, daily: undefined },
      days: undefined, target: undefined,
    });
  });

  it('can hit a small goal with the first unit above the fixed cost', () => {
    expect(calculateBreakEven({ fixed: '9,99', variable: '0', price: '10', goal: '0,01', days: '31' })).toMatchObject({
      breakEven: { units: 1, profit: 0.01 }, target: { units: 1, revenue: 10, profit: 0.01 },
    });
  });

  it('allows zero costs and still estimates an optional goal', () => {
    expect(calculateBreakEven({ fixed: '0', variable: '0', price: '0,01', goal: '0,03', days: '1' })).toMatchObject({
      breakEven: { units: 0, revenue: 0, daily: { units: 0, revenue: 0 } },
      target: { units: 3, revenue: 0.03, profit: 0.03, daily: { units: 3, revenue: 0.03 } },
    });
  });

  it.each([
    ['fixed', ''], ['fixed', '-1'], ['variable', ''], ['variable', '-1'], ['price', ''],
    ['price', '0'], ['price', '2499,99'], ['price', '2500'], ['goal', '-0,01'], ['goal', '1,005'],
    ['days', '0'], ['days', '-1'], ['days', '32'], ['days', '1,5'], ['days', '2.0'], ['days', '1e1'],
  ] as const)('identifies invalid %s (%s)', (field, value) => {
    expect(calculateBreakEven({ ...example, [field]: value })).toMatchObject({ field, error: expect.any(String) });
  });

  it('checks the output range before converting exact cents to numbers', () => {
    const input = { fixed: '999.999.999.999,99', variable: '0', price: '0,01', goal: '0', days: '' };
    expect(calculateBreakEven(input)).toMatchObject({ breakEven: { units: 99_999_999_999_999, profit: 0 } });
    expect(calculateBreakEven({ ...input, goal: '0,01' })).toMatchObject({ field: 'goal' });
    expect(calculateBreakEven({ ...input, variable: '0,01', price: '0,02' })).toMatchObject({ field: 'fixed' });
  });
});
