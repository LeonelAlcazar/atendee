import { describe, expect, it } from 'vitest';
import { appointmentMessage, messageFields, messageFieldType } from './appointment-message';

const template = 'Hola, [nombre]. Te esperamos el [día y fecha] a las [hora] en [sede].';

describe('appointment message editor', () => {
  it('preserves the original for copying, with no customer name input', () => {
    expect(appointmentMessage(template, { sede: '  ' })).toBe(template);
    expect(messageFields(template)).toEqual(['día y fecha', 'hora', 'sede']);
    expect(messageFields('Hola.')).toEqual([]);
  });
  it('inserts a weekday without shifting the calendar day in Argentina', () => {
    expect(appointmentMessage(template, {
      'día y fecha': '2027-01-07', hora: '16:30', sede: ' Centro ',
    })).toBe('Hola. Te esperamos el jueves 7 de enero a las 16:30 en Centro.');
  });
  it('handles a reschedule and distinct times, leaving invalid or missing values visible', () => {
    expect(messageFieldType('día y fecha nuevos')).toBe('date');
    expect(messageFieldType('otra hora')).toBe('time');
    expect(messageFieldType('hora de inicio')).toBe('time');
    expect(appointmentMessage('Del [fecha anterior] al [día y fecha nuevos] a las [otra hora].', {
      'fecha anterior': '2027-02-29', 'día y fecha nuevos': '2028-02-29',
    })).toBe('Del [fecha anterior] al martes 29 de febrero a las [otra hora].');
  });
  it('uses literal text and replaces each field once per occurrence', () => {
    expect(appointmentMessage('[sede] - [sede]', { sede: '$& [hora]', hora: '18:00' }))
      .toBe('$& [hora] - $& [hora]');
  });
});
