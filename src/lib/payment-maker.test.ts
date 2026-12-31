import { describe, expect, it } from 'vitest';
import { buildPayment, hasPaymentDetails, type PaymentInput } from './payment-maker';
import { money } from './tool-numbers';

const input: PaymentInput = {
  business: 'Club Norte', firstName: 'Sol', amount: '18.500,25', concept: 'Cuota mensual',
  due: '2032-01-01', tone: 'warm',
};

function make(changes: Partial<PaymentInput> = {}, now = '2032-01-01T10:00:00Z') {
  const draft = buildPayment({ ...input, ...changes }, new Date(now));
  if (!draft.ok) throw new Error(draft.error);
  return draft.result;
}

describe('buildPayment', () => {
  it.each([
    ['2032-01-01T02:59:59Z', 'before'],
    ['2032-01-01T03:00:00Z', 'today'],
    ['2032-01-02T02:59:59Z', 'today'],
    ['2032-01-02T03:00:00Z', 'after'],
  ])('selects the right version in Argentina at %s', (now, stage) => {
    expect(make({}, now).suggested).toBe(stage);
  });

  it('provides three dated messages without assuming that the payment is still due', () => {
    const { before, today, after } = make().messages;
    expect(before).toContain('vence el 01/01/2032');
    expect(today).toContain('vence hoy, 01/01/2032');
    expect(after).toContain('vencía el 01/01/2032');
    expect(after).toContain('Si sigue pendiente');
    for (const text of [before, today, after]) {
      expect(text).toContain('Hola, Sol. Somos Club Norte.');
      expect(text).toContain('Cuota mensual');
      expect(text).toContain(money(18500.25));
      expect(text).toContain('Si ya pagaste');
      expect(text).not.toContain('Atende');
      expect(hasPaymentDetails(text)).toBe(false);
    }
  });

  it('can leave out the name and amount and works for leap years', () => {
    const { today } = make({ amount: '', firstName: '', due: '2032-02-29', tone: 'professional' }).messages;
    expect(today).toContain('Hola. Te escribimos de Club Norte.');
    expect(today).toContain('29/02/2032');
    expect(today).not.toContain('$');
  });

  it('only transmits a fixed description and the selected tone at signup', () => {
    const url = new URL(make().signupUrl);
    expect([...url.searchParams.keys()].sort()).toEqual(['negocio', 'ref']);
    expect(url.searchParams.get('ref')).toBe('recordatorios-pago-whatsapp-activar');
    expect(url.searchParams.get('negocio')).toContain('Google Sheets');
    expect(make({ business: 'Otro negocio', concept: 'Abono', firstName: '', due: '2028-12-01', amount: '500' }).signupUrl)
      .toBe(url.href);
    expect(make({ tone: 'professional' }).signupUrl).not.toBe(url.href);
  });

  it.each([
    { business: ' ' }, { firstName: 'x'.repeat(41) }, { concept: '' }, { concept: 'https://example.org' },
    { concept: 'CBU 0000000000000000000000' }, { concept: 'alias de pago' },
    { due: '' }, { due: '2030-02-29' }, { due: '2032-13-01' }, { due: '0000-01-01' },
    { amount: '-1' }, { amount: '0' }, { amount: '5,333' }, { amount: '1e4' },
  ])('rejects invalid input %o', (changes) => {
    expect(buildPayment({ ...input, ...changes })).toMatchObject({ ok: false, field: Object.keys(changes)[0] });
  });

  it.each(['www.example.org', 'example.com.ar', 'CVU', '0000 0000 0000 0000'])(
    'checks risky edits before offering a copy action for %s',
    (text) => expect(hasPaymentDetails(text)).toBe(true),
  );
});
