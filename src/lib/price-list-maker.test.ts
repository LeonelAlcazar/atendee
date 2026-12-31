import { describe, expect, it } from 'vitest';
import { buildPriceList, productLimit } from './price-list-maker';
import { money } from './tool-numbers';

describe('buildPriceList', () => {
  it('preserves sizes and copies only the final list with the business name', () => {
    const result = buildPriceList({
      business: '  Almacén  ',
      products: 'Café 250 g $ 4.500\n\nTé 100 g 2.800,50',
      adjustment: 'increase',
      percentage: '10',
    });
    expect(result).toMatchObject({
      ok: true,
      text: `Almacén · Lista de precios\n\nCafé 250 g — ${money(4950)}\nTé 100 g — ${money(3080.55)}`,
    });
  });

  it('accepts two pasted columns with an optional header, CRLF and currency', () => {
    const products = 'Producto\tPrecio\r\nCafé 250\tARS $ 1.999,99\r\nTé\t850.50\r\n';
    expect(buildPriceList({ products })).toMatchObject({
      ok: true,
      items: [{ name: 'Café 250', price: 1999.99 }, { name: 'Té', price: 850.5 }],
    });
  });

  it('rejects the whole list and reports actual row numbers, including empty cells', () => {
    const products = 'Café 250 g\n\nTé 45\nLeche 500\t\n\t500\nPan\t12\t50\nTé -15';
    const result = buildPriceList({ products });
    if (result.ok) throw new Error('Expected row errors');
    expect(result.errors.map((error) => error.split(' · ')[0])).toEqual([
      'Fila 1', 'Fila 4', 'Fila 5', 'Fila 6', 'Fila 7',
    ]);
  });

  it.each([
    ['discount', '50', '0,29', 0.15],
    ['discount', '12,5', '1', 0.88],
    ['discount', '100', '1', 0],
    ['increase', '1.200', '1', 13],
    ['increase', '0', '999.999.999.999,99', 999_999_999_999.99],
  ] as const)('rounds %s %s percent on %s to cents', (adjustment, percentage, input, price) => {
    expect(buildPriceList({ products: 'Té ' + input, adjustment, percentage }))
      .toMatchObject({ ok: true, items: [{ name: 'Té', price }] });
  });

  it.each(['', '-5', '100,01', '2,002', '$5'])('rejects a bad discount "%s"', (percentage) => {
    expect(buildPriceList({ products: 'Pan 100', adjustment: 'discount', percentage }))
      .toMatchObject({ ok: false, percentageError: expect.any(String) });
  });

  it('rejects overflows, empty lists and extra rows without truncating', () => {
    const products = 'Pan 1\n'.repeat(productLimit);
    expect(buildPriceList({ products }).ok).toBe(true);
    expect(buildPriceList({ products: products + 'Té 1' }).ok).toBe(false);
    expect(buildPriceList({ products: 'Producto\tPrecio\n' }).ok).toBe(false);
    expect(buildPriceList({ products: 'Té 999999999999', adjustment: 'increase', percentage: '1' }).ok).toBe(false);
  });
});
