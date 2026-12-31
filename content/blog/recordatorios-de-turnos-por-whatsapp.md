---
title: 'Cómo enviar recordatorios de turnos por WhatsApp desde tu agenda'
seoTitle: 'Cómo enviar recordatorios de turnos por WhatsApp desde tu agenda'
description: >-
  Activá los recordatorios de turnos por WhatsApp en Atende. Mirá cuándo sale el aviso, qué recibe tu cliente y cómo cambiar la cita desde el chat.
summary: >-
  Si llevás la agenda en Atende, entrá en Contactos → Mensajes recurrentes y
  elegí «Activar recordatorios». Atende revisa los turnos confirmados con teléfono
  y programa el aviso unas 24 horas antes, entre las 9 y las 20 h locales.
  Tu equipo puede pausar los envíos. Si usás otra agenda compatible, la conexión
  se arma a pedido. Para Google Sheets, podés programar una regla que lea las filas
  de tu planilla.
salesIntro:
  - "Atende avisa por WhatsApp desde tu agenda."
  - "Tu equipo sigue las respuestas."
publishedAt: '2026-11-06'
updatedAt: '2026-12-31'
category: recordatorio-de-turnos
tags:
  - recordatorios
  - turnos
  - ausentismo
  - consentimiento
  - WhatsApp
related:
  - mensajes-de-recordatorio-de-turnos
  - cuando-enviar-recordatorio-de-turnos
  - reprogramar-turnos-desde-el-recordatorio
  - evitar-recordatorios-de-turnos-duplicados
faq:
  - q: ¿Puedo cambiar el texto o elegir la hora de cada aviso?
    a: >-
      La opción Recordatorios de turnos usa un texto y una franja horaria
      definidos por Atende. Podés activarla o pausarla. Para un aviso semanal
      a una clase, por ejemplo, podés crear otro mensaje recurrente y elegir
      el texto, los destinatarios y el horario.
  - q: ¿Qué pasa si el cliente cancela después de recibir el mensaje?
    a: >-
      Si el asistente está activo y puede cancelar en tu agenda, libera el
      horario y confirma el cambio en el chat cuando queda guardado.
      Si hace falta que intervenga recepción, tu equipo revisa la solicitud.
      El mensaje que ya recibió el cliente queda en la conversación.
  - q: ¿Hace falta una plantilla de WhatsApp para enviar el recordatorio?
    a: >-
      Si tu espacio usa la API oficial de Meta, los recordatorios de Atende
      requieren una plantilla aprobada. Podés verificar el estado en Mensajes
      recurrentes. La aprobación depende de Meta.
  - q: ¿Pueden restringir mi número por mandar recordatorios?
    a: >-
      Sí. WhatsApp puede limitar una cuenta que recibe quejas o manda mensajes
      sin permiso. Escribile solo a quien aceptó recibir los avisos y respetá
      los pedidos de baja.
  - q: ¿Qué datos conviene evitar en un recordatorio de un consultorio?
    a: >-
      Evitá incluir diagnósticos, tratamientos o el motivo de la consulta.
      El aviso de Turnos incluye el día y la hora. Derivá las consultas
      clínicas a una persona del equipo.
sources:
  - title: 'WhatsApp Business: Política de mensajes'
    url: 'https://whatsappbusiness.com/es-la/policy/'
    checkedAt: '2026-12-28'
  - title: 'Meta for Developers: categorización de plantillas'
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization'
    checkedAt: '2026-12-28'
  - title: 'Meta for Developers: obtener el consentimiento para WhatsApp'
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in'
    checkedAt: '2026-12-28'
  - title: 'Meta for Developers: precios de la Plataforma de WhatsApp Business'
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing'
    checkedAt: '2026-12-28'
  - title: 'Ley 25.326 de Protección de los Datos Personales (texto actualizado)'
    url: 'https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion'
    checkedAt: '2026-12-28'
---

El martes a la mañana, una clienta recibe por WhatsApp el recordatorio de su turno del miércoles. Pide pasarlo al viernes. Con Turnos configurado en Atende y el asistente activo, puede elegir un horario libre en ese mismo chat. Cuando la agenda guarda el cambio, recepción ya puede ofrecerle el miércoles a otra persona.

Si querés probar el texto antes de automatizar, [armá un recordatorio de turno gratis](/recordatorios-de-turnos-whatsapp). Podés copiar el aviso y mandarlo a mano o empezar a configurar tu espacio en Atende.

## Cómo activar los recordatorios en Atende

1. **Revisá tu agenda en Turnos.** Comprobá que las citas estén confirmadas y tengan el teléfono correcto. Antes de activar los envíos, verificá que las personas hayan aceptado recibir los avisos de tu negocio.
2. **Entrá en Contactos → Mensajes recurrentes.** Buscá «Recordatorios de turnos» y elegí «Activar recordatorios». Atende toma las citas de tu agenda, sin que tengas que armar una lista cada día.
3. **Revisá el estado.** Si usás la API oficial de Meta, esperá a que apruebe la plantilla. Mantené WhatsApp conectado. Desde Mensajes recurrentes podés consultar los envíos y pausar los avisos.

Si tu sistema ya manda un mensaje por la misma cita, elegí cuál de los dos vas a dejar activo. Así [evitás que lleguen dos recordatorios](/blog/evitar-recordatorios-de-turnos-duplicados).

## Cuándo sale el aviso

Atende programa el recordatorio unas 24 horas antes, entre las 9 y las 20 h de la zona horaria del turno. El horario de salida puede variar. Por ejemplo, si el turno es el miércoles a las 8, el aviso se programa para el martes a partir de las 9. Para una cita el miércoles a las 16, se programa cerca de las 16 del martes.

Antes del envío, Atende vuelve a verificar la fecha, la hora y el teléfono. Si la cita se canceló o cambió, descarta el aviso del horario anterior. Si anotaste el turno después del momento previsto para avisar, revisá con tu equipo si hace falta escribirle a la persona.

## Qué recibe tu cliente y cómo cambia el turno

Ejemplo ilustrativo. Una peluquería usa la agenda de Atende. La clienta tiene un turno para el miércoles 6 de enero y recibe el texto de Recordatorios de turnos con la fecha y la hora de su cita.

> Hola, te recordamos tu turno del 06/01 a las 10:30. Si necesitás cambiarlo, escribinos por acá.

**Clienta** — No llego, ¿tenés algo el viernes?

**Asistente** — Tengo el viernes a las 9 o a las 12:15. ¿Cuál te queda mejor?

**Clienta** — A las 12:15.

**Asistente** — Listo, pasé tu turno al viernes 08/01 a las 12:15. El del miércoles quedó libre.

El asistente confirma el cambio recién cuando la agenda lo acepta. Si el cliente responde «sí, voy», esa respuesta queda en el chat. El turno ya estaba reservado y la agenda de Atende no registra si la persona finalmente asistió. Para medir las faltas, tu equipo puede [llevar un registro de asistencia](/blog/medir-ausentismo-con-recordatorios-de-turnos).

## Por qué puede faltar un recordatorio

| Qué revisar | Qué puede haber pasado |
| --- | --- |
| La cita | Falta un teléfono válido, hay una modificación pendiente o Atende no pudo verificar el horario. |
| La conversación | Los chats restringidos o en estado Necesita atención quedan fuera del envío. |
| Las preferencias del contacto | Si respondió BAJA a un mensaje recurrente, deja de recibirlos hasta que responda ALTA. |
| Otros avisos al mismo número | Si varias citas comparten teléfono, los límites de envío y los avisos recientes pueden impedir que salga otro mensaje. |
| La conexión | Revisá si WhatsApp está conectado, si los recordatorios siguen activos y, con Meta, si la plantilla ya está aprobada. |

## Si usás otra agenda o una planilla

**Otra agenda.** Si tu sistema puede iniciar el aviso, evaluamos [la conexión a pedido](/integraciones). Para [reprogramar desde WhatsApp](/blog/reprogramar-turnos-desde-el-recordatorio) también tiene que permitir consultar horarios y guardar cambios. Sin esa conexión, el asistente recoge el pedido y tu equipo confirma la nueva fecha.

**Google Sheets.** Con una planilla conectada, podés programar una regla que vuelva a leer las filas cada mañana y seleccione las citas del día siguiente. Si alguien mueve el turno, actualizá la fila antes del próximo envío. Mirá [cómo preparar la planilla y el filtro](/blog/recordatorio-de-turnos-desde-una-planilla).

**Envío manual.** Si preferís escribirle a cada persona, elegí [un mensaje para copiar y adaptar](/blog/mensajes-de-recordatorio-de-turnos) y decidí [con cuánta anticipación mandarlo](/blog/cuando-enviar-recordatorio-de-turnos).

## Cómo pedir permiso y cuidar la privacidad

Al reservar, podés preguntar «¿Querés que te mandemos un recordatorio por WhatsApp desde Peluquería del Parque el día anterior al turno?». Dejá constancia de la respuesta y respetá cualquier pedido de baja. Así la persona sabe quién va a escribirle y para qué, como indica la [guía de consentimiento de Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in).

En un consultorio, pensá en lo que se ve en la pantalla bloqueada del teléfono. La [Ley 25.326](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion) considera sensibles los datos de salud. Mantené el aviso en lo administrativo y pasá las preguntas clínicas a una persona. Acá tenés [ejemplos para consultorios odontológicos](/blog/recordatorio-de-turnos-odontologicos).

En la API oficial, fuera de las 24 horas desde el último mensaje del contacto, la [política de WhatsApp](https://whatsappbusiness.com/es-la/policy/) exige una plantilla aprobada. Ese plazo se cuenta desde el mensaje del cliente. La anticipación del recordatorio se calcula desde la cita. Si preparás tu propia plantilla, evitá mezclar el aviso con una promoción. Meta determina [la categoría](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization) y [el costo según el destino y el tipo de mensaje](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).
