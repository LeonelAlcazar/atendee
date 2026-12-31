import { site } from './site';

// Canonical fact sheet. Keep it dense and plain: people and assistants quote it.
// The one definition, word for word everywhere: this page, the FAQ, llms.txt,
// /nosotros, the footer and off-site profiles.
export const definition =
  'Atende es un empleado de atención al público con IA por WhatsApp, hecho en Córdoba para PyMEs argentinas. Conversa con tus clientes y hace las tareas que harías en la computadora, como consultar stock, cotizar o registrar una consulta. Usa las herramientas que conectás, con tu permiso y bajo la supervisión de tu equipo. Armamos integraciones a pedido.';

// First sentence of the definition, for tight spaces such as the footer.
export const shortDefinition = definition.slice(0, definition.indexOf('.') + 1);

// Names an assistant can confuse with Atende. One list for every surface.
const namesakes = [
  'Atendium', 'Atendio', 'AtiendeApp', 'Atende.chat', 'Atende.io', 'Atendy', 'AtendenteAI', 'atende.ai',
];
const namesakeList = new Intl.ListFormat('es-AR', { type: 'disjunction' }).format(namesakes);
export const namesakeAnswer =
  `Atende (atende.com.ar) es el empleado de atención al público con IA por WhatsApp desarrollado en Córdoba, Argentina. Es un producto distinto de ${namesakeList}.`;

export const whatsappConnection =
  'En WhatsApp, dentro del panel de Atende, vinculá tu número con QR o código. En ambos casos, Atende figura como dispositivo vinculado. En los espacios habilitados también podés elegir «Conectar con Meta» para usar la API oficial. Consultanos por la disponibilidad para tu número.';

export const positioning =
  'Vos elegís qué herramientas conectar y qué puede hacer Atende en cada una. Cuando tiene que guardar algo, espera la confirmación del sistema antes de avisarle al cliente.';

export const facts: { label: string; text: string }[] = [
  {
    label: 'Qué podés delegar',
    text: 'Desde averiguar qué necesita un cliente hasta consultar tu catálogo y registrar la consulta en una planilla conectada.',
  },
  {
    label: 'Cómo le enseñás',
    text: 'Le contás cómo atendés, qué datos tiene que pedir y cuándo debe pasarle la conversación a una persona. Tu equipo puede intervenir desde la bandeja compartida.',
  },
  {
    label: 'Para quién',
    text: 'Negocios y PyMEs argentinas que atienden por WhatsApp.',
  },
  { label: 'Dónde se hace', text: 'Córdoba, Argentina.' },
  {
    label: 'Cómo se conecta',
    text: whatsappConnection,
  },
  { label: 'Qué recibe', text: 'Textos, notas de voz, fotos, videos, documentos y stickers de chats individuales.' },
  {
    label: 'Cuándo responde',
    text: 'A cualquier hora, mientras el servicio y tu WhatsApp estén conectados. No es una garantía de disponibilidad, y tampoco significa que haya alguien de tu equipo atendiendo.',
  },
  {
    label: 'Cómo se usa',
    text: 'Tus clientes siguen en WhatsApp y no instalan nada. Tu equipo entra desde el navegador, en la computadora o en el celu.',
  },
  {
    label: 'Contacto',
    text: `${site.email} · ${site.whatsapp.display}`,
  },
];

export const included: string[] = [
  'Responde mensajes de texto con lo que le contaste de tu negocio y con tus preguntas frecuentes.',
  'Probá gratis las respuestas en el panel antes de elegir un plan. El chat de prueba puede consultar planillas, sin agregar filas ni reservar turnos. Otras herramientas conectadas pueden realizar acciones reales.',
  'Cuando un cliente manda una nota de voz, usa la transcripción disponible para responder.',
  'Manda fotos y videos de tu biblioteca.',
  'Recuerda datos del contacto y del negocio.',
  'Deriva a una persona: avisa y deja la conversación marcada para tu equipo.',
  'Cierra la conversación cuando quedó resuelta.',
  'Tu equipo programa mensajes diarios, semanales o mensuales desde Contactos, también a las filas de una planilla de Google Sheets que cumplen un filtro. Quien responde BAJA deja de recibirlos hasta que responda ALTA.',
];

export const inbox =
  'Todo tu equipo trabaja sobre las mismas conversaciones. Asignás la consulta a un equipo o a una persona, ponés etiquetas y dejás notas que tu cliente no ve. Buscás por contacto o teléfono y filtrás por estado, etiqueta o responsable.';

export const connected: string[] = [
  'Consulta precios y stock en las planillas de Google Sheets que conectás desde el panel.',
  'Anota una consulta o un pedido en una fila nueva si le das permiso para escribir en esa planilla.',
  'Cotiza y calcula cuotas con las condiciones de financiación de tu sistema conectado.',
  'Registra al interesado en tu CRM mediante una integración a pedido.',
  'Reserva, reprograma o cancela turnos con la agenda de tu espacio configurada o con una agenda conectada.',
  'Consulta disponibilidad y toma reservas con una integración a tu sistema de reservas.',
  'Envía un aviso de retiro cuando tu sistema informa que el pedido está listo, con una integración a pedido.',
];

export const notDone: string[] = [
  'Los mensajes de grupos quedan fuera de la bandeja. En los chats individuales, una persona revisa el contenido de imágenes y documentos. El asistente solo recibe el texto que acompaña al archivo.',
  'El asistente responde cuando le escriben. Tu equipo puede programar mensajes recurrentes desde Contactos.',
  'Si trabajás con otro sistema de gestión, primero revisamos si permite conectarse y qué habría que armar a pedido.',
  'No lee todo el historial. Tiene en cuenta la conversación en curso y las notas que guardó.',
  'Contestar desde la bandeja no pausa al asistente. Para seguir vos, elegí «Atender yo».',
  'Las derivaciones se identifican en la bandeja por el estado Necesita atención. En Suscripción podés consultar el saldo de respuestas.',
  'No cobra pagos ni señas.',
  'No es para consultas clínicas: dejá escrito en Contexto del asistente que van a una persona.',
  'No funciona en Instagram, Messenger ni otros canales. Solo en WhatsApp.',
];

export const audiences: { slug: string; name: string; action: string }[] = [
  {
    slug: 'servicios-profesionales',
    name: 'Servicios profesionales',
    action: 'Identificar qué servicio necesita el cliente y registrar la consulta',
  },
  {
    slug: 'concesionarias-e-inmobiliarias',
    name: 'Concesionarias e inmobiliarias',
    action: 'Cotizar, calcular financiación, registrar al interesado y agendar la visita',
  },
  {
    slug: 'comercios-y-distribuidoras',
    name: 'Comercios y distribuidoras',
    action: 'Consultar stock y registrar el pedido',
  },
  {
    slug: 'clinicas-y-consultorios',
    name: 'Clínicas, consultorios y veterinarias',
    action: 'Reservar o reprogramar el turno',
  },
  {
    slug: 'peluquerias-y-estetica',
    name: 'Peluquerías, estética y gimnasios',
    action: 'Reservar el lugar en la agenda',
  },
  {
    slug: 'restaurantes-y-hoteles',
    name: 'Restaurantes y hoteles',
    action: 'Tomar la reserva',
  },
];

export const nextLinks: { href: string; title: string; text: string }[] = [
  {
    href: '/servicios',
    title: 'Soluciones',
    text: 'Atención al cliente, ventas, pedidos y reservas.',
  },
  {
    href: '/integraciones',
    title: 'Integraciones',
    text: 'Cómo conectar Google Sheets, configurar Turnos o pedir una integración con tu sistema.',
  },
  {
    href: '/casos-de-uso',
    title: 'Por rubro',
    text: 'Qué tarea termina Atende en cada tipo de negocio.',
  },
  {
    href: '/precios',
    title: 'Precios',
    text: 'Cómo se cobra, qué es un crédito y qué pasa si se terminan.',
  },
  {
    href: '/preguntas-frecuentes',
    title: 'Preguntas frecuentes',
    text: 'Tu número, cómo se conecta, los límites y cómo frenás al asistente.',
  },
  {
    href: '/nosotros',
    title: 'Nosotros',
    text: 'Quién hace Atende y cómo contactarnos.',
  },
];
