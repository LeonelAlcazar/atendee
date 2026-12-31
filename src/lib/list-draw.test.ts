import { afterEach, describe, expect, it, vi } from 'vitest';
import { prepareDraw, readParticipants, runDraw } from './list-draw';

function fakeRandom(...values: number[]) {
  const getRandomValues = vi.fn((sample: Uint32Array) => {
    const value = values.shift();
    if (value === undefined) throw new Error('Unexpected draw');
    sample[0] = value;
    return sample;
  });
  vi.stubGlobal('crypto', { getRandomValues });
  return getRandomValues;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('readParticipants', () => {
  it('keeps the first spelling while ignoring @, case, accents and extra whitespace', () => {
    expect(readParticipants(' \r\n@Martín\r\n  MARTIN  \nMarti\u0301n\n María   Pérez \n@MARIA PEREZ\n')).toEqual({
      names: ['@Martín', 'María Pérez'], duplicates: 3, invalidLine: 0,
    });
  });

  it('keeps ñ, handles with punctuation, emojis and numbers distinct', () => {
    const list = readParticipants('Peña\nPena\n@mar.azul\nmar_azul\n💙\n💚\n01\n1');
    expect(list.names).toEqual(['Peña', 'Pena', '@mar.azul', 'mar_azul', '💙', '💚', '01', '1']);
    expect(list.duplicates).toBe(0);
  });

  it('handles spreadsheet line endings, blank lines and Unicode variants', () => {
    expect(readParticipants('\uFEFF＠Luis\rluis\r\r@Ana\u200b\nana').names).toEqual(['＠Luis', '@Ana\u200b']);
  });
});

describe('prepareDraw', () => {
  it('does not draw before the user continues', () => {
    const random = fakeRandom();
    expect(prepareDraw(readParticipants('Ana\nLeo'), '1', '')).toEqual({
      ok: true, names: ['Ana', 'Leo'], winners: 1, alternates: 0,
    });
    expect(random).not.toHaveBeenCalled();
  });

  it.each(['', 'Ana', 'Ana\n@ANA', 'Ana\n@\nLeo', 'Ana\n@\u200D\nLeo'])('rejects incomplete lists %j', (text) => {
    expect(prepareDraw(readParticipants(text), '1', '0')).toMatchObject({ ok: false, field: 'list' });
  });

  it.each([
    ['', '0'], ['0', '0'], ['-1', '0'], ['1.5', '0'], ['1', '0,5'], ['1', '-1'],
    ['1', '2'], ['3', '0'], ['1e1', '0'], ['1', 'Suplente'],
  ])('rejects invalid or excessive counts %j and %j after deduplication', (winners, alternates) => {
    const list = readParticipants('Ana\n@Ana\nLeo');
    expect(prepareDraw(list, winners, alternates).ok).toBe(false);
  });
});

describe('runDraw', () => {
  const list = readParticipants('@Ana\nBruno\nCarla\nana');

  it('rejects the incomplete block of uint32 values and preserves alternate order and input', () => {
    const plan = prepareDraw(list, '1', '2');
    if (!plan.ok) throw new Error(plan.error);
    const getRandomValues = fakeRandom(0xffffffff, 1, 1);
    const result = runDraw(plan);
    expect(getRandomValues).toHaveBeenCalledTimes(3);
    expect(result.winners).toEqual(['Bruno']);
    expect(result.alternates).toEqual(['Carla', '@Ana']);
    expect(list.names).toEqual(['@Ana', 'Bruno', 'Carla']);
    expect(result.text).toContain('Ganador\n1. Bruno\n\nSuplentes\n1. Carla\n2. @Ana');
  });

  it('can produce every distinct ordered pair exactly once across the six choices', () => {
    const plan = prepareDraw(list, '1', '1');
    if (!plan.ok) throw new Error(plan.error);
    const pairs = new Set<string>();
    for (const first of [0, 1, 2]) {
      for (const second of [0, 1]) {
        fakeRandom(first, second);
        const { winners, alternates } = runDraw(plan);
        expect(winners[0]).not.toBe(alternates[0]);
        pairs.add([winners[0], alternates[0]].join('/'));
      }
    }
    expect(pairs.size).toBe(6);
  });

  it('omits unused participants and empty alternate headings from the copy', () => {
    const plan = prepareDraw(list, '2', '0');
    if (!plan.ok) throw new Error(plan.error);
    fakeRandom(2, 0);
    const result = runDraw(plan);
    expect(result.text).toContain('Ganadores\n1. Carla\n2. Bruno');
    expect(result.text).not.toMatch(/Suplente|@Ana/);
  });

  it('fails closed when browser randomness is unavailable', () => {
    const plan = prepareDraw(list, '1', '0');
    if (!plan.ok) throw new Error(plan.error);
    vi.stubGlobal('crypto', {});
    expect(() => runDraw(plan)).toThrow();
  });
});
