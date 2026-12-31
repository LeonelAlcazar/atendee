import { buildSignupStartUrl } from './signup';

export const welcomeTasks = {
  general: {
    label: 'Consultas generales',
    process: 'resolver consultas frecuentes y pasarle las excepciones al equipo',
    questions: [
      '¿En qué te podemos ayudar?',
      'Contanos qué estás buscando y para cuándo lo necesitás.',
      '¿Es tu primera consulta o ya hablaste con alguien del equipo? Si ya nos escribiste, contanos qué quedó pendiente.',
    ],
  },
  orders: {
    label: 'Pedidos',
    process: 'consultar el catálogo y anotar pedidos confirmados en una planilla conectada',
    questions: [
      '¿Qué producto querés y cuántas unidades necesitás?',
      'Para armar tu pedido, pasanos el producto, la variante y la cantidad de cada uno.',
      '¿Querés hacer un pedido o consultar por uno que ya hiciste? Para uno nuevo, pasanos productos y cantidades. Si ya compraste, mandanos el número de pedido.',
    ],
  },
  appointments: {
    label: 'Turnos',
    process: 'reservar y reprogramar turnos con la agenda configurada',
    questions: [
      '¿Qué día y horario te quedan bien para el turno?',
      'Para buscar un turno, decinos qué días podés venir y si preferís la mañana o la tarde.',
      '¿Querés pedir un turno o cambiar el que tenés? Si es un cambio, pasanos la fecha y hora del turno original.',
    ],
  },
  reservations: {
    label: 'Reservas de mesas',
    process: 'recibir solicitudes de reserva con día, hora y cantidad de personas para que el equipo revise la disponibilidad',
    questions: [
      '¿Para qué día querés reservar y cuántos son?',
      'Para consultar por una mesa, pasanos el día, la hora y la cantidad de personas.',
      '¿Querés reservar una mesa o modificar una reserva? Para un cambio, contanos cuándo venían y qué necesitás ajustar.',
    ],
  },
  quotes: {
    label: 'Presupuestos',
    process: 'reunir los datos de cada presupuesto y cotizar cuando el sistema conectado confirme el importe',
    questions: [
      '¿Qué necesitás presupuestar?',
      'Contanos qué necesitás, en qué cantidad y para qué fecha. Con esos datos podemos preparar el presupuesto.',
      '¿Necesitás una cotización nueva o querés revisar una anterior? Si ya tenés un presupuesto, pasanos su número.',
    ],
  },
  support: {
    label: 'Posventa',
    process: 'identificar las consultas posventa por número de pedido y derivar los reclamos al equipo',
    questions: [
      '¿Nos pasás el número de pedido y tu consulta?',
      'Contanos qué pasó con tu compra y pasanos el número de pedido. Si no lo tenés, decinos qué compraste y cuándo.',
      '¿Querés consultar por una entrega, hacer un cambio o pedir ayuda con el producto? Dejanos el número de pedido.',
    ],
  },
} as const;

export type WelcomeInput = {
  kind: 'welcome' | 'away';
  task: keyof typeof welcomeTasks;
  tone: 'warm' | 'professional';
  business: string;
  hours: string;
  extra: string;
};

export type WelcomeResult = {
  messages: string[];
  signupUrl: string;
};

// Only the selected process and tone are useful to the signup wizard.
// Never put the editable copy, business name or public notes in a URL.
function signup(kind: WelcomeInput['kind'], process: string, warm: boolean) {
  const context = kind === 'away' ? 'las consultas que llegan fuera de horario' : 'las primeras consultas';
  return buildSignupStartUrl({
    ref: 'mensajes-whatsapp-activar',
    negocio: `Quiero atender ${context} por WhatsApp con un tono ${warm ? 'cercano' : 'profesional'}. Necesito ${process}. Mi equipo supervisa las conversaciones.`,
  });
}

export function buildWelcome(input: WelcomeInput):
  | { ok: true; result: WelcomeResult }
  | { ok: false; field: keyof WelcomeInput; error: string } {
  const { kind, task, tone } = input;
  if (kind !== 'welcome' && kind !== 'away') return { ok: false, field: 'kind', error: 'Elegí bienvenida o ausencia.' };
  if (!Object.hasOwn(welcomeTasks, task)) return { ok: false, field: 'task', error: 'Elegí el tipo de consulta.' };
  if (tone !== 'warm' && tone !== 'professional') return { ok: false, field: 'tone', error: 'Elegí el tono del mensaje.' };
  const business = input.business.trim();
  const hours = input.hours.trim();
  const extra = input.extra.trim();
  if (!business || business.length > 60) {
    return { ok: false, field: 'business', error: 'Escribí el nombre de tu negocio en hasta 60 caracteres.' };
  }
  if (hours.length > 80) return { ok: false, field: 'hours', error: 'Resumí el horario en hasta 80 caracteres.' };
  if (extra.length > 100) return { ok: false, field: 'extra', error: 'Usá hasta 100 caracteres para el dato adicional.' };

  const warm = tone === 'warm';
  const hello = warm ? `¡Hola! Somos ${business}` : `Gracias por comunicarte con ${business}`;
  const opening = /[.!?]$/.test(hello) ? hello : hello + '.';
  const away = kind === 'away'
    ? (warm ? ' Ahora no estamos atendiendo. Te leemos a la vuelta.' : ' En este momento no estamos disponibles. Retomamos tu consulta al volver.')
    : '';
  const schedule = hours ? `Atendemos ${hours[0].toLowerCase()}${hours.slice(1)}${/[.!?]$/.test(hours) ? '' : '.'}` : '';
  const { process, questions } = welcomeTasks[task];
  const messages = questions.map((question) => [
    opening + away,
    schedule,
    question,
    extra,
  ].filter(Boolean).join('\n'));
  return { ok: true, result: { messages, signupUrl: signup(kind, process, warm) } };
}
