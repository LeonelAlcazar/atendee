import { money, parseAmount } from './tool-numbers';

export const giftThemes = ['Jardín', 'Sol', 'Luna'] as const;
export const giftLimits = { business: 56, recipient: 56, sender: 56, service: 80, message: 200, code: 28 };
export type GiftInput = {
  business: string;
  recipient: string;
  sender: string;
  kind: 'amount' | 'service';
  amount: string;
  service: string;
  code: string;
  message: string;
  theme: (typeof giftThemes)[number];
};
export type Gift = Omit<GiftInput, 'amount' | 'service'> & { value: string; text: string };
export type GiftIssue = { field: keyof GiftInput; error: string };

const singleLine = (text: string) => text.trim().replace(/\s+/g, ' ');
const invalid = /[\p{Cs}\p{Bidi_Control}\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/u;

// Only format the design and its plain-text counterpart. The business
// supplies the control code and keeps its own record of redemptions.
export function makeGift(input: GiftInput): Gift | GiftIssue {
  const business = singleLine(input.business);
  const recipient = singleLine(input.recipient);
  const sender = singleLine(input.sender);
  const message = input.message.trim().replace(/\r\n?/g, '\n').replace(/\n{2,}/g, '\n');
  const code = input.code.trim();
  const { kind, theme } = input;
  if (!business) return { field: 'business', error: 'Escribí el nombre de tu negocio.' };
  if (!recipient) return { field: 'recipient', error: 'Indicá quién recibe el regalo.' };
  for (const field of ['business', 'recipient', 'sender', 'message'] as const) {
    if (invalid.test(input[field]) || input[field].trim().length > giftLimits[field]) {
      return { field, error: `Revisá el texto y usá hasta ${giftLimits[field]} caracteres.` };
    }
  }
  if (message.split('\n').length > 5) {
    return { field: 'message', error: 'Usá hasta cinco renglones para la dedicatoria.' };
  }

  let value: string;
  if (kind === 'amount') {
    const amount = parseAmount(input.amount);
    if (!amount) return { field: 'amount', error: 'Ingresá un importe en pesos mayor que cero, con hasta dos decimales.' };
    value = money(amount);
  } else {
    value = singleLine(input.service);
    if (!value || invalid.test(value) || value.length > giftLimits.service) {
      return { field: 'service', error: 'Describí el servicio en hasta 80 caracteres.' };
    }
  }
  if (!/^[\p{L}\d][\p{L}\d._/-]*$/u.test(code) || code.length > giftLimits.code) {
    return { field: 'code', error: 'Ingresá un código de hasta 28 caracteres. Empezá con una letra o número y usá puntos, barras o guiones sin espacios.' };
  }

  const text = [
    `*Tarjeta de regalo · ${business}*`,
    `Para ${recipient}\n*${value}${kind === 'amount' ? ' ARS' : ''}*`,
    message,
    sender && `De parte de ${sender}`,
    `Código de control · ${code}`,
  ].filter(Boolean).join('\n\n');
  return { business, recipient, sender, message, code, kind, theme, value, text };
}
