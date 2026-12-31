import { describe, expect, it } from 'vitest';
import { makeBusinessCard, type CardInput } from './business-card';

const sample: CardInput = {
  name: 'Emilia Luna', company: 'Rama Estudio', role: 'Diseño de interiores',
  phone: '0351 15 000 0000', mode: 'ar', email: 'hola@rama.example', website: 'rama.example',
  theme: 'Bosque', showQr: true,
};

describe('business card', () => {
  it('keeps the number consistent across the printed card, plain WhatsApp QR and contact', () => {
    const result = makeBusinessCard(sample);
    if ('error' in result) throw Error(result.error);
    expect(result.qr).toBe('https://wa.me/5493510000000');
    expect(result.phone).toBe('+54 9 3510000000');
    expect(result.vcard).toBe([
      'BEGIN:VCARD', 'VERSION:3.0', 'FN:Emilia Luna', 'N:;Emilia Luna;;;',
      'ORG:Rama Estudio', 'TITLE:Diseño de interiores', 'TEL;TYPE=CELL:+5493510000000',
      'EMAIL;TYPE=INTERNET:hola@rama.example', 'URL:https://rama.example/', 'END:VCARD', '',
    ].join('\r\n'));
  });

  it('can show the company alone and use only email for contact', () => {
    const result = makeBusinessCard({ ...sample, name: ' ', phone: '', website: '' });
    if ('error' in result) throw Error(result.error);
    expect(result).toMatchObject({ title: sample.company, company: '', phone: '', qr: null });
    expect(result.vcard).not.toMatch(/TEL|URL|wa\.me/);
  });

  it('keeps an international number in the contact when QR is off', () => {
    const result = makeBusinessCard({ ...sample, phone: '+1 202 555 0113', mode: 'international', showQr: false });
    expect(result).toMatchObject({ qr: null, phone: '+12025550113', vcard: expect.stringContaining('TEL;TYPE=CELL:+12025550113') });
  });

  it('escapes punctuation and folds long UTF-8 lines at whole characters', () => {
    const result = makeBusinessCard({ ...sample, company: 'A,B;C\\D', role: '🌿'.repeat(19) });
    if ('error' in result) throw Error(result.error);
    expect(result.vcard).toContain('ORG:A\\,B\\;C\\\\D');
    expect(result.vcard.replaceAll('\r\n ', '')).toContain('TITLE:' + '🌿'.repeat(19));
    for (const line of result.vcard.split('\r\n')) expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75);
  });

  it.each([
    ['name', { name: ' ', company: ' ' }], ['phone', { phone: '', email: '' }],
    ['company', { company: 'A\r\nTEL:123' }], ['role', { role: 'a'.repeat(39) }],
    ['name', { name: 'A\u202eB' }], ['email', { email: 'a@b.c\nORG:abc' }],
    ['email', { email: 'nombre' }], ['phone', { phone: '1234' }],
    ['website', { website: 'javascript:alert(1)' }], ['website', { website: 'https://a:b@c.ar' }],
    ['website', { website: 'https://rama.example/?id=4' }],
  ] as const)('rejects invalid or injected %s values', (field, changes) => {
    expect(makeBusinessCard({ ...sample, ...changes })).toMatchObject({ field, error: expect.any(String) });
  });
});
