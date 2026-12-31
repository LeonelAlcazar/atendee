import { expect, it } from 'vitest';
import { parseAmount, money, decimal } from './tool-numbers';

it.each([
  ['0', 0], ['12345.67', 12345.67], ['1.234', 1234], ['1.234,5', 1234.5],
  ['$ 52.020,30', 52020.30], ['ARS $ 30,25', 30.25],
  ['999.999.999.999,99', 999999999999.99],
] as const)('parses %s as an Argentine amount', (text, expected) => {
  expect(parseAmount(text)).toBe(expected);
  expect(parseAmount(money(expected))).toBe(expected);
  expect(parseAmount(decimal(expected))).toBe(expected);
});

it.each(['', '$', '0,001', '5.', '1e10', '2.3.4', '1,200.00', '-1', 'NaN', '1 2', '1.000.000.000.000'])(
  'rejects malformed or unsupported amounts (%s)', (input) => expect(parseAmount(input)).toBeNull(),
);
