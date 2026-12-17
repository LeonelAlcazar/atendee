import type { ChatMessage } from './servicios';
import { pages } from './pages';

export const campaigns = {
  odontologia: {
    page: pages.dental,
    audience: 'Centros odontológicos',
    title: 'Reservá turnos por WhatsApp',
    accent: 'para cada odontólogo.',
    intro: 'Conectá tu agenda. Atende busca horarios libres y confirma el turno en el chat. Recepción supervisa los cambios.',
    cta: 'Pedí una demo para tu clínica',
    demoTitle: 'Reservá turnos para tu clínica dental.',
    request: 'Quiero ver cómo reservar turnos por WhatsApp con la agenda de cada odontólogo.',
    messages: [
      { from: 'them', text: '¿Hay lugar para un control con la odontóloga que me atendió el mes pasado?' },
      { from: 'us', text: 'La Dra. Pérez tiene libre el jueves a las 16 o a las 17.30. ¿Cuál te queda mejor?' },
      { from: 'them', text: 'A las 16, por favor.' },
      { from: 'us', text: 'Listo, te reservé el jueves a las 16 con la Dra. Pérez.' },
    ] satisfies ChatMessage[],
    result: { label: 'Turno reservado', detail: 'Jueves, 16 h · Dra. Pérez' },
    steps: [
      ['Una agenda por profesional', 'Configurá en Turnos los días, horarios y servicios de cada odontólogo. El equipo puede atender desde un solo WhatsApp.'],
      ['El paciente elige en el chat', 'Atende ofrece horarios disponibles. Cuando la persona elige, guarda el turno y recién ahí lo confirma.'],
      ['Recepción sigue cada cambio', 'Si el paciente necesita reprogramar, Atende busca otro horario con el mismo profesional. Las consultas clínicas pasan al equipo.'],
    ],
    faq: [
      { q: '¿El paciente tiene que entrar a un portal?', a: 'Puede elegir el horario y recibir la confirmación dentro de WhatsApp, sin crear una cuenta en otro sitio.' },
      { q: '¿Qué pasa si ya usamos otra agenda?', a: 'Podés configurar Turnos en Atende o consultar por la conexión con tu sistema. Hasta que esté lista, el asistente toma el pedido y recepción confirma.' },
      { q: '¿Puedo probar una reserva en el chat de prueba?', a: 'El chat de prueba no modifica la agenda. En la demo vemos cómo se configura el circuito para reservar desde WhatsApp.' },
    ],
  },
  'estudios-contables': {
    page: pages.accounting,
    audience: 'Estudios contables',
    title: 'Pedí los comprobantes de cada mes',
    accent: 'por WhatsApp.',
    intro: 'Conectá Google Sheets y programá el pedido para quienes tienen documentación pendiente. Tu equipo revisa los archivos y controla cada respuesta.',
    cta: 'Pedí una demo para tu estudio',
    demoTitle: 'Programá el pedido mensual de comprobantes.',
    request: 'Quiero programar pedidos de comprobantes por WhatsApp según los pendientes de mi planilla.',
    messages: [
      { from: 'us', text: 'Hola, ¿nos mandás los comprobantes de compras y ventas de noviembre para el cierre?' },
      { from: 'them', text: 'Ya mandé los de ventas. Los de compras los paso el viernes.' },
      { from: 'us', text: 'Anoté que los de compras quedan para el viernes. El equipo va a revisar los de ventas.' },
    ] satisfies ChatMessage[],
    result: { label: 'Nota guardada para el equipo', detail: 'Compras de noviembre · Entrega prevista para el viernes' },
    steps: [
      ['Elegí a quién escribirle', 'Conectá la planilla de tu estudio y filtrá las filas que tengan documentación pendiente. Revisá los destinatarios antes de activar el envío.'],
      ['Programá el pedido', 'Elegí el día y la hora. Podés incluir el nombre del cliente y el mes anterior. En cada envío, Atende vuelve a consultar la planilla.'],
      ['Revisá lo que llegó', 'El asistente puede anotar lo que informa cada cliente. Tu equipo abre los archivos en la bandeja, comprueba la entrega y actualiza la planilla.'],
    ],
    faq: [
      { q: '¿Necesito una planilla para empezar?', a: 'También podés elegir contactos o agruparlos por etiqueta. Con Google Sheets conectado, podés usar el estado de cada fila para decidir a quién escribirle.' },
      { q: '¿Atende marca los comprobantes como revisados?', a: 'La revisión queda a cargo de tu estudio. Recibir un archivo no cambia el estado en la planilla. Cuando tu equipo actualiza la fila, el próximo envío vuelve a evaluar el filtro.' },
      { q: '¿Cómo se aprueba el mensaje?', a: 'Con la conexión oficial de WhatsApp, tu equipo prepara la plantilla y Meta tiene que aprobarla antes de que pueda enviarse. Meta cobra los envíos según sus condiciones.' },
    ],
  },
};
export type Campaign = keyof typeof campaigns;
