---
title: 'Cómo enviar recordatorios de pago por WhatsApp desde Google Sheets'
seoTitle: 'Recordatorios de pago por WhatsApp desde Google Sheets'
description: 'Filtrá las cuotas impagas de tu planilla, agregá el saldo de cada cliente y programá el aviso por WhatsApp desde Mensajes recurrentes de Atende.'
summary: 'Para avisar por WhatsApp a quienes tienen una cuota impaga, conectá tu planilla de Google Sheets y elegila en Contactos, Mensajes recurrentes, Desde planillas. Filtrá las filas pendientes y usá el saldo de cada fila en el mensaje. La regla vuelve a leer la hoja antes de enviar. Si usás la API oficial de Meta, el envío requiere una plantilla aprobada.'
salesIntro:
  - "Atende avisa según tu planilla de cobros."
  - "Revisá los destinatarios antes de activar."
publishedAt: '2026-12-08'
updatedAt: '2026-12-31'
category: guias
tags: ['Google Sheets', 'WhatsApp', 'recordatorios de pago', 'mensajes recurrentes']
related:
  - recordatorio-de-turnos-desde-una-planilla
  - evitar-recordatorios-de-turnos-duplicados
  - como-automatizar-whatsapp-empresa
faq:
  - q: '¿Qué pasa si alguien paga después de la vista previa?'
    a: 'Si actualizaste la fila antes de que Atende prepare el envío, deja de coincidir con el filtro. Mantené el estado de los pagos al día y probá el filtro antes de activar la regla.'
  - q: '¿Necesito una plantilla para mandar el recordatorio?'
    a: 'Si el espacio está conectado con la API oficial de Meta, usá una plantilla habilitada para el envío. Para una plantilla nueva, esperá la aprobación de Meta antes de que se use.'
  - q: '¿Atende registra el pago cuando el cliente contesta?'
    a: 'La regla manda el aviso según lo que dice la planilla. Tu equipo comprueba el pago y actualiza la hoja para que el próximo envío use ese dato.'
sources:
  - title: 'Política de mensajes de WhatsApp Business'
    url: 'https://whatsappbusiness.com/policy/'
    checkedAt: '2026-12-08'
---

Si llevás las cuotas en Google Sheets, podés programar un aviso por WhatsApp para las filas que sigan impagas. En Atende, una regla de **Mensajes recurrentes** vuelve a leer la planilla cada vez que prepara el envío. El mensaje puede llevar el saldo que figura en esa fila.

Para un aviso puntual, [prepará un recordatorio de pago gratis](/recordatorio-de-pago-whatsapp). Si querés ver en qué mes impacta cada cobro, [armá el flujo de caja mensual](/flujo-de-caja) con las fechas en que esperás recibir el dinero.

## Prepará la planilla de cuotas

Poné el teléfono en una columna propia y una fila por persona a avisar. Agregá **Pagó** para distinguir los pagos registrados y **Saldo mensaje** para escribir el monto como querés que lo lea tu cliente. Sumá una columna de consentimiento si tu negocio ya envía otros avisos y necesitás distinguir quién aceptó recibir los de cuotas por WhatsApp.

| Teléfono | Pagó | Acepta avisos | Saldo mensaje |
| --- | --- | --- | --- |
| Número de prueba | No | Sí | $25.000 |
| Otro número de prueba | Sí | Sí | $0 |

Si una persona debe más de una cuota, prepará una fila con el saldo que querés comunicar. En una ejecución se usa un solo registro por número, así que conviene que la primera fila que coincida ya tenga el monto completo.

## Armá el filtro y programá el mensaje

1. Conectá Google desde **Ajustes** y habilitá la planilla para mensajes recurrentes. Seleccioná la columna del teléfono y los datos del filtro y del mensaje.
2. Entrá a **Contactos → Mensajes recurrentes**, creá una regla y elegí **Desde planillas**. Seleccioná la hoja y filtrá las filas con **Pagó** igual a **No** y **Acepta avisos** igual a **Sí**.
3. Elegí el día y la hora. Insertá **Saldo mensaje** en el aviso. Podés escribir «Hola, te escribimos del club. El saldo de la cuota es de [saldo]. Si ya pagaste, respondé por acá para que lo revisemos».
4. Mirá la vista previa. Cargá una cuota impaga y una pagada con teléfonos de prueba. Solo la primera debería aparecer. Verificá el importe que va a leer la persona antes de activar la regla.

Si el panel indica que tu espacio todavía no dispone de planillas para mensajes recurrentes, consultanos para ver si se puede habilitar.

Si tu espacio está conectado con la API oficial de Meta, el aviso sale como plantilla. Elegí una plantilla habilitada y vinculá el dato del saldo con su variable. Si preparás otra, esperá la aprobación de Meta antes del primer envío. Pedí permiso para enviar los avisos y respetá el pedido de quien quiera dejar de recibirlos. [Política de mensajes de WhatsApp Business](https://whatsappbusiness.com/policy/).

## Cuando llega un pago o un comprobante

Registrá el pago en la hoja para que el próximo envío lea el estado actualizado. Si alguien contesta con un comprobante, tu equipo puede revisarlo desde la bandeja. Confirmá el pago una vez que el equipo lo haya verificado. Si la respuesta trae una duda sobre la cuota, el equipo puede seguir la conversación en el mismo chat.

Si todavía estás ordenando la hoja, [mirá cómo usar una planilla para avisar turnos](/blog/recordatorio-de-turnos-desde-una-planilla). Para ver un ejemplo de aviso con los datos que lleva tu negocio, [pedí una demo a medida](/demo#demo-a-medida).
