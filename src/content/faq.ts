export type FaqItem = {
  q: string;
  a: string;
};

// The home answers the questions that come up before signup or a demo. The long list
// lives in /preguntas-frecuentes.
export const faq: FaqItem[] = [
  {
    q: '¿Qué tareas de atención al público puedo delegar en Atende?',
    a: 'Pensá en lo que hacés en la computadora mientras hablás con un cliente. Si consultás una planilla de precios y anotás a los interesados, podés conectar Google Sheets y darle permiso para registrar cada consulta. Si usás otro sistema, revisamos qué permite y armamos la integración a pedido. Tu equipo supervisa la conversación y puede intervenir.',
  },
  {
    q: '¿Qué puedo probar gratis?',
    a: 'Creá tu espacio y escribile al asistente como si fueras un cliente. Podés ajustar sus respuestas antes de elegir un plan o conectar WhatsApp. En el chat de prueba puede consultar tu planilla, pero no agrega filas ni reserva turnos.',
  },
  {
    q: '¿Tengo que cambiar de número?',
    a: 'Podés vincular el WhatsApp de tu negocio con un QR desde otra pantalla o con un código desde el mismo celular. En espacios habilitados también está «Conectar con Meta» para usar la API oficial. Consultanos por tu número antes de contratar.',
  },
  {
    q: '¿Cómo hace Atende para reservar un turno o tomar un pedido?',
    a: 'Activá Turnos y cargá servicios y horarios para que Atende reserve en la agenda de tu espacio. Para registrar pedidos, conectá tu planilla de Google Sheets y dale permiso para anotar. Si usás otro sistema, vemos cómo conectarlo a pedido.',
  },
  {
    q: '¿Qué hace Atende sin conectar mi sistema?',
    a: 'Responde mensajes de texto y notas de voz a cualquier hora, mientras el servicio y tu WhatsApp estén conectados. Manda fotos y videos de tu biblioteca, recuerda datos del contacto y le pasa la conversación a una persona cuando hace falta. Tu equipo también puede programar mensajes para cada día, semana o mes.',
  },
  {
    q: '¿Y si quiero contestar yo?',
    a: 'Tocá «Atender yo» en el chat. El asistente queda en pausa y tu equipo puede seguir la conversación. Cuando quieras que vuelva a responder, elegí «Devolver al asistente».',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Los planes están publicados en la página de precios y los ves sin crear una cuenta. Las integraciones a medida se cotizan aparte. Si usás la API oficial, Meta te cobra sus mensajes por separado.',
  },
];
