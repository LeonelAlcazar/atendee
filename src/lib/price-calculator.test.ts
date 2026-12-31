import { describe, expect, it } from 'vitest';
import { calculatePrice, type PriceInputs } from './price-calculator';

const sale: PriceInputs = {
  mode: 'price', cost: '7.000', margin: '25', commission: '5', price: '',
};

describe('calculatePrice', () => {
  it('deducts commission on the sale and distinguishes margin from markup', () => {
    const expected = {
      cost: 7000, price: 10000, commission: 5, fee: 500, profit: 2500, margin: 25, markup: 42.86,
    };
    expect(calculatePrice(sale)).toEqual(expected);
    expect(calculatePrice({ ...sale, mode: 'margin', price: '10.000,00', margin: '' })).toEqual(expected);
  });

  it('treats blank commission as zero and supports break-even', () => {
    const input = { ...sale, cost: '100', margin: '20', commission: ' ' };
    expect(calculatePrice(input)).toMatchObject({ price: 125, profit: 25, margin: 20, markup: 25 });
    expect(calculatePrice({ ...input, margin: '0' })).toMatchObject({ price: 100, profit: 0, margin: 0 });
  });

  it('reports losses even when the original markup was positive', () => {
    const input: PriceInputs = { ...sale, mode: 'margin', cost: '95', price: '100', commission: '10' };
    expect(calculatePrice(input)).toMatchObject({ profit: -5, margin: -5, markup: 5.26 });
    expect(calculatePrice({ ...input, cost: '250' })).toMatchObject({ profit: -160, margin: -160, markup: -60 });
    expect(calculatePrice({ ...input, commission: '100' })).toMatchObject({ profit: -95, margin: -95 });
  });

  it('rounds half cents up and derives the actual margin from the rounded amounts', () => {
    const suggested = calculatePrice({ ...sale, cost: '2,02', margin: '20', commission: '0' });
    expect(suggested).toMatchObject({ price: 2.53, profit: 0.51, margin: 20.16, markup: 25.25 });
    const actual = calculatePrice({ ...sale, mode: 'margin', cost: '8', price: '10,10' });
    expect(actual).toMatchObject({ fee: 0.51, profit: 1.59, margin: 15.74 });
  });

  it('uses the rounded price to calculate a fractional commission in both modes', () => {
    const input = { ...sale, cost: '100,00', commission: '4,75', margin: '30,25' };
    const suggested = calculatePrice(input);
    expect(suggested).toMatchObject({ price: 153.85, fee: 7.31, profit: 46.54 });
    expect(calculatePrice({ ...input, mode: 'margin', price: '153.85' })).toEqual(suggested);
  });

  it('preserves cents at the upper limit and rejects results beyond the supported range', () => {
    const max = '999.999.999.999,99';
    expect(calculatePrice({ ...sale, cost: max, commission: '', margin: '0' })).toMatchObject({
      price: 999_999_999_999.99, profit: 0,
    });
    expect(calculatePrice({ ...sale, cost: '0,01', margin: '94,99' })).toMatchObject({ price: 100 });
    expect(calculatePrice({ ...sale, cost: max })).toHaveProperty('error');
  });

  it.each<Partial<PriceInputs>>([
    { cost: '' }, { cost: '0' }, { cost: '-15' }, { cost: '1.000.000.000.000' },
    { commission: 'abc' }, { commission: '-1' }, { commission: '100,01', mode: 'margin', price: '10' },
    { margin: '' }, { margin: '100' }, { margin: '95' }, { margin: '95,01' }, { margin: '-0,01' },
    { mode: 'margin', price: '' }, { mode: 'margin', price: '0' }, { mode: 'margin', price: '-5' },
  ])('rejects invalid or infeasible input %j', (changes) => {
    expect(calculatePrice({ ...sale, ...changes })).toHaveProperty('error');
  });
});
