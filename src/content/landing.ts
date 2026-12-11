// One action, conversation and confirmed result per example.
export const landing = {
  hero: {
    titleLead: 'Tu WhatsApp',
    titleRest: 'Vos seguís trabajando.',
    actionDurationMs: 9000,
    pause: 'Pausar los ejemplos',
    play: 'Reproducir los ejemplos',
    description:
      'Conectado a tu agenda o a tu sistema, Atende confirma turnos y pedidos en el chat. Tu equipo supervisa desde la bandeja compartida.',
    start: {
      label: 'Contanos de tu negocio',
      placeholder: 'Ej. Doy turnos en mi peluquería',
      submit: 'Armar mi asistente',
      note: 'Probá gratis en el panel, sin conectar WhatsApp.',
      demoLink: 'Pedí una demo',
      pricingLink: 'Ver precios',
    },
    scenes: [
      {
        tab: 'Turnos',
        action: 'reserva el turno.',
        source: 'turnos-whatsapp',
        contact: 'Lucía',
        time: '23:47',
        messages: [
          '¿Tenés turno para corte el jueves a la tarde?',
          'Tengo a las 16:00 o a las 17:30. ¿Cuál te queda mejor?',
          'A las 16, por favor',
          'Listo, te reservé el jueves a las 16:00.',
        ],
        connection: 'Conectado a tu agenda',
        done: { label: 'Turno reservado', detail: 'Jueves 16:00 · Corte de pelo' },
      },
      {
        tab: 'Pedidos',
        action: 'toma el pedido.',
        source: 'ventas-whatsapp',
        contact: 'Martín',
        time: '08:12',
        messages: [
          '¿Te quedan remeras negras en talle M?',
          'Sí, hay stock. ¿Cuántas querés?',
          'Dos, paso mañana',
          'Listo, anoté dos remeras negras talle M para retirar mañana.',
        ],
        connection: 'Conectado a tu planilla de pedidos',
        done: { label: 'Pedido registrado', detail: '2 remeras · Retiro en el local' },
      },
      {
        tab: 'Reservas',
        action: 'reserva la mesa.',
        source: 'restaurantes-y-hoteles',
        contact: 'Paula',
        time: '15:32',
        messages: [
          '¿Hay mesa para cuatro el viernes a las 21?',
          'Sí, ¿preferís adentro o en el patio?',
          'En el patio, a nombre de Paula',
          'Listo, Paula. Te reservé una mesa en el patio a las 21.',
        ],
        connection: 'Conectado a tu sistema de reservas',
        done: { label: 'Mesa reservada', detail: 'Viernes 21:00 · 4 personas' },
      },
    ],
  },
  showcase: {
    titleLead: '¿Qué puede hacer Atende',
    titleRest: 'en tu negocio?',
    tablistLabel: 'Elegí tu rubro',
    pause: 'Pausar',
    play: 'Reproducir',
    items: [
      {
        slug: 'clinicas-y-consultorios',
        short: 'Clínicas',
        name: 'Clínicas y consultorios',
        message: '¿Me pasás el turno del martes al jueves, a la misma hora?',
        reply: 'Listo, pasé tu turno al jueves a las 10:30. El del martes quedó liberado.',
        result: 'Turno reprogramado',
        connection: 'Conectado a tu agenda',
      },
      {
        slug: 'peluquerias-y-estetica',
        short: 'Peluquerías',
        name: 'Peluquerías y estética',
        message: 'Si sigue libre el sábado a las 10, reservame para color.',
        reply: 'Listo, te reservé el sábado a las 10:00 para color.',
        result: 'Turno reservado',
        connection: 'Conectado a tu agenda',
      },
      {
        slug: 'restaurantes-y-hoteles',
        short: 'Restaurantes',
        name: 'Restaurantes y hoteles',
        message: 'Mesa para seis el viernes a las 21, a nombre de Paula',
        reply: 'Listo, Paula. Te reservé una mesa para seis el viernes a las 21:00.',
        result: 'Reserva tomada',
        connection: 'Conectado a tu sistema de reservas',
      },
      {
        slug: 'comercios-y-distribuidoras',
        short: 'Comercios',
        name: 'Comercios y distribuidoras',
        message: 'Si hay stock, anotame 20 cajas de yerba para retirar mañana.',
        reply: 'Hay stock. Registré las 20 cajas para retirar mañana.',
        result: 'Pedido registrado',
        connection: 'Conectado a tu planilla de stock y pedidos',
      },
      {
        slug: 'concesionarias-e-inmobiliarias',
        short: 'Concesionarias',
        name: 'Concesionarias e inmobiliarias',
        message: 'Me interesa la 110 roja en 12 cuotas. ¿Me anotás para que me llamen?',
        reply: 'Listo, registré tu consulta por la 110 roja en 12 cuotas y tu pedido de llamado.',
        result: 'Interesado registrado',
        connection: 'Conectado a tu planilla de ventas',
      },
      {
        slug: 'servicios-profesionales',
        short: 'Profesionales',
        name: 'Servicios profesionales',
        message: 'Necesito asesoramiento laboral por un despido. ¿Me pueden llamar hoy?',
        reply: 'Listo, registré tu consulta laboral con pedido de llamado para hoy.',
        result: 'Consulta calificada y registrada',
        connection: 'Conectado a tu CRM',
      },
    ],
    linkPrefix: 'Ver',
  },
  extras: {
    titleLead: 'Del audio al pedido.',
    titleRest: 'Del pedido al aviso de retiro.',
    recurring: {
      title: 'Recordatorios y seguimientos',
      text: 'Elegís el mensaje, los contactos y la frecuencia. Si usás la API oficial, Meta tiene que aprobar la plantilla.',
      rule: 'Cada mes · día 1 · 10:00',
      audience: 'Etiqueta: Clientes',
      sample: 'Hola Sofi, ¿te reservo el turno de este mes?',
    },
    ready: {
      title: 'Avisos de pedido listo',
      text: 'Tu sistema avisa y Atende manda el WhatsApp. Lo conectamos a pedido, para tu negocio.',
      source: 'Tu sistema',
      event: 'pedido listo',
      sample: 'Hola Martín, tu pedido ya está listo. Podés pasar a retirarlo.',
    },
    voice: {
      title: 'Notas de voz',
      text: 'Con el asistente activo, Atende usa la transcripción del audio para responder.',
      length: '0:14',
      sample: '¿Querés las dos remeras para retirar o te las enviamos?',
    },
  },
  control: {
    titleLead: 'Cuando hace falta una persona,',
    titleRest: 'tu equipo sigue el chat.',
    description:
      'En la bandeja compartida ves qué pidió el cliente y qué le confirmó Atende. Podés seguir desde ahí, sin pedirle que repita nada.',
    points: [
      {
        title: 'Atender yo',
        text: 'Tocá «Atender yo» para pausar al asistente en ese chat.',
      },
      {
        title: 'Devolver al asistente',
        text: 'Cuando terminás, podés dejar que el asistente vuelva a responder.',
      },
    ],
  },
  // The inbox scene of the control section (ProductPreview).
  preview: {
    label:
      'La bandeja de Atende: un cliente pide hablar con una persona, la conversación queda en Necesita atención y responde el equipo.',
    nav: ['Bandeja', 'Biblioteca', 'Equipo', 'Asistente'],
    search: 'Buscar contacto o teléfono',
    contact: 'Martín R.',
    status: 'Necesita atención',
    statusNote: 'El asistente no responde en este chat',
    teamLabel: 'Equipo',
    inbox: [
      { name: 'Lucía M.', line: 'Esperando usuario', active: false },
      { name: 'Martín R.', line: 'Necesita atención', active: true },
      { name: 'Sofía P.', line: 'En conversación', active: false },
    ],
    messages: [
      { from: 'them', text: 'Necesito precio por 40 cajas. ¿Puedo hablar con alguien?' },
      { from: 'us', text: 'Sí, te paso con una persona del equipo.' },
      { from: 'team', text: 'Hola Martín, soy Caro. Ya te armo el precio por las 40.' },
    ],
  },
  start: {
    titleLead: 'Primero probalo.',
    titleRest: 'Después conectá WhatsApp.',
    steps: [
      {
        title: 'Contá cómo trabajás',
        text: 'Creá tu espacio y contale a Atende qué vendés, cuándo atendés y qué consultas le pasás a tu equipo.',
      },
      {
        title: 'Escribí como un cliente',
        text: 'Probá gratis con una pregunta que recibís a diario. Ajustá la respuesta en el panel antes de elegir un plan.',
      },
      {
        title: 'Prepará la primera tarea',
        text: 'Configurá Turnos o conectá tu planilla. Para atender clientes, revisá la conexión de tu número y elegí un plan con IA.',
      },
    ],
  },
  // A quiet row of links under the steps: where to read more.
  links: {
    title: 'Más sobre Atende',
    items: [
      { href: '/servicios/turnos-whatsapp', label: 'Turnos y reservas' },
      { href: '/servicios/ventas-whatsapp', label: 'Pedidos y ventas' },
      { href: '/servicios/atencion-automatica-whatsapp', label: 'Atención automática' },
      { href: '/precios', label: 'Precios' },
      { href: '/integraciones', label: 'Integraciones' },
      { href: '/blog/bot-de-whatsapp', label: 'Qué es un bot de WhatsApp' },
      { href: '/blog/recordatorios-de-turnos-por-whatsapp', label: 'Recordatorios de turnos' },
      { href: '/blog/cuanto-cuesta-automatizar-whatsapp', label: 'Cuánto cuesta automatizar WhatsApp' },
    ],
  },
  // Shared with the secondary pages: keep both blocks generic.
  faq: {
    title: 'Preguntas frecuentes',
    whatsappLead: '¿Te quedó una duda?',
    whatsappLink: 'Escribinos por WhatsApp',
    allLink: 'Ver todas las preguntas',
  },
  finalCta: {
    title: '¿Qué tarea te gustaría dejar en manos de Atende?',
    description:
      'Traé una consulta típica de tu negocio. En la demo vemos qué puede resolver Atende, dónde lo registra y cuándo interviene tu equipo.',
    primaryCta: 'Pedí una demo',
    secondaryCta: 'Escribinos por WhatsApp',
    reassurance: 'Pedir una demo no te obliga a contratar.',
  },
} as const;
