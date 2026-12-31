import { describe, expect, it } from 'vitest';
import { makeWhatsAppLink } from './whatsapp-link';

describe('makeWhatsAppLink', () => {
  it.each([
    '351 290-1337',
    '03512901337',
    '(0351) 15 290-1337',
    '351152901337',
    '9 351 2901337',
    '54 351 290 1337',
    '+54 9 (351) 290-1337',
    '5493512901337',
    '0054 9 351 2901337',
    '00 54 351 2901337',
    '  +54\u00a09\u202f351.290.1337  ',
  ])('normalizes Córdoba number %s to a single mobile prefix', (raw) => {
    expect(makeWhatsAppLink(raw, '', 'ar')).toBe('https://wa.me/5493512901337');
  });

  it.each([
    ['011 15 2015-0150', '1120150150'],
    ['(02966) 15 45-6700', '2966456700'],
    ['11 1500 1515', '1115001515'],
    ['351 150-0100', '3511500100'],
    ['351 15 150-0100', '3511500100'],
    ['+54 9 351 0000000', '3510000000'],
    ['02215 15 150015', '2215150015'],
  ])('preserves local 15s and zeros in %s', (raw, national) => {
    expect(makeWhatsAppLink(raw, '', 'ar')).toBe('https://wa.me/549' + national);
  });

  it.each([
    '+351 912 345 678',
    '00 34 612 345 678',
    '+1 202 555 0113',
    '59894231234',
    '+35 12901337',
    '00 35 12901337',
    '15 290-1337',
    '351 290133',
    '351 29013370',
    '0351 16 2901337',
    '0351 290 15 1337',
    '0000000000',
  ])('rejects a foreign or malformed Argentine number %s', (raw) => {
    expect(makeWhatsAppLink(raw, '', 'ar')).toBeNull();
  });

  it.each([
    ['+39 02 36618 300', '390236618300'],
    ['00 44 20 7946 0958', '442079460958'],
    ['+1 (202) 555-0113', '12025550113'],
    ['598 94 231 234', '59894231234'],
    ['+54 351 2901337', '543512901337'],
    ['+123456789012345', '123456789012345'],
  ])('keeps the full international number in %s', (raw, expected) => {
    expect(makeWhatsAppLink(raw, '', 'international')).toBe('https://wa.me/' + expected);
  });

  it.each([
    '',
    '   ',
    '123456',
    '++5493512901337',
    '+005493512901337',
    '351+2901337',
    '351 290-1337 int 3',
    '351A2901337',
    '3512901337?text=hola',
    '3512901337\n3512901337',
    'https://wa.me/5493512901337',
    '1234567890123456',
  ])('rejects invalid input %j in either mode', (raw) => {
    expect(makeWhatsAppLink(raw, '', 'ar')).toBeNull();
    expect(makeWhatsAppLink(raw, '', 'international')).toBeNull();
  });

  it('omits a blank message and encodes a multiline message exactly once', () => {
    const raw = '+54 9 351 2901337';
    const base = 'https://wa.me/5493512901337';
    expect(makeWhatsAppLink(raw, '  \n  ', 'ar')).toBe(base);
    expect(makeWhatsAppLink(raw, '  ¿Hay stock? 🛒\nA & B + 10% #2  ', 'ar')).toBe(
      base + '?text=%C2%BFHay%20stock%3F%20%F0%9F%9B%92%0AA%20%26%20B%20%2B%2010%25%20%232',
    );
  });

  it('does not throw on a truncated emoji', () => {
    expect(makeWhatsAppLink('3512901337', 'Hola \ud83d', 'ar')).toBeNull();
  });
});
