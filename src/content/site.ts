const linkedIn = 'https://www.linkedin.com/company/atende-argentina/';

export const site = {
  name: 'Atende',
  domain: 'atende.com.ar',
  url: 'https://www.atende.com.ar',
  clarityProjectId: 'zup5fxgebd',
  metaPixelId: '5211765862383241',
  appUrl: 'https://app.atende.com.ar',
  tagline: 'Tu empleado de atención al público con IA por WhatsApp.',
  description:
    'Atende es un empleado de atención al público con IA para PyMEs argentinas. Conversa por WhatsApp, consulta datos y registra gestiones en los sistemas que conectás, con los permisos que le das. Tu equipo supervisa cada chat. Hecho en Córdoba, Argentina.',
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
  linkedIn,
  sameAs: [linkedIn],
} as const;

export type Site = typeof site;
