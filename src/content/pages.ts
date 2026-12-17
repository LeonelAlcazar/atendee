// Shared by metadata, structured data and the sitemap. Dates reflect content edits.
export const pages = {
  home: {
    path: '/',
    title: 'Bot de WhatsApp para empresas en Argentina | Turnos y pedidos',
    description:
      'Reservá turnos y tomá pedidos por WhatsApp con IA. Conectá tu agenda o Google Sheets y seguí cada chat con tu equipo. Probá las respuestas gratis en el panel.',
    updated: '2026-12-14',
  },
  what: {
    path: '/que-es-atende',
    title: '¿Qué es Atende? El asistente de WhatsApp que termina la tarea',
    description:
      'Atende reserva turnos y registra pedidos por WhatsApp con una conexión a tu sistema. Conocé qué incluye el plan, cómo se vincula tu número y cómo interviene tu equipo.',
    updated: '2026-12-11',
  },
  services: {
    path: '/servicios',
    title: 'Automatizar WhatsApp en tu empresa: turnos, pedidos y ventas',
    description:
      'Elegí qué tarea querés que Atende termine en WhatsApp: reservar turnos, tomar pedidos o calificar consultas. Conectado a tu sistema y con tu equipo al tanto.',
    updated: '2026-12-11',
  },
  integrations: {
    path: '/integraciones',
    title: 'Integraciones de WhatsApp para turnos, pedidos y ventas',
    description:
      'Reservá turnos y registrá pedidos por WhatsApp. Mirá cómo configurar Turnos, conectar Google Sheets o pedir una integración con tu sistema.',
    updated: '2026-12-11',
  },
  cases: {
    path: '/casos-de-uso',
    title: 'WhatsApp por rubro: qué puede resolver Atende en tu negocio',
    description:
      'Clínicas, peluquerías, restaurantes, comercios, concesionarias y estudios: qué tarea termina Atende por WhatsApp en cada rubro y qué conexión necesita.',
    updated: '2026-12-11',
  },
  pricing: {
    path: '/precios',
    title: 'Precios y planes del bot de WhatsApp con IA',
    description:
      'Consultá los planes vigentes de Atende sin registrarte. Estimá cuántas respuestas de WhatsApp necesita tu equipo y qué conexiones se cotizan aparte.',
    updated: '2026-12-11',
  },
  faq: {
    path: '/preguntas-frecuentes',
    title: 'Preguntas frecuentes de Atende: WhatsApp, Meta, planes y límites',
    description:
      'Cómo reservar con tu agenda, recibir pedidos por audio, programar mensajes y pasar un chat a una persona. Consultá los planes y las opciones para tu número.',
    updated: '2026-12-11',
  },
  about: {
    path: '/nosotros',
    title: 'Quiénes somos: Atende, automatización de WhatsApp desde Córdoba',
    description:
      'Atende se hace en Córdoba, Argentina, para que los negocios terminen tareas por WhatsApp. Qué hacemos, cómo trabajamos, qué publicamos y cómo contactarnos.',
    updated: '2026-12-11',
  },
  dental: {
    path: '/odontologia',
    title: 'Turnos por WhatsApp para clínicas odontológicas',
    description: 'Reservá y reprogramá turnos por WhatsApp con la agenda de cada odontólogo conectada. Recepción supervisa las conversaciones de tu clínica.',
    updated: '2026-12-17',
  },
  accounting: {
    path: '/estudios-contables',
    title: 'Pedidos de comprobantes por WhatsApp para estudios contables',
    description: 'Programá pedidos mensuales por WhatsApp según los pendientes de Google Sheets. Tu estudio revisa las respuestas y los comprobantes en una sola bandeja.',
    updated: '2026-12-17',
  },
  demo: {
    path: '/demo',
    title: 'Pedí una demo de Atende para tu negocio por WhatsApp o email',
    description:
      'Mirá cómo Atende reserva turnos, registra pedidos y cotiza por WhatsApp con tus sistemas conectados. Explorá seis rubros o pedí una demo para tu negocio.',
    updated: '2026-12-17',
  },
} as const;

export const legalPages = [
  { path: '/terminos-y-condiciones', updated: '2026-06-26' },
  { path: '/politica-de-privacidad', updated: '2026-12-11' },
] as const;
