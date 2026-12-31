// Inputs are calendar days, independent of the browser's local time zone.
const dateFormat = new Intl.DateTimeFormat('es-AR', {
  timeZone: 'UTC',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

export function messageFields(template: string) {
  // Names are optional. Leave them for WhatsApp so the page never asks for a recipient.
  return [...new Set(Array.from(template.matchAll(/\[([^\]]+)\]/g), match => match[1]))]
    .filter(field => field !== 'nombre');
}

export function messageFieldType(field: string) {
  if (field.includes('fecha')) return 'date';
  if (field.startsWith('hora') || field === 'otra hora') return 'time';
  return 'text';
}

export function appointmentMessage(template: string, values: Record<string, string>) {
  const filled = messageFields(template).some(field => values[field]?.trim());
  const greeting = filled ? template.replace('Hola, [nombre].', 'Hola.') : template;
  return greeting.replace(/\[([^\]]+)\]/g, (placeholder, field: string) => {
    const value = values[field]?.trim();
    if (!value || field === 'nombre') return placeholder;
    if (messageFieldType(field) !== 'date') return value;
    const date = new Date(value + 'T00:00:00Z');
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value)
      return placeholder;
    return dateFormat.format(date).replace(',', '');
  });
}
