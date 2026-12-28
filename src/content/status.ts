// Canonical public status of what Atende does today. Used on the home,
// /que-es-atende, /integraciones and /llms.txt.
export type ActionStatus = 'included' | 'on-request';

export type ActionStatusRow = {
  action: string;
  status: ActionStatus;
  label: string;
};

export const actionStatus: ActionStatusRow[] = [
  { action: 'Reservar, reprogramar y cancelar turnos en Atende', status: 'included', label: 'Con Turnos activo, servicios y horarios configurados, y el asistente activo en WhatsApp' },
  { action: 'Enviar recordatorios de turnos por WhatsApp', status: 'included', label: 'Con Turnos en Atende y los avisos activos desde Contactos. Para citas confirmadas con teléfono. Con Meta, la plantilla requiere aprobación' },
  { action: 'Registrar pedidos en Google Sheets', status: 'included', label: 'Con el asistente activo y la planilla conectada con permiso para anotar' },
  { action: 'Responder mensajes de texto a cualquier hora', status: 'included', label: 'Incluido en los planes con IA' },
  { action: 'Responder una nota de voz desde su transcripción', status: 'included', label: 'Incluido con el asistente activo' },
  { action: 'Programar mensajes diarios, semanales o mensuales', status: 'included', label: 'Incluido. Tu equipo elige el texto y los destinatarios en Contactos, y quien responde BAJA deja de recibirlos' },
  { action: 'Programar mensajes a las filas de una planilla de Google Sheets que cumplen un filtro', status: 'included', label: 'Incluido, con la planilla conectada. Cada envío vuelve a leer las filas' },
  { action: 'Consultar una planilla de Google Sheets y, si lo permitís, anotar filas', status: 'included', label: 'Incluido en los planes con IA, con la planilla conectada desde el panel' },
  { action: 'Derivar a una persona y cerrar la conversación', status: 'included', label: 'Incluido en los planes con IA' },
  { action: 'Enviar fotos y videos de tu biblioteca', status: 'included', label: 'Incluido en los planes con IA' },
  { action: 'Recordar datos del contacto y del negocio', status: 'included', label: 'Incluido en los planes con IA' },
  { action: 'Reservar turnos en otro sistema de gestión', status: 'on-request', label: 'A pedido, si tu sistema permite conectar su agenda' },
  { action: 'Tomar reservas y consultar disponibilidad', status: 'on-request', label: 'A pedido, conectado a tu sistema' },
  { action: 'Registrar pedidos y consultar stock en tu sistema de gestión', status: 'on-request', label: 'A pedido, conectado a tu sistema' },
  { action: 'Cotizar y calcular financiación', status: 'on-request', label: 'A pedido, conectado a tu sistema' },
  { action: 'Registrar interesados en tu CRM', status: 'on-request', label: 'A pedido, conectado a tu sistema' },
  { action: 'Avisar por WhatsApp que un pedido está listo', status: 'on-request', label: 'A pedido, con un envío iniciado por tu sistema' },
];
