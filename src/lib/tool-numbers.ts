// Argentine inputs commonly come from a spreadsheet or a phone keyboard.
// A dot followed by three digits groups thousands, a decimal dot is accepted
// only with one or two digits. Never discard an unexpected separator.
export function parseAmount(text: string): number | null {
  const raw = text.trim().replace(/^(?:ARS\s*)?\$?\s*/i, '');
  const local = /^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/;
  const keyboard = /^\d+\.\d{1,2}$/;
  if (!local.test(raw) && !keyboard.test(raw)) return null;
  const value = Number(keyboard.test(raw) ? raw : raw.replaceAll('.', '').replace(',', '.'));
  return value <= 999_999_999_999.99 ? value : null;
}

const decimalFormat = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 2 });
const currencyFormat = new Intl.NumberFormat('es-AR', {
  style: 'currency', currency: 'ARS', minimumFractionDigits: 2, maximumFractionDigits: 2,
});

export const money = (n: number) => currencyFormat.format(n);
export const decimal = (n: number) => decimalFormat.format(n);
