import { describe, expect, it } from 'vitest';
import { catalogFromHash, createCatalog, deliveryOptions, editCatalog, orderSummary, parseCatalog, type CatalogDraft } from './order-catalog';

const input: CatalogDraft = { business: 'Cafetería Río', phone: '0351 15 000 0000', delivery: deliveryOptions[2], products: 'Café 250 g\t4.500,50\nTé verde 800' };
function prepared(draft = input) {
  const result = createCatalog(draft);
  if (!result.ok) throw Error(result.error);
  return result;
}

describe('shared order catalog', () => {
  it('reopens the same catalog with cents, accents, unit sizes and a canonical Argentine phone', () => {
    const { url, catalog } = prepared();
    expect(catalog.items).toEqual([{ name:'Café 250 g', cents:450050 }, { name:'Té verde', cents:80000 }]);
    expect(catalog.phone).toBe('5493510000000');
    expect(url.split('#')[0]).toBe('https://www.atende.com.ar/mi-pedido');
    expect(catalogFromHash(new URL(url).hash)).toEqual(catalog);
    expect(parseCatalog(url)).toEqual(catalog);
    expect(prepared(editCatalog(catalog)).url).toBe(url);
  });

  it.each(['', 'Pan 0', 'Pan -1', 'Pan 1,234', 'Pan 100000000', 'Café 3\nCAFÉ 5', 'Tarta\t', 'http://otra.example 3',
    'A'.repeat(51) + ' 3', 'B\u202ee 3', 'A'.repeat(3200),
    Array.from({ length: 19 }, (_, i) => `Tarta ${i} 35`).join('\n'),
    Array.from({ length: 18 }, (_, i) => `${'É'.repeat(40)} ${i} 3`).join('\n')])('rejects an invalid product list %i', products => {
      expect(createCatalog({ ...input, products })).toMatchObject({ok: false, field:'products'});
    });

  it.each([{phone:'911'},{business:'   '},{business:'<b>edit</b>'},{phone:'https://test.com.ar'}])('rejects invalid shop field %#', fields => {
    expect(createCatalog({ ...input, ...fields }).ok).toBe(false);
  });

  it('rejects truncated, overlong, malformed and foreign catalogs and controls from shared fragments', () => {
    const {url} = prepared();
    for (const altered of [url.slice(0, -3), url + 'a'.repeat(1200), url + '%', url.replace('www.atende.com.ar','example.org'),url.replace('v1.','v2.')]) {
      expect(parseCatalog(altered)).toBeNull();
    }
    for (const bad of [null, ['Test', 'abc', 2, ['A', 3]], ['Test', '5493510000000', 1, ['AA', 1.5]],
      ['Test', '5493510000000', 1, ['AA', -3]], ['Test', '5493510000000', 1, ['C\nA', 40]], ['<p>', '5493510000000', 0, ['Pan', 1]]]) {
      expect(catalogFromHash('#v1.' + Buffer.from(JSON.stringify(bad)).toString('base64url'))).toBeNull();
    }
  });

  it('keeps zero quantities out of the chat, calculates subtotals and encodes the text only once', () => {
    const {catalog} = prepared();
    expect(orderSummary(catalog, [0,0], false, '').url).toBeNull();
    const result = orderSummary(catalog, [2,1], true, ' Sin azúcar & con hielo ');
    expect(result.units).toBe(3);
    expect(result.total).toContain('9.801,00');
    const {pathname, origin, searchParams} = new URL(result.url!);
    expect(origin + pathname).toBe('https://wa.me/5493510000000');
    expect(searchParams.get('text')).toBe(result.text);
    expect(result.text).toContain('2 × Café 250 g');
    expect(result.text).toContain('Envío a domicilio');
    expect(result.text).toContain('Sin azúcar & con hielo');
    expect(result.text).not.toContain('Atende');
    expect(orderSummary(catalog, [0,1], false, '').text).not.toContain('250 g');
    expect(orderSummary(catalog, [0,1], false, '').text).toContain('Retiro en el local');
  });

  it('respects the only delivery mode, caps quantities, and provides a long-message fallback', () => {
    const { catalog } = prepared({...input, delivery: deliveryOptions[1]});
    expect(orderSummary(catalog, [1, 100], false, '').units).toBe(1);
    expect(orderSummary(catalog, [1, -4], false, '').text).toContain('Envío a domicilio');
    const products = Array.from({ length: 18 }, (_, i) => `Café de Córdoba ${i} 23456,78`).join('\n');
    const many = prepared({...input, products});
    const result = orderSummary(many.catalog, many.catalog.items.map(() => 99), false, 'té'.repeat(75));
    expect(result.needsCopy).toBe(true);
    expect(result.units).toBe(1782);
  });
});
