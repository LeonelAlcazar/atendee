import { describe, expect, it } from 'vitest';
import { createQuote, type QuoteLine } from './quote-maker';
import { money } from './tool-numbers';

const row: QuoteLine = { description: 'Instalación', quantity: '1', price: '12.500,50' };
const beforeMidnight = new Date('2027-01-01T02:59:59Z');

describe('quote maker', () => {
  it('can quote one item without personal details and dates it in Argentina', () => {
    const { quote } = createQuote([row], {}, beforeMidnight);
    expect(quote?.totalCents).toBe(1_250_050);
    expect(quote?.text).toBe([
      '*Presupuesto*',
      '31/12/2026',
      '',
      '• Instalación',
      `1 × ${money(12500.5)} = ${money(12500.5)}`,
      '',
      `*Total (ARS) ${money(12500.5)}*`,
    ].join('\n'));
  });

  it('keeps the line items, identity and terms in the WhatsApp version', () => {
    const { quote } = createQuote([row, { description: ' Cable (m) ', quantity: '2,5', price: '$ 10,20' }], {
      reference: ' P-01 ', business: ' Taller ', customer: ' Local ', terms: 'Retiro en el local.\nPago por transferencia.',
    }, new Date('2027-01-01T03:00:00Z'));
    expect(quote?.lines[1]).toEqual({ description: 'Cable (m)', calculation: `2,5 × ${money(10.2)}`, cents: 2550 });
    expect(quote?.totalCents).toBe(1_252_600);
    expect(quote?.text).toContain('*Presupuesto P-01*\n01/01/2027\nDe Taller\nPara Local');
    expect(quote?.text).toContain(`• Cable (m)\n2,5 × ${money(10.2)} = ${money(25.5)}`);
    expect(quote?.text).toContain(`*Total (ARS) ${money(12526)}*\n\nRetiro en el local.\nPago por transferencia.`);
  });

  it('rounds half a cent up per line, including fractional quantities', () => {
    const item = { ...row, quantity: '0,5', price: '2,01' };
    const { quote } = createQuote([item, item]);
    expect(quote?.lines.map(({ cents }) => cents)).toEqual([101, 101]);
    expect(quote?.totalCents).toBe(202);
  });

  it('rejects an empty quote or a subtotal below half a cent', () => {
    expect(createQuote([]).issue?.field).toBe('description');
    expect(createQuote([{ ...row, quantity: '0,01', price: '0,49' }]).issue?.field).toBe('price');
  });

  it.each([
    ['description', '   '],
    ['price', ''],
    ['price', '-2'],
    ['price', '0'],
    ['price', '1,345'],
    ['quantity', '1e4'],
    ['quantity', '0'],
    ['quantity', '-2'],
    ['quantity', '1.000.000.000.000'],
  ] as const)('points to the first invalid item (%s = %s), never a partial quote', (field, value) => {
    const result = createQuote([row, { ...row, [field]: value }]);
    expect(result.issue).toMatchObject({ index: 1, field });
    expect(result.quote).toBeUndefined();
  });

  it('accepts the maximum amount and rejects both line and cumulative overflow', () => {
    const max = { ...row, price: '999.999.999.999,99' };
    expect(createQuote([max]).quote?.totalCents).toBe(99_999_999_999_999);
    expect(createQuote([{ ...max, quantity: max.price }]).issue?.index).toBe(0);
    expect(createQuote([max, { ...row, price: '0,01' }]).issue?.index).toBe(1);
  });
});
