import { pages } from '../content/pages';

export const accountingGuide = '/blog/pedir-documentacion-clientes-estudio-contable-whatsapp';

export const demoFormId = 'demo-a-medida';

export const demoTasks = [
  'Reservar, reprogramar o cancelar turnos',
  'Tomar reservas',
  'Consultar stock y registrar pedidos',
  'Cotizar o calcular financiación',
  'Anotar interesados en mi planilla de Google Sheets o en mi CRM',
  'Responder consultas y derivar a mi equipo',
  'Recordatorios y seguimientos',
  'Todavía no lo sé',
] as const;

// Compact labels fit the native selector on a 360 px screen. The message
// still uses the full task so the team knows exactly what to show.
export const demoTaskLabels = {
  [demoTasks[0]]: 'Reservar o cambiar turnos',
  [demoTasks[1]]: 'Tomar reservas',
  [demoTasks[2]]: 'Ver stock y tomar pedidos',
  [demoTasks[3]]: 'Cotizar o calcular cuotas',
  [demoTasks[4]]: 'Registrar interesados',
  [demoTasks[5]]: 'Responder y derivar',
  [demoTasks[6]]: 'Enviar recordatorios',
  [demoTasks[7]]: 'Todavía no lo sé',
} as const;

type DemoSource = {
  path: string;
  task?: (typeof demoTasks)[number];
};

const demoSources: Record<string, DemoSource> = {
  'pedidos-planilla': { path: '/blog/pedidos-de-whatsapp-en-google-sheets', task: demoTasks[2] },
  'dar-turnos': { path: '/blog/como-dar-turnos-por-whatsapp', task: demoTasks[0] },
  recordatorios: { path: '/blog/tema/recordatorio-de-turnos', task: demoTasks[6] },
  'guia-recordatorios': { path: '/blog/recordatorios-de-turnos-por-whatsapp', task: demoTasks[6] },
  'mensajes-turnos': { path: '/blog/mensajes-de-recordatorio-de-turnos', task: demoTasks[6] },
  odontologia: { path: pages.dental.path, task: demoTasks[0] },
  'estudios-contables': { path: pages.accounting.path, task: demoTasks[6] },
  'guia-comprobantes': { path: accountingGuide, task: demoTasks[6] },
  'clinicas-y-consultorios': {
    path: '/casos-de-uso/clinicas-y-consultorios',
    task: demoTasks[0],
  },
  'peluquerias-y-estetica': {
    path: '/casos-de-uso/peluquerias-y-estetica',
    task: demoTasks[0],
  },
  'restaurantes-y-hoteles': {
    path: '/casos-de-uso/restaurantes-y-hoteles',
    task: demoTasks[1],
  },
  'comercios-y-distribuidoras': {
    path: '/casos-de-uso/comercios-y-distribuidoras',
    task: demoTasks[2],
  },
  'concesionarias-e-inmobiliarias': {
    path: '/casos-de-uso/concesionarias-e-inmobiliarias',
    task: demoTasks[3],
  },
  'servicios-profesionales': {
    path: '/casos-de-uso/servicios-profesionales',
    task: demoTasks[4],
  },
  'turnos-whatsapp': {
    path: '/servicios/turnos-whatsapp',
    task: demoTasks[0],
  },
  'ventas-whatsapp': {
    path: '/servicios/ventas-whatsapp',
    task: demoTasks[2],
  },
  'atencion-automatica-whatsapp': {
    path: '/servicios/atencion-automatica-whatsapp',
    task: demoTasks[5],
  },
  integraciones: { path: '/integraciones' },
  precios: { path: '/precios' },
};

function knownDemoSource(source?: string | null): DemoSource | undefined {
  return source && Object.hasOwn(demoSources, source)
    ? demoSources[source]
    : undefined;
}

export function demoTaskForSource(source: string) {
  return knownDemoSource(source)?.task;
}

export function getDemoContext(
  search: URLSearchParams,
): (DemoSource & { source: string }) | undefined {
  const parameter = search.has('desde') ? 'desde' : 'rubro';
  if (search.getAll(parameter).length !== 1) return undefined;
  const source = search.get(parameter);
  const context = knownDemoSource(source);
  if (!source || !context) return undefined;
  if (parameter === 'rubro' && !context.path.startsWith('/casos-de-uso/')) {
    return undefined;
  }
  return { source, ...context };
}

export function buildDemoLink(source?: string): string {
  const context = knownDemoSource(source);
  if (!source || !context) return '/demo';
  const parameter = context.path.startsWith('/casos-de-uso/') ? 'rubro' : 'desde';
  return `/demo?${parameter}=${encodeURIComponent(source)}`;
}

// The shared navigation follows the same allowlist as the page buttons.
// Stay on the current document on /demo to preserve both its query and edits.
export function demoHrefForPath(pathname: string, fallbackSource?: string): string {
  if (pathname === '/demo') return `#${demoFormId}`;
  return buildDemoLink(Object.keys(demoSources).find(key => demoSources[key].path === pathname) ?? fallbackSource);
}

export function isAppointmentReminderSource(source?: string) {
  return source === 'recordatorios' || source === 'guia-recordatorios' || source === 'mensajes-turnos';
}

export const demoSystems = [
  'Una agenda o sistema de turnos',
  'Un sistema de gestión o de stock',
  'Un CRM',
  'Una planilla',
  'Papel o de memoria',
  'Otro',
] as const;

export const demoVolumes = [
  'Menos de 100',
  'Entre 100 y 500',
  'Entre 501 y 2.000',
  'Más de 2.000',
  'Todavía no lo sé',
] as const;

export type LeadDetails = {
  company: string;
  task: string;
  system?: string;
  volume?: string;
  notes?: string;
  source?: string;
};

export function buildLeadMessage({
  company,
  task,
  system,
  volume,
  notes,
  source,
}: LeadDetails): string {
  const context = knownDemoSource(source);
  return [
    source === 'precios'
      ? 'Hola, quiero una demo de Atende y un presupuesto para conectar mi sistema.'
      : 'Hola, quiero pedir una demo de Atende para mi negocio.',
    `Negocio: ${company.trim().slice(0, 100)}`,
    `Quiero automatizar: ${task}`,
    ...(task === demoTasks[6] && (source === 'estudios-contables' || source === 'guia-comprobantes')
      ? ['Quiero pedir los comprobantes del mes a quienes figuran con pendientes en mi planilla.']
      : []),
    ...(task === demoTasks[6] && isAppointmentReminderSource(source)
      ? ['Quiero ver cómo enviar recordatorios desde Turnos y cambiar la cita por WhatsApp.']
      : []),
    ...(task === demoTasks[0] && source === 'odontologia'
      ? ['Quiero ver cómo se reserva con la agenda de cada odontólogo.']
      : []),
    ...(system?.trim() ? [`Hoy la llevo en: ${system.trim()}`] : []),
    ...(volume?.trim()
      ? [`Consultas por WhatsApp al mes: ${volume.trim()}`]
      : []),
    ...(notes?.trim() ? [`Contexto: ${notes.trim().slice(0, 600)}`] : []),
    ...(context
      ? [`Referencia: atende.com.ar${context.path}`]
      : []),
    'Origen: atende.com.ar/demo',
  ].join('\n');
}
