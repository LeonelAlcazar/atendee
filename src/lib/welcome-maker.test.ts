import { describe, expect, it } from 'vitest';
import { buildWelcome, welcomeTasks, type WelcomeInput } from './welcome-maker';

const input: WelcomeInput = {
  kind: 'welcome', tone: 'warm', task: 'orders', business: 'Mercado Norte', hours: '', extra: '',
};

function make(changes: Partial<WelcomeInput> = {}) {
  const draft = buildWelcome({ ...input, ...changes });
  if (!draft.ok) throw new Error(draft.error);
  return draft.result;
}

describe('buildWelcome', () => {
  it.each(Object.keys(welcomeTasks) as WelcomeInput['task'][])('prepares three clean alternatives for %s', (task) => {
    const { messages } = make({ task });
    expect(new Set(messages).size).toBe(3);
    for (const text of messages) {
      expect(text).toContain('¡Hola! Somos Mercado Norte.');
      expect(text).not.toMatch(/\[|\]|https?:|\batende\b|undefined|\n\n/i);
    }
  });

  it('includes the opening hours and optional note in a professional absence reply', () => {
    const { messages } = make({ kind: 'away', tone: 'professional', hours: 'De 9 a 18.', extra: 'Volvemos el lunes.' });
    for (const text of messages) {
      expect(text).toContain('Gracias por comunicarte con Mercado Norte.');
      expect(text).toContain('no estamos disponibles');
      expect(text).toContain('Atendemos de 9 a 18.\n');
      expect(text).toContain('Volvemos el lunes.');
    }
  });

  it('passes only the selected process, message type and tone to signup', () => {
    const url = new URL(make().signupUrl);
    expect(url.searchParams.get('ref')).toBe('mensajes-whatsapp-activar');
    expect(url.searchParams.get('negocio')).toContain('pedidos confirmados');
    expect(url.href).toBe(make({ business: 'Otro negocio', hours: 'de 9 a 18', extra: 'Entrada lateral.' }).signupUrl);
    expect(make({ kind: 'away' }).signupUrl).not.toBe(url.href);
    expect(make({ tone: 'professional' }).signupUrl).not.toBe(url.href);
    expect(make({ task: 'appointments' }).signupUrl).not.toBe(url.href);
  });

  it.each([
    { business: '  ' }, { business: 'b'.repeat(61) }, { hours: 'h'.repeat(81) }, { extra: 'x'.repeat(101) },
    { task: 'constructor' }, { kind: 'other' }, { tone: 'other' },
  ])('rejects invalid data %o', (changes) => {
    expect(buildWelcome({ ...input, ...changes } as WelcomeInput).ok).toBe(false);
  });
});
