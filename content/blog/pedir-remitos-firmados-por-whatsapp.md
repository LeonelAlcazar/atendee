---
title: 'Cómo pedir remitos firmados a los choferes por WhatsApp'
seoTitle: 'Pedir remitos firmados por WhatsApp con una planilla de control'
description: 'Descargá una planilla para pedirle a cada chofer los remitos que faltan, recibir fotos o PDF por WhatsApp y controlar qué entregas ya revisó tu equipo.'
salesIntro:
  - 'Programá en Atende el pedido de remitos desde tu planilla.'
  - 'Tu equipo revisa las firmas.'
summary: 'Agrupá los remitos pendientes por teléfono en Google Sheets. Programá un mensaje por WhatsApp para los choferes que aceptaron recibirlo. Cuando llegue una foto o un PDF, pasá la fila a «En revisión». Una persona de operaciones verifica la firma y actualiza la planilla antes del próximo envío.'
publishedAt: '2026-12-31'
updatedAt: '2026-12-31'
category: industria-y-logistica
sector: Logística y transporte
tags: ['remitos firmados', 'choferes', 'WhatsApp', 'Google Sheets', 'control de entregas']
related:
  - como-automatizar-whatsapp-logistica
  - pedidos-whatsapp-horarios-corte-reparto
  - whatsapp-ia-atencion-humana
faq:
  - q: '¿Un bot puede pedir los remitos y cargarlos solo en mi sistema?'
    a: 'Podés programar el pedido desde una planilla conectada y recibir el archivo en la bandeja. En este circuito el equipo verifica la firma, guarda el documento y actualiza el estado. Para cargar archivos en otro sistema habría que revisar qué integración admite.'
  - q: '¿Cómo le pido varios remitos al mismo chofer en un solo mensaje?'
    a: 'Poné los números de remito juntos en la columna Remitos pendientes de una única fila por teléfono. En cada ejecución de la regla se usa la primera fila que coincide para ese número. Las demás filas no se suman al mensaje.'
  - q: '¿Qué hago si el chofer manda el remito a un grupo de WhatsApp?'
    a: 'Pedile que lo reenvíe al chat individual del número conectado. Los mensajes de grupo quedan fuera de la bandeja de Atende.'
  - q: '¿Puedo usar la planilla sin automatizar los envíos?'
    a: 'Sí. Filtrá las filas con estado Pedir y permiso Autorizado. Escribile a cada chofer por separado y actualizá la fila cuando llegue el archivo. Para programar el aviso necesitás conectar la planilla en Mensajes recurrentes.'
sources:
  - title: 'Ayuda de Google sobre la importación de archivos en Hojas de cálculo'
    url: 'https://support.google.com/docs/answer/12236443?hl=es'
    checkedAt: '2026-12-31'
  - title: 'Política de mensajes de WhatsApp Business'
    url: 'https://whatsappbusiness.com/es-la/policy/'
    checkedAt: '2026-12-31'
---
## Descargá la planilla de remitos pendientes

[Descargar la planilla de control de remitos (CSV)](/plantillas/remitos-pendientes.csv)

Al cierre del recorrido Norte, el chofer ya completó tres entregas. Operaciones ya tiene el remito R-080 firmado y todavía espera el R-081 y el R-084. Si le escribís al chofer «¿Me pasás los remitos de hoy?», es probable que te vuelva a mandar los tres. La primera fila de la planilla sirve para pedirle exactamente los dos que faltan.

Para usarla en Google Sheets, abrí una hoja nueva y elegí **Archivo → Importar → Subir**. Seleccioná el archivo, usá la coma como separador y comprobá que veas **seis columnas**. En la primera fila de datos, R-081 y R-084 tienen que quedar juntos en una sola celda.

Los textos «Ejemplo A» a «Ejemplo D» ocupan el lugar de los teléfonos para que los datos de muestra no apunten a nadie. Formateá esa columna como texto antes de cargar los números. Si hacés una prueba, usá una copia con un teléfono propio.

## Qué anotar cuando vuelve cada reparto

Usá una sola fila por teléfono. Si un chofer hizo dos recorridos, reuní en esa fila los pendientes de ambos. La regla de envío toma la primera fila que cumple el filtro para cada número. Si aparecen otras filas del mismo teléfono, los remitos de esas filas quedan afuera del aviso.

| Columna | Qué poner |
| --- | --- |
| Teléfono | El WhatsApp individual acordado con el chofer. Revisá a quién le corresponde si cambió el turno de manejo. |
| Recorrido | Una referencia interna, como Norte o Centro. |
| Remitos pendientes | Los códigos que faltan, separados por coma. Evitá incluir nombres o direcciones de los destinatarios. |
| Estado | Pedir cuando falta un archivo, En revisión cuando llegó y Completo cuando se controlaron todos. |
| Permiso | Autorizado si el chofer aceptó recibir estos pedidos. Si no aceptó o pidió dejar de recibirlos, usá Sin permiso. |
| Revisados | Los códigos que operaciones ya cotejó con las entregas. |

Cuando un mismo teléfono se comparte entre choferes, confirmá quién tiene el equipo antes de enviar el detalle. Si no sabés a quién le va a llegar, sacá esa fila del envío.

## Cómo programar el pedido desde Google Sheets

1. En **Contactos → Mensajes recurrentes**, creá una regla y elegí **Desde planillas**. Si esa opción está habilitada en tu espacio, conectá la hoja y elegí **Teléfono** como columna de contacto.
2. Habilitá **Estado**, **Permiso** y **Remitos pendientes** para el filtro y el mensaje. Podés dejar **Recorrido** y **Revisados** para uso interno.
3. Tocá **Editar consulta** y copiá el filtro de abajo. El filtro comprueba el estado, el permiso y que haya un dato en la columna de pendientes.

```text
[Estado] = 'Pedir' AND [Permiso] = 'Autorizado' AND [Remitos pendientes] IS NOT NULL
```

En el editor, usá **Insertar dato de la planilla** para colocar **Remitos pendientes** donde van los códigos. Elegí un horario posterior al cierre habitual del reparto. Coordiná con los choferes que contesten cuando estén detenidos.

**Ejemplo ilustrativo del mensaje que recibe el chofer de la zona Norte**

> Hola, te escribimos de operaciones. Cuando termines el recorrido, ¿nos mandás por acá una foto o un PDF de estos remitos firmados? R-081, R-084. Que se vean el número y la firma. Gracias.

Con la API oficial de Meta, usá una plantilla aprobada para ese envío y vinculá la lista de remitos con la variable correspondiente. Respetá los [permisos de contacto de WhatsApp](https://whatsappbusiness.com/es-la/policy/). La frecuencia la define tu equipo. Para pedir el comprobante justo cuando un envío cambia a «Entregado», hace falta que el sistema de logística inicie el aviso mediante una [integración a pedido](/integraciones).

## Probá el filtro sin mandar mensajes

En una copia, reemplazá «Ejemplo A» por un número de prueba propio y revisá la vista previa antes de activar la regla. Comprobá que el texto incluya R-081 y R-084 y que deje afuera el R-080. Cambiá el estado a **En revisión** y volvé a abrir la vista previa. Ese número debería quedar afuera. Repetí la prueba con **Pedir** y **Sin permiso**.

Al enviar, la regla vuelve a consultar la planilla. Si una foto ya llegó, alguien del equipo tiene que cambiar el estado antes de la siguiente ejecución para evitar que se vuelva a pedir.

## Qué hacer si llega una foto y falta el otro remito

En **Asistente → Fotos y archivos que te mandan**, podés elegir **Fotos** y **Documentos** para que esos chats pasen al equipo en **Necesita atención**. La elección se aplica a esos tipos de archivo en todo el espacio, incluso si también recibís consultas de clientes en el mismo número.

El asistente no verifica la firma en la foto ni interpreta el PDF. Una persona de operaciones abre el archivo, coteja el número de remito con el recorrido y revisa que se vea la firma. Guardá el comprobante en la carpeta o el sistema que usa tu empresa.

Si llegó el R-081 y está bien, pasalo a **Revisados** junto con el R-080. Dejá solo R-084 en **Remitos pendientes** y volvé a marcar **Pedir**. Si la foto está cortada, mantené **En revisión** y pedí otra toma en ese mismo chat.

Cuando llegue el último y lo hayas controlado, vaciá la lista de pendientes, marcá **Completo** y confirmale al chofer lo que quedó resuelto.

> Operaciones — Listo, ya revisamos los tres remitos del recorrido Norte. Quedaron guardados el R-080, el R-081 y el R-084.

El próximo envío va a dejar afuera ese recorrido. Para registrar una rotura o resolver una diferencia entre lo despachado y lo recibido, seguí el [circuito de reclamos de logística](/blog/como-automatizar-whatsapp-logistica).
