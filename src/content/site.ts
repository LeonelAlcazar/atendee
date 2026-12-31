export const site = {
  name: 'Atende',
  domain: 'atende.com.ar',
  url: 'https://www.atende.com.ar',
  clarityProjectId: 'zup5fxgebd',
  metaPixelId: '5211765862383241',
  appUrl: 'https://app.atende.com.ar',
  tagline: 'Conectado a tu agenda, Atende reserva el turno mientras vos atendés.',
  description:
    'Atende reserva turnos por WhatsApp con tu agenda configurada y registra pedidos en Google Sheets con permiso para anotar. Tu equipo supervisa los chats desde una bandeja compartida. Hecho en Córdoba para PyMEs argentinas.',
  whatsapp: {
    number: '543512901337',
    display: '+54 351 290 1337',
  },
  // Product questions and account creation go to the automated assistant.
  onboardingWhatsApp: '5493518764951',
  email: 'hola@atende.com.ar',
  location: 'Córdoba, Argentina',
  legalName: 'atende',
  // The directory lists the software, not the company behind it.
  softwareProfiles: ['https://www.comparasoftware.com.ar/atende'],
  // Only real, owner-confirmed public profiles. Consumed by Organization.sameAs.
  sameAs: [] as readonly string[],
} as const;

export type Site = typeof site;
