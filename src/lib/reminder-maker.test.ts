import { describe, expect, it } from 'vitest';
import { buildReminder, type ReminderInput } from './reminder-maker';
import { makeWhatsAppLink } from './whatsapp-link';

const now = Date.parse('2031-12-31T22:45:00-03:00');
const input: ReminderInput = {
  business: 'Estudio Norte', firstName: 'Ana', phone: '351 000 0000',
  date: '2032-01-01', time: '00:30', hours: 2,
};

function prepare(changes: Partial<ReminderInput> = {}) {
  const draft = buildReminder({ ...input, ...changes }, now);
  if (!draft.ok) throw new Error('Expected a valid reminder');
  return draft.result;
}

describe('buildReminder', () => {
  it('uses Argentina time across New Year and keeps expired suggestions for future appointments', () => {
    const reminder = prepare();
    expect(reminder.appointmentAt).toBe(Date.parse('2032-01-01T03:30:00Z'));
    expect(reminder.suggestedAt).toBe(Date.parse('2032-01-01T01:30:00Z'));
    expect(reminder.suggestedAt).toBeLessThan(now);
    expect(reminder.suggestedTime).toContain('31 de diciembre de 2031 a las 22:30');
    expect(reminder.message).toContain('Hola, Ana. Te recordamos tu turno en Estudio Norte');
    expect(reminder.message).toContain('1 de enero de 2032 a las 00:30');
    expect(reminder.message).toContain('¿Confirmás que venís o necesitás cambiar el horario?');
    const url = new URL(makeWhatsAppLink(input.phone, reminder.message, 'ar')!);
    expect(url.pathname).toBe('/5493510000000');
    expect(url.searchParams.get('text')).toBe(reminder.message);
  });

  it('allows copy-only use without entering personal details', () => {
    const reminder = prepare({ date: '2032-03-01', hours: 24, firstName: '', phone: '' });
    expect(reminder.message).toMatch(/^Hola\. Te recordamos/);
    expect(reminder.suggestedTime).toContain('29 de febrero de 2032 a las 00:30');
  });

  it('passes only the fixed process and validated preference to signup', () => {
    const url = new URL(prepare({ hours: 48 }).signupUrl);
    expect([...url.searchParams.keys()].sort()).toEqual(['negocio', 'ref']);
    expect(url.searchParams.get('ref')).toBe('recordatorios-whatsapp-activar');
    expect(url.searchParams.get('negocio')).toContain('48 horas');
    expect(prepare({
      business: 'Otro negocio', firstName: 'Otro nombre', phone: '11 0000 0000',
      date: '2032-05-20', time: '17:00', hours: 48,
    }).signupUrl).toBe(url.href);
  });

  it.each([
    { date: '2031-12-31', time: '22:45' },
    { date: '2032-02-30' },
    { date: '' },
    { time: '24:00' },
    { time: '08:65' },
    { phone: '351' },
    { business: '  ' },
    { hours: 0 as ReminderInput['hours'] },
  ])('rejects an invalid or expired draft %o', (changes) => {
    expect(buildReminder({ ...input, ...changes }, now).ok).toBe(false);
  });
});
