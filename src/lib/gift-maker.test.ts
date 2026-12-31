import { describe, expect, it } from 'vitest';
import { makeGift, type GiftInput } from './gift-maker';
import { money } from './tool-numbers';

const sample: GiftInput = {
  business: ' Casa Naranjo ', recipient: ' Julia ', sender: 'Martina', code: 'REGALO-042',
  kind: 'amount', amount: '35.000,50', service: 'Clase de cerámica para dos', message: '¡Feliz cumple!', theme: 'Jardín',
};

describe('gift card', () => {
  it('formats pesos once and copies the recipient, personal message and owner code', () => {
    const gift = makeGift(sample);
    if ('error' in gift) throw Error(gift.error);
    expect(gift.value).toBe(money(35000.5));
    expect(gift.text).toBe([
      '*Tarjeta de regalo · Casa Naranjo*', `Para Julia\n*${money(35000.5)} ARS*`,
      '¡Feliz cumple!', 'De parte de Martina', 'Código de control · REGALO-042',
    ].join('\n\n'));
    expect(gift.text).not.toContain(sample.service);
    expect(gift).not.toHaveProperty('service');
  });

  it('keeps a service separate from the hidden amount and skips absent optional fields', () => {
    const gift = makeGift({ ...sample, kind: 'service', amount: 'invalid', message: ' ', sender: '', code: 'aB_01/5' });
    if ('error' in gift) throw Error(gift.error);
    expect(gift.text).toBe('*Tarjeta de regalo · Casa Naranjo*\n\nPara Julia\n*Clase de cerámica para dos*\n\nCódigo de control · aB_01/5');
    expect(gift.value).toBe(sample.service);
    expect(gift).not.toHaveProperty('amount');
  });

  it('keeps deliberate line breaks and protects a multi-line note from excess spacing', () => {
    expect(makeGift({ ...sample, message: '  Para vos\r\n\r\ncon cariño. ' })).toMatchObject({ message: 'Para vos\ncon cariño.' });
  });

  it.each([
    ['business', { business: '  ' }], ['recipient', { recipient: '' }],
    ['amount', { amount: '0' }], ['amount', { amount: '-15' }], ['amount', { amount: '12,345' }],
    ['amount', { amount: '1000000000000' }], ['service', { kind: 'service', service: ' ' }],
    ['service', { kind: 'service', service: 'a'.repeat(81) }], ['code', { code: '' }],
    ['code', { code: 'REG\n123' }], ['code', { code: 'x'.repeat(29) }],
    ['recipient', { recipient: 'Hola\u202e' }], ['message', { message: 'a'.repeat(201) }],
    ['message', { message: 'a\nb\nc\nd\ne\nf' }],
  ] as const)('returns the affected field for an invalid %s', (field, change) => {
    expect(makeGift({ ...sample, ...change })).toMatchObject({ field, error: expect.any(String) });
  });
});
