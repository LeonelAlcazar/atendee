---
title: 'Cómo recordar turnos odontológicos por WhatsApp sin mencionar el tratamiento'
seoTitle: 'Recordatorio de turno odontológico por WhatsApp con ejemplo'
description: 'Copiá un mensaje para recordar la cita sin mencionar el tratamiento. Mirá cómo activar los avisos en Turnos y qué revisar si dos pacientes comparten teléfono.'
summary: 'Para recordar un turno odontológico por WhatsApp, identificá al consultorio, indicá día, hora y sede y preguntá si la persona puede venir. Dejá el motivo de consulta fuera del aviso. Si el número se usa para varios turnos de la familia, identificá la cita por su horario antes de cambiarla.'
salesIntro:
  - 'Recordá la cita por WhatsApp con la agenda de Turnos de Atende. El aviso incluye el día y la hora.'
  - 'Recepción puede pausar los avisos y revisar las respuestas en la bandeja.'
publishedAt: '2026-11-26'
updatedAt: '2026-12-28'
category: recordatorio-de-turnos
sector: Consultorios odontológicos
rubro: clinicas-y-consultorios
tags: ['turnos odontológicos', 'odontología', 'dentistas', 'WhatsApp', 'recepción', 'privacidad']
related:
  - recordatorios-de-turnos-por-whatsapp
  - como-automatizar-whatsapp-odontologicas
  - confirmar-asistencia-a-un-turno-por-whatsapp
faq:
  - q: '¿Qué datos lleva un recordatorio de turno odontológico?'
    a: 'El nombre habitual del consultorio, la fecha completa, la hora y la sede. Cerrá con una pregunta que permita confirmar o pedir un cambio. El motivo de la visita queda en el consultorio.'
  - q: '¿Cómo se confirma si dos personas usan el mismo WhatsApp?'
    a: 'Usá la referencia acordada al reservar, como día y hora. Si la respuesta puede corresponder a más de una cita o hay dudas sobre quién contesta, recepción verifica por el canal acordado antes de tocar la agenda.'
  - q: '¿Qué hace recepción si llega una consulta clínica junto con la confirmación?'
    a: 'Puede registrar una confirmación administrativa que sea inequívoca y pasar la pregunta clínica a una persona del consultorio. Si la pregunta condiciona la asistencia, la cita sigue pendiente de respuesta.'
sources:
  - title: 'Ley 25.326 de Protección de los Datos Personales, artículo 2'
    url: 'https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion'
    checkedAt: '2026-11-26'
  - title: 'Política de mensajes de WhatsApp Business'
    url: 'https://whatsappbusiness.com/es-la/policy/'
    checkedAt: '2026-11-26'
---
## Mensaje para copiar y enviar desde recepción

Pensá en lo que se lee con el teléfono bloqueado. Para encontrar el consultorio y llegar a horario alcanza con unos pocos datos. Este modelo sirve para alguien que ya pidió el turno y aceptó recibir el aviso.

> Hola, te escribimos de [consultorio]. Tenés turno el [día y fecha] a las [hora] en [sede y dirección]. ¿Podés venir? Si necesitás cambiarlo, escribinos por acá.

Usá la dirección de la sede de **esa cita**, sobre todo si la misma odontóloga atiende en dos barrios. Evitá referencias como «en el lugar de siempre» con quienes recién empiezan a atenderse. Reservá los datos de salud para el canal que defina el consultorio. En Argentina, la información sobre salud es un dato sensible. [Ley 25.326, artículo 2](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion).

Al dar el turno, recepción puede preguntar «¿Querés que te recordemos esta cita por WhatsApp en este número?». Si la persona prefiere otra vía o pide dejar de recibir avisos, anotá esa preferencia donde se preparan los envíos. [Política de mensajes de WhatsApp Business](https://whatsappbusiness.com/es-la/policy/).

## Cómo activar el aviso desde la agenda odontológica

Si ya [reservás turnos para cada odontólogo en Atende](/odontologia), entrá a **Contactos → Mensajes recurrentes → Recordatorios de turnos** y elegí **Activar recordatorios**. Para este envío, Atende usa un texto fijo. Así se ve para una cita del 15 de enero a las 16.

> Hola, te recordamos tu turno del 15/01 a las 16:00. Si necesitás cambiarlo, escribinos por acá.

El aviso está previsto para unas 24 horas antes del turno confirmado con teléfono, entre las 9 y las 20 en la hora local de la cita. Si hace falta indicar la sede, pasá la dirección al reservar. Antes de enviar, Atende vuelve a comprobar que el turno siga vigente en ese horario.

El equipo puede pausar los avisos. Se respetan las bajas y los límites de envío, y quedan afuera los chats que necesitan atención. Si usás la API oficial de Meta, la plantilla requiere aprobación. Si trabajás con otra agenda, consultá por la [conexión a pedido](/integraciones).

## Dos citas de la familia en un solo teléfono

A las 15 y a las 16 hay turnos distintos asociados al mismo número. Llega un «sí, voy» suelto. Antes de [registrar la confirmación de asistencia](/blog/confirmar-asistencia-a-un-turno-por-whatsapp), fijate si se puede identificar a qué recordatorio responde. Si queda duda, preguntá a qué hora es el turno que quiere confirmar. Enumerar nombres, tratamientos o turnos de otras personas podría revelar información innecesaria.

Hay otra respuesta habitual en el mostrador. «A la mañana no, a la tarde sí» expresa una preferencia. Conservá el horario anterior hasta acordar uno que sirva y completar el cambio. Si la persona pregunta si está en condiciones de asistir, pasá la conversación al profesional por el canal habitual del consultorio.

## Qué hacer cuando te piden cambiar la cita

Ejemplo ilustrativo con Turnos configurado y el asistente activo en WhatsApp. Recepción supervisa el chat y el asistente confirma el cambio cuando queda guardado en la agenda.

> **Paciente** — No llego el 15 a las 16. ¿Podés pasarme el turno al 18 a la tarde?
>
> **Asistente** — Con la misma odontóloga tengo el 18 de enero a las 17. ¿Te sirve?
>
> **Paciente** — Sí, a las 17.
>
> **Asistente** — Listo, pasé tu turno al 18 de enero a las 17. El del 15 quedó libre.

Si la agenda no está conectada para registrar cambios, el asistente recoge el pedido y recepción lo verifica y confirma. Al cerrar el día, revisá en la agenda qué turnos siguen pendientes. Una respuesta por teléfono puede haber resuelto un chat que quedó sin contestar. Para definir ese circuito, consultá la [guía de recordatorios por WhatsApp](/blog/recordatorios-de-turnos-por-whatsapp). La [guía para consultorios odontológicos](/blog/como-automatizar-whatsapp-odontologicas) desarrolla cómo mover una sesión y conservar el tiempo de sillón.
