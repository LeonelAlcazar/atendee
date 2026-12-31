// Shared by metadata, structured data and the sitemap. Dates reflect content edits.
export const pages = {
  home: {
    path: '/',
    title: 'Tu empleado de atención al público con IA por WhatsApp',
    description:
      'Atende conversa con tus clientes por WhatsApp, consulta stock, cotiza y anota interesados en los sistemas que conectás. Tu equipo supervisa. Probalo gratis.',
    updated: '2026-12-31',
  },
  linkGenerator: {
    path: '/generador-link-whatsapp',
    title: 'Generador de link de WhatsApp gratis con mensaje y QR',
    description:
      'Creá tu link de WhatsApp con tu número y un mensaje opcional. Copiá el enlace para Instagram o descargá el código QR gratis. Sin registro, para Argentina y otros países.',
    updated: '2026-12-31',
  },
  what: {
    path: '/que-es-atende',
    title: '¿Qué es Atende? Atención al público con IA por WhatsApp',
    description:
      'Atende conversa con tus clientes por WhatsApp y trabaja con los sistemas que conectás. Mirá qué tareas podés delegar, qué permisos necesita y cómo supervisar.',
    updated: '2026-12-31',
  },
  services: {
    path: '/servicios',
    title: 'Atención al cliente por WhatsApp con IA para tu empresa',
    description:
      'Delegá tareas de atención al público por WhatsApp. Mirá cómo Atende usa los sistemas que conectás para resolver consultas de ventas, administración y soporte.',
    updated: '2026-12-31',
  },
  integrations: {
    path: '/integraciones',
    title: 'Cómo conectar WhatsApp con los sistemas de tu negocio',
    description:
      'Conectá las herramientas que usás para atender a tus clientes. Elegí qué puede consultar y registrar Atende desde WhatsApp. Pedí una integración a medida.',
    updated: '2026-12-31',
  },
  cases: {
    path: '/casos-de-uso',
    title: 'WhatsApp por rubro: qué puede resolver Atende en tu negocio',
    description:
      'Clínicas, peluquerías, restaurantes, comercios, concesionarias y estudios: qué tarea termina Atende por WhatsApp en cada rubro y qué conexión necesita.',
    updated: '2026-12-31',
  },
  pricing: {
    path: '/precios',
    title: 'Precios y planes de atención por WhatsApp con IA',
    description:
      'Consultá los planes vigentes de Atende sin registrarte. Estimá cuántas respuestas de WhatsApp necesita tu equipo y qué conexiones se cotizan aparte.',
    updated: '2026-12-31',
  },
  faq: {
    path: '/preguntas-frecuentes',
    title: 'Preguntas frecuentes sobre WhatsApp, planes y conexiones',
    description:
      'Qué tareas podés delegar en Atende, cómo conectar tus sistemas, vincular tu WhatsApp con QR o código y pasar un chat a una persona del equipo.',
    updated: '2026-12-31',
  },
  about: {
    path: '/nosotros',
    title: 'Quiénes hacemos Atende en Córdoba, Argentina',
    description:
      'En Córdoba hacemos Atende, un empleado de atención al público con IA por WhatsApp. Conocé cómo trabajamos con las PyMEs argentinas y cómo contactarnos.',
    updated: '2026-12-31',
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
      'Traé una consulta real de tu negocio. En la demo vemos qué puede resolver Atende por WhatsApp, qué sistemas necesita y cuándo interviene tu equipo.',
    updated: '2026-12-31',
  },
} as const;

export const legalPages = [
  { path: '/terminos-y-condiciones', updated: '2026-06-26' },
  { path: '/politica-de-privacidad', updated: '2026-12-11' },
] as const;
