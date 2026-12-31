import type { BlogTopicSlug } from './blog-topics';

// A guide can supply its own salesIntro. The search answer and the page
// description remain independent of these two sentences.
const byTopic: Record<BlogTopicSlug, readonly [string, string]> = {
  guias: ['Atende es tu empleado de atención al público con IA.', 'Trabaja en tus sistemas con tu permiso.'],
  'bot-de-whatsapp': ['Atende trabaja en tus sistemas desde WhatsApp.', 'Vos elegís qué tareas delegar.'],
  alternativas: ['Probá a Atende con una consulta real.', 'Vos elegís qué puede hacer en tus sistemas.'],
  comercio: ['Atende consulta tu catálogo conectado por WhatsApp.', 'Tu equipo supervisa las ventas.'],
  automotor: ['Atende cotiza con tu lista de precios conectada.', 'Tu equipo sigue la venta.'],
  'belleza-y-bienestar': ['Atende reserva con tu agenda conectada.', 'Vos decidís qué horarios ofrecer.'],
  educacion: ['Atende anota interesados en tu planilla conectada.', 'Tu equipo sigue la inscripción.'],
  'gastronomia-y-turismo': ['Atende toma reservas en tu sistema conectado.', 'Vos definís las condiciones.'],
  salud: ['Atende reprograma citas en tu agenda conectada.', 'Las consultas clínicas pasan al equipo.'],
  'inmuebles-y-hogar': ['Atende registra consultas en tu sistema conectado.', 'Tu equipo sigue cada caso.'],
  'industria-y-logistica': ['Atende consulta datos en tu sistema conectado.', 'Tu equipo interviene ante excepciones.'],
  'servicios-profesionales': ['Atende registra consultas en tu planilla conectada.', 'Tu equipo decide cómo seguir.'],
  'recordatorio-de-turnos': ['Atende avisa por WhatsApp desde tu agenda.', 'Tu equipo elige cuándo avisar.'],
};

type Guide = {
  category: BlogTopicSlug;
  salesIntro?: readonly string[];
  lead?: { message: string };
};

export function guideIntro(guide: Guide) {
  return guide.salesIntro ?? byTopic[guide.category];
}

export function guideQuestion(guide: Guide) {
  return guide.lead?.message ??
    'Hola, quiero saber qué tareas de atención al público puedo delegar en Atende y cómo conectar mis herramientas.';
}
