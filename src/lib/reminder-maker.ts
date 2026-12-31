import { argentinaToday } from './dates';
import { buildSignupStartUrl } from './signup';
import { makeWhatsAppLink } from './whatsapp-link';

export const leadHours = [24, 48, 2] as const;
type LeadHours = typeof leadHours[number];

export type ReminderInput = {
  business: string;
  firstName: string;
  phone: string;
  date: string;
  time: string;
  hours: LeadHours;
};

export type ReminderErrors = Partial<Record<keyof ReminderInput, string>>;
export type Reminder = {
  message: string;
  signupUrl: string;
  appointmentAt: number;
  suggestedAt: number;
  suggestedTime: string;
};

const zone = 'America/Argentina/Buenos_Aires';
const day = new Intl.DateTimeFormat('es-AR', {
  timeZone: zone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});
const clock = new Intl.DateTimeFormat('es-AR', {
  timeZone: zone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit',
});

function localTime(instant: number) {
  return `${day.format(instant)} a las ${clock.format(instant)}`;
}

// Only a predefined preference can enter the signup query. No free text,
// recipient details, message, appointment date or time belong in that URL.
function reminderSignup(hours: LeadHours) {
  return buildSignupStartUrl({
    ref: 'recordatorios-whatsapp-activar',
    negocio: 'Quiero configurar Turnos y activar recordatorios por WhatsApp para las citas confirmadas de mi negocio. ' +
      `Para los avisos manuales prefiero escribir ${hours} horas antes. Mi equipo revisa las confirmaciones y los pedidos de cambio.`,
  });
}

export function buildReminder(input: ReminderInput, now = Date.now()):
  | { ok: false; errors: ReminderErrors }
  | { ok: true; result: Reminder } {
  const { date, time, hours } = input;
  const business = input.business.trim();
  const firstName = input.firstName.trim();
  const errors: ReminderErrors = {};
  if (!business || business.length > 80) errors.business = 'Ingresá el nombre de tu negocio en hasta 80 caracteres.';
  if (firstName.length > 40) errors.firstName = 'Usá solo el nombre de pila, de hasta 40 caracteres.';
  if (input.phone.trim() && !makeWhatsAppLink(input.phone, '', 'ar')) {
    errors.phone = 'Revisá el número argentino con código de área o dejalo vacío para copiar el mensaje.';
  }
  if (!leadHours.includes(hours)) errors.hours = 'Elegí con cuánta anticipación querés avisar.';

  // Parse Argentina wall time independently from the device's time zone.
  // Date.parse rolls 31 February into March, so check the calendar date too.
  const appointmentAt = Date.parse(`${date}T${time}:00-03:00`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = 'Elegí la fecha del turno.';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) errors.time = 'Elegí la hora del turno.';
  if (!errors.date && !errors.time) {
    if (!Number.isFinite(appointmentAt) || argentinaToday(new Date(appointmentAt)) !== date) {
      errors.date = 'Revisá la fecha del turno.';
    } else if (appointmentAt <= now) {
      errors.date = 'Elegí un turno futuro en horario de Argentina.';
    }
  }
  if (Object.keys(errors).length) return { ok: false, errors };

  const greeting = firstName ? `Hola, ${firstName}.` : 'Hola.';
  const suggestedAt = appointmentAt - hours * 3_600_000;
  return {
    ok: true,
    result: {
      message: `${greeting} Te recordamos tu turno en ${business} el ${localTime(appointmentAt)}.\n¿Confirmás que venís o necesitás cambiar el horario?`,
      signupUrl: reminderSignup(hours),
      appointmentAt,
      suggestedAt,
      suggestedTime: localTime(suggestedAt),
    },
  };
}
