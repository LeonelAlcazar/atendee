import { argentinaToday } from './dates';
import { buildSignupStartUrl } from './signup';
import { money, parseAmount } from './tool-numbers';

export const paymentStages = { before: 'Antes', today: 'Ese día', after: 'Después' } as const;
export type PaymentStage = keyof typeof paymentStages;
export type PaymentInput = {
  business: string;
  concept: string;
  amount: string;
  due: string;
  firstName: string;
  tone: 'warm' | 'professional';
};
export type PaymentResult = {
  suggested: PaymentStage;
  messages: Record<PaymentStage, string>;
  signupUrl: string;
};

// Keep common payment links, bank identifiers and card numbers out of the
// draft. This is a writing aid, never a verification of a transaction.
export function hasPaymentDetails(text: string) {
  return /https?:|www\.|\b[\w-]+\.(?:com|ar|net|org|me|io|link|ly)\b|\b(?:cbu|cvu|alias|iban|cuit|dni)\b|(?:\d[ -]?){15,}/i.test(text);
}

export function buildPayment(input: PaymentInput, now = new Date()):
  | { ok: true; result: PaymentResult }
  | { ok: false; field: keyof PaymentInput; error: string } {
  const business = input.business.trim();
  const firstName = input.firstName.trim();
  const concept = input.concept.trim();
  const due = input.due;
  if (!business || business.length > 60) {
    return { ok: false, field: 'business', error: 'Ingresá el nombre de tu negocio en hasta 60 caracteres.' };
  }
  if (!concept || concept.length > 70) {
    return { ok: false, field: 'concept', error: 'Indicá un concepto general en hasta 70 caracteres.' };
  }
  if (firstName.length > 40) {
    return { ok: false, field: 'firstName', error: 'Ingresá solo el nombre de pila, de hasta 40 caracteres.' };
  }
  for (const field of ['business', 'concept', 'firstName'] as const) {
    if (hasPaymentDetails(input[field])) {
      return { ok: false, field, error: 'Quitá los enlaces, identificadores personales y datos bancarios.' };
    }
  }
  const date = new Date(due + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(due) || due.startsWith('0000') ||
    !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== due) {
    return { ok: false, field: 'due', error: 'Revisá la fecha de vencimiento.' };
  }
  const amount = parseAmount(input.amount);
  if (input.amount.trim() && !amount) {
    return { ok: false, field: 'amount', error: 'Usá un monto mayor que cero con hasta dos decimales o dejalo vacío.' };
  }
  if (input.tone !== 'warm' && input.tone !== 'professional') {
    return { ok: false, field: 'tone', error: 'Elegí un tono para el aviso.' };
  }

  const warm = input.tone === 'warm';
  const today = argentinaToday(now);
  const suggested = due < today ? 'after' : due === today ? 'today' : 'before';
  const formatted = due.split('-').reverse().join('/');
  const greeting = firstName ? `Hola, ${firstName}.` : 'Hola.';
  const opening = `${greeting} ${warm ? 'Somos' : 'Te escribimos de'} ${business}${/[.!?]$/.test(business) ? '' : '.'}`;
  const subject = `el pago de «${concept}»${amount ? ' por ' + money(amount) : ''}`;
  const reminder = warm ? 'Te recordamos que' : 'Te informamos que';
  const closing = warm ? 'Si ya pagaste, no hace falta que respondas.' : 'Si ya realizaste el pago, desestimá este aviso.';
  const followUp = warm ? 'Si sigue pendiente, ¿nos avisás cuándo podrías pagarlo?' : 'Si sigue pendiente, ¿podés indicarnos una fecha estimada de pago?';
  const messages = {
    before: `${opening}\n${reminder} ${subject} vence el ${formatted}.\n${closing}`,
    today: `${opening}\n${reminder} ${subject} vence hoy, ${formatted}.\n${closing}`,
    after: `${opening}\n${reminder} ${subject} vencía el ${formatted}. ${followUp}\n${closing}`,
  };

  // The only variable in the signup description is one of two fixed tones.
  const signupUrl = buildSignupStartUrl({
    ref: 'recordatorios-pago-whatsapp-activar',
    negocio: 'Quiero programar recordatorios de pago por WhatsApp desde una planilla de Google Sheets. ' +
      `Quiero filtrar las filas pendientes y enviar avisos con un tono ${warm ? 'cercano' : 'profesional'}. ` +
      'Mi equipo actualiza los saldos y revisa las respuestas.',
  });
  return { ok: true, result: { suggested, messages, signupUrl } };
}
