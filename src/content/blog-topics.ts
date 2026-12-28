import { buildDemoLink } from '../lib/leads';

export const blogTopics = [
  {
    slug: 'bot-de-whatsapp',
    name: 'Bot de WhatsApp',
    seoTitle: 'Bot de WhatsApp: qué puede hacer, costos e IA para ventas',
    description:
      'Qué hace un bot de WhatsApp cuando lo conectás a tu agenda o a tu sistema: reservar, cotizar, registrar pedidos. Cómo armarlo y qué cambia entre gratis y pago.',
    intro:
      'Un bot que solo contesta deja la mitad del trabajo: alguien igual tiene que anotar el turno o cargar el pedido. Conectado a tu sistema, Atende lo deja hecho en el chat, y esa conexión se arma a pedido para tu negocio; sin ella junta los datos y tu equipo confirma. Mirá [las tareas que puede terminar](/servicios) y [qué pide cada conexión](/integraciones).',
  },
  {
    slug: 'recordatorio-de-turnos',
    name: 'Recordatorio de turnos',
    seoTitle: 'Recordatorio de turnos por WhatsApp con ejemplos por rubro',
    description:
      'Elegí un texto para recordar la cita, decidí cuándo enviarlo y encontrá ejemplos para tu consultorio, tu peluquería o tus visitas a domicilio.',
    intro:
      'Para avisar a mano, elegí [un mensaje para copiar](/blog/mensajes-de-recordatorio-de-turnos). Si ya usás Turnos en Atende, podés [activar los recordatorios](/blog/recordatorios-de-turnos-por-whatsapp) para que salgan el día anterior. Tu equipo supervisa las respuestas. Para otra agenda, consultá por la conexión a medida.',
  },
  {
    slug: 'guias',
    name: 'Guías de WhatsApp',
    description:
      'Automatizar WhatsApp en tu empresa: qué tareas delegar primero, cómo presupuestar por el chat, cuánto cuesta y en qué momento tiene que seguir una persona.',
    intro:
      'Conviene arrancar por una sola tarea: la consulta que más se repite y tiene un final claro, como un turno o un pedido. Si esa tarea toca tu agenda o tu stock, [armamos la conexión a pedido para tu negocio](/integraciones) y Atende la termina en el chat; hasta entonces, el asistente junta los datos y tu equipo confirma. También podés entrar por [cada servicio](/servicios) o por [tu rubro](/casos-de-uso).',
  },
  {
    slug: 'alternativas',
    name: 'Alternativas y comparativas',
    description:
      'Compará Atende con otras herramientas de WhatsApp según la tarea a terminar y lo que hay que conectar. Con fuentes y los casos donde te conviene otra opción.',
    intro:
      'Cada comparación arranca por lo que tiene que quedar hecho: un turno reservado, un pedido cargado o un equipo ordenado en una bandeja. Decimos cuándo te conviene la otra herramienta y [qué hace y qué no hace Atende](/que-es-atende). Si tu tarea necesita tu agenda o tu stock, esa conexión se arma a pedido para tu negocio; sin ella, el asistente junta el pedido y tu equipo lo confirma.',
  },
  {
    slug: 'automotor',
    name: 'Automotor',
    description:
      'Cotizar, calcular cuotas y registrar al interesado por WhatsApp en concesionarias y venta de motos: qué hace falta conectar y en qué momento sigue el vendedor.',
    intro:
      'Las preguntas se repiten: si la unidad sigue disponible, cuánto queda la cuota con ese anticipo, cuándo se puede ver. Conectado a tu stock y a tus listas, Atende consulta la unidad, calcula la financiación y registra al interesado; esa conexión se arma a pedido para tu negocio, y sin ella junta los datos y el vendedor sigue desde ahí. Nuestra demo para una concesionaria de motos hace justamente eso: la contamos en [concesionarias e inmobiliarias](/casos-de-uso/concesionarias-e-inmobiliarias), y la tarea completa en [ventas y pedidos por WhatsApp](/servicios/ventas-whatsapp).',
  },
  {
    slug: 'salud',
    name: 'Salud y veterinaria',
    description:
      'Reservar o reprogramar el turno por WhatsApp en clínicas, odontología y veterinarias. Solo consultas administrativas: lo clínico sigue siempre con una persona.',
    intro:
      'Para [reservar y reprogramar turnos](/servicios/turnos-whatsapp), configurá la agenda de cada profesional en Atende o consultá por la conexión con tu sistema. Sin agenda, recepción confirma la solicitud. Mirá cómo trabaja el equipo en [clínicas y consultorios](/casos-de-uso/clinicas-y-consultorios) y [centros odontológicos](/odontologia).',
  },
  {
    slug: 'belleza-y-bienestar',
    name: 'Belleza y bienestar',
    description:
      'Reservar el lugar en la agenda por WhatsApp en peluquerías, estética y gimnasios mientras tu equipo atiende, y qué hay que conectar para que quede firme.',
    intro:
      'Mientras estás con una clienta nadie contesta, y cada servicio ocupa la agenda un tiempo distinto. Conectado a tu agenda, Atende [reserva el lugar](/servicios/turnos-whatsapp) según duración y profesional, o anota en la clase con cupo; esa conexión se arma a pedido para tu negocio, y sin ella toma el pedido y tu equipo lo confirma. La seña sigue en manos de tu equipo, y el detalle está en [peluquerías, estética y gimnasios](/casos-de-uso/peluquerias-y-estetica).',
  },
  {
    slug: 'inmuebles-y-hogar',
    name: 'Inmuebles y hogar',
    description:
      'Registrar al interesado, agendar la visita o tomar la solicitud por WhatsApp en inmobiliarias, consorcios, obras y servicios técnicos, con los datos necesarios.',
    intro:
      'Cada consulta pide datos distintos: la propiedad y el horario en una inmobiliaria, la unidad y el reclamo en un consorcio, la falla y la zona en un servicio técnico. Conectado a tu sistema, Atende registra al interesado o la solicitud y agenda la visita; esa conexión se arma a pedido para tu negocio, y sin ella reúne los datos y tu equipo confirma. Seguí por [concesionarias e inmobiliarias](/casos-de-uso/concesionarias-e-inmobiliarias) o, si lo tuyo son las visitas, por [turnos y reservas](/servicios/turnos-whatsapp).',
  },
  {
    slug: 'comercio',
    name: 'Comercio y distribución',
    description:
      'Consultar stock y registrar el pedido por WhatsApp en tiendas online, ropa, ferreterías, mueblerías y mayoristas: qué conectar y cómo resolver retiro y envío.',
    intro:
      'Primero preguntan si hay y a cuánto; después llega la lista con cantidades, presentación y retiro o envío. Conectado a tu stock y tu lista de precios, Atende consulta disponibilidad y registra el pedido; esa conexión se arma a pedido para tu negocio, y sin ella arma la solicitud para que ventas la confirme. Empezá por [toma de pedidos por WhatsApp para distribuidores](/blog/toma-de-pedidos-por-whatsapp-para-distribuidores), o mirá [comercios y distribuidoras](/casos-de-uso/comercios-y-distribuidoras) y [pedidos y ventas por WhatsApp](/servicios/ventas-whatsapp).',
  },
  {
    slug: 'gastronomia-y-turismo',
    name: 'Gastronomía y turismo',
    description:
      'Tomar la reserva por WhatsApp en restaurantes, hoteles, viajes y eventos. Conectado a tu sistema queda firme en el chat; sin conexión, tu equipo la confirma.',
    intro:
      'Las consultas llegan con el salón lleno o la recepción ocupada: mesa para el sábado, fechas de una habitación, una fiesta en junio. Conectado a tu sistema de reservas, Atende toma la mesa o la habitación, y esa conexión se arma a pedido para tu negocio; los grupos grandes, las señas y los pedidos especiales siguen con tu equipo. Más en [restaurantes y hoteles](/casos-de-uso/restaurantes-y-hoteles) y en [turnos y reservas](/servicios/turnos-whatsapp).',
  },
  {
    slug: 'educacion',
    name: 'Educación',
    description:
      'Tomar la consulta de inscripción por WhatsApp en academias y cursos: responder sobre cursada y cupos, juntar los datos y dejarla lista para admisiones.',
    intro:
      'Cada vez que abre una comisión se repite lo mismo: qué días hay, si queda lugar, cómo es la prueba de nivel. Con lo que le cargaste, el asistente [responde sobre la cursada](/servicios/atencion-automatica-whatsapp), junta curso, nivel declarado y horario, y admisiones confirma. Conectado a tu sistema, consulta las comisiones con lugar y anota al interesado; esa conexión se arma a pedido para tu institución, y [turnos y reservas](/servicios/turnos-whatsapp) explica esa lógica.',
  },
  {
    slug: 'servicios-profesionales',
    name: 'Servicios profesionales',
    description:
      'Calificar la consulta y registrarla por WhatsApp en estudios contables, jurídicos y productores de seguros, con criterios claros para que siga un profesional.',
    intro:
      'Al estudio entran mezclados el cliente de siempre, la consulta nueva y el pedido con fecha. Conectado a tu CRM, Atende separa cada consulta por tema y urgencia y la registra para el profesional; esa conexión se arma a pedido para tu estudio, y sin ella reúne los datos y tu equipo la toma. Se configura para no asesorar: eso queda en tu estudio, como contamos en [servicios profesionales](/casos-de-uso/servicios-profesionales).',
  },
  {
    slug: 'industria-y-logistica',
    name: 'Industria y logística',
    description:
      'Armar el pedido de cotización por WhatsApp en fábricas y logística: qué datos de producción, carga o entrega juntar para que el equipo técnico pueda avanzar.',
    intro:
      'Un pedido técnico o un flete no se cotiza sin datos: pieza y revisión de plano en una fábrica; origen, destino, bultos y peso en logística. Sin conexión, el asistente los junta en el chat y tu equipo cotiza; conectado a tu sistema, Atende registra el pedido, y esa conexión se arma a pedido para tu negocio. El recorrido está en [pedidos y ventas por WhatsApp](/servicios/ventas-whatsapp) y en [comercios y distribuidoras](/casos-de-uso/comercios-y-distribuidoras).',
  },
] as const;

export type BlogTopicSlug = (typeof blogTopics)[number]['slug'];
export const buyerLinkByTopic: Record<BlogTopicSlug, { href: string; label: string }> = {
  'bot-de-whatsapp': { href: '/servicios', label: 'Ver qué tareas puede terminar Atende' },
  'recordatorio-de-turnos': { href: buildDemoLink('recordatorios'), label: 'Pedí una demo de recordatorios' },
  guias: { href: '/precios#calculadora', label: 'Estimar las respuestas de mi negocio' },
  alternativas: { href: '/precios', label: 'Comparar los planes de Atende' },
  automotor: { href: '/casos-de-uso/concesionarias-e-inmobiliarias#demo', label: 'Ver cómo la demo calcula cuotas y registra al interesado' },
  salud: { href: buildDemoLink('clinicas-y-consultorios'), label: 'Pedir una demo de turnos para mi consultorio' },
  'belleza-y-bienestar': { href: buildDemoLink('peluquerias-y-estetica'), label: 'Pedir una demo para mi agenda de turnos' },
  'inmuebles-y-hogar': { href: '/servicios/turnos-whatsapp', label: 'Ver cómo se coordina una visita con la agenda conectada' },
  comercio: { href: buildDemoLink('comercios-y-distribuidoras'), label: 'Pedir una demo de stock y pedidos' },
  'gastronomia-y-turismo': { href: buildDemoLink('restaurantes-y-hoteles'), label: 'Pedir una demo de reservas por WhatsApp' },
  educacion: { href: '/servicios/turnos-whatsapp', label: 'Ver qué requiere reservar una clase' },
  'servicios-profesionales': { href: buildDemoLink('servicios-profesionales'), label: 'Pedir una demo para registrar consultas de mi estudio' },
  'industria-y-logistica': { href: '/servicios/ventas-whatsapp', label: 'Ver qué conectar para cotizar y registrar un pedido' },
};
export function getBlogTopic(slug: string) {
  return blogTopics.find((topic) => topic.slug === slug);
}
// Topics with a matching /casos-de-uso page. The rest have no rubro to link to.
export const rubroByTopic: Partial<Record<BlogTopicSlug, string>> = {
  automotor: 'concesionarias-e-inmobiliarias',
  salud: 'clinicas-y-consultorios',
  'belleza-y-bienestar': 'peluquerias-y-estetica',
  'inmuebles-y-hogar': 'concesionarias-e-inmobiliarias',
  comercio: 'comercios-y-distribuidoras',
  'gastronomia-y-turismo': 'restaurantes-y-hoteles',
  'servicios-profesionales': 'servicios-profesionales',
  // industria-y-logistica has no matching rubro: its sales path is
  // /servicios/ventas-whatsapp. A post can still set `rubro` in front matter.
};
export const blogPage = {
  path: '/blog' as const,
  title: 'Bot de WhatsApp: guías para turnos, pedidos y presupuestos',
  description:
    'Cómo hacer que WhatsApp reserve turnos, registre pedidos y cotice en tu negocio: qué hay que conectar, cuánto cuesta y con qué compararlo. Guías por rubro.',
};
export const editorialPage = {
  path: '/blog/editorial' as const,
  title: 'Cómo elaboramos las guías y comparativas de Atende',
  description:
    'Quién publica el blog de Atende, cómo escribimos las guías con ayuda de IA y revisión del equipo, cómo comparamos herramientas y cómo avisarnos de un error.',
  updated: '2026-11-06',
};
