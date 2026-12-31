---
title: 'Tomá pedidos mayoristas por WhatsApp con una plantilla de cajas, unidades y sucursales'
seoTitle: 'Plantilla de pedidos mayoristas por WhatsApp'
description: 'Copiá una plantilla para pedidos mayoristas por WhatsApp: comercio, sucursal, códigos, presentaciones y cantidades. Incluye correcciones y confirmación final.'
salesIntro:
  - "Atende carga pedidos en Google Sheets."
  - "Vos decidís en qué hoja puede escribir."
summary: 'Para tomar pedidos mayoristas por WhatsApp, pedí comercio y sucursal, producto o código, presentación, cantidad y modalidad de entrega. El comprador revisa el resumen con las correcciones. Atende puede anotar la compra en una planilla de Google Sheets con permiso de escritura o registrarla en tu sistema con una integración a medida. Sin conexión, tu equipo revisa, carga y confirma la solicitud.'
publishedAt: '2026-11-16'
updatedAt: '2026-12-31'
category: comercio
tags: ['WhatsApp', 'plantilla de pedidos', 'pedidos mayoristas', 'distribuidores']
related:
  - toma-de-pedidos-por-whatsapp-para-distribuidores
  - software-pedidos-whatsapp-distribuidores
  - como-automatizar-whatsapp-ferreterias
faq:
  - q: '¿Qué formato de pedido puedo mandar por WhatsApp a mis clientes mayoristas?'
    a: 'Pedí comercio, sucursal, reparto o retiro, y un renglón por producto con código o descripción, presentación y cantidad. Separá la fecha solicitada de la fecha de entrega confirmada. Al final, repetí el pedido completo antes de cargarlo.'
  - q: '¿La plantilla carga automáticamente el pedido en una planilla?'
    a: 'El mensaje para copiar solo reúne datos. Si querés que Atende agregue una fila por compra, conectá la planilla de Google Sheets desde Asistente → Planillas y elegí «Consultar y anotar». Para registrar el pedido en otro sistema, la integración se arma a medida.'
  - q: '¿Cómo se escribe una cantidad en cajas sin confundirla con unidades?'
    a: 'Indicá cantidad de cajas y unidades por caja por separado: “4 cajas de 6 botellas de 1 litro”. Si también vendés unidades sueltas, escribí otro renglón y verificá que esa presentación esté habilitada en tu catálogo.'
  - q: '¿Qué hago si el cliente corrige un producto después de enviar la lista?'
    a: 'Aclarale si reemplaza una cantidad o agrega otra, y pedile que acepte el resumen actualizado. Si el pedido ya está registrado, buscá su referencia y seguí el circuito de modificación; no lo cargues otra vez como una compra nueva.'
---
La frase “mandame seis del grande” puede describir seis botellas, seis cajas o seis bidones. Una plantilla sirve cuando hace visible esa diferencia y permite corregirla antes de que alguien prepare mercadería. No hace falta convertir el chat en un formulario largo: pedí solo el dato que falte.

Si buscás el texto para enviarle al comercio, copialo de acá abajo. Si necesitás dónde guardar lo que te pide, [descargá las planillas de pedidos y catálogo para Google Sheets](/blog/pedidos-de-whatsapp-en-google-sheets). Las dos tareas forman parte de la [toma de pedidos por WhatsApp para distribuidores](/blog/toma-de-pedidos-por-whatsapp-para-distribuidores).

Si manejás un surtido corto, [creá un formulario de pedidos por WhatsApp con carrito](/formulario-de-pedidos-whatsapp). El almacén elige cantidades y revisa el total antes de mandar el pedido. Escribí la presentación junto al producto para distinguir caja, paquete y unidad.

## Plantilla breve para copiar y mandar al comercio

Adaptá las palabras a tu catálogo. Si todos tus clientes retiran, eliminá el campo de reparto. Si venden varias sucursales con una misma cuenta, mantené la sucursal incluso cuando ya conozcas al comprador.

```text
Comercio:
Sucursal:
Reparto o retiro:
Localidad y domicilio, si corresponde:

Un renglón por producto:
Código o nombre | Presentación | Cantidad

Fecha solicitada:
Observaciones sobre este pedido:
```

La fecha solicitada es una preferencia del cliente. No escribas “entrega confirmada” hasta que la operación lo haya verificado. Tampoco incluyas un casillero para que el comprador elija su lista de precios: esa condición se obtiene de la cuenta autorizada o la revisa ventas.

Usá el código cuando el cliente lo conoce. Si no, pedí marca, variante y tamaño suficientes para encontrar el producto correcto. El objetivo es identificar la mercadería, no hacer que el comprador aprenda tus códigos internos.

## Cómo completar cada renglón sin mezclar envases y cantidades

La presentación describe qué contiene el empaque que vendés. La cantidad indica cuántos de esos empaques pide el comercio. Conservá ambos datos durante todo el recorrido.

| Lo que llega en el chat | Dato que falta | Renglón aclarado, a modo de ejemplo |
| --- | --- | --- |
| “Cuatro de aceite” | Marca, volumen y unidad de venta | A12, aceite de 1 litro, caja por 6, 4 cajas |
| “Dos cajas de fideos” | Variedad y contenido por caja | F8, tallarines de 500 g, caja por 12, 2 cajas |
| “Doce lavandinas de cinco” | Si pide bidones o cajas | L5, bidón de 5 litros, 12 unidades |

No calcules una equivalencia desde la costumbre. Si un proveedor cambió de caja por seis a caja por ocho, el catálogo vigente tiene que resolverlo. Y si solo vendés bulto cerrado, no aceptes unidades sueltas por haber recibido un número que se puede dividir.

## Una corrección tiene que reemplazar o agregar, sin dudas

“Mejor dejá tres” suele llegar varios mensajes después del renglón original. Antes de tocar la lista, preguntá a qué producto se refiere y si quiere tres en total. El pedido final no debería conservar simultáneamente la cantidad vieja y la nueva.

Para el equipo, una nota útil sería “F8: reemplaza 2 cajas por 3 cajas”. No hace falta enviársela al comprador con ese formato; alcanza con devolverle la lista actualizada y pedirle que la revise.

Si ya existe un número de pedido, la corrección necesita otro circuito. Primero se busca ese pedido y se revisa su estado. Cambiar una solicitud todavía abierta no es lo mismo que modificar mercadería en preparación.

## Del formato completado al pedido confirmado

Ejemplo ilustrativo con catálogo y registro de pedidos conectados mediante una integración a medida. Los productos, el comercio y la referencia son ficticios; las condiciones comerciales ya fueron revisadas en la conversación.

> Comercio: Almacén del Parque, sucursal Centro. Retiro. A12, caja por 6, cuatro cajas. F8, caja por 12, dos cajas.
>
> Asistente: Quedan 4 cajas de A12 por 6 y 2 cajas de F8 por 12 para retirar. ¿Registro esos renglones?
>
> Comercio: Del F8 tres en total, por favor.
>
> Asistente: Cambio F8 a 3 cajas. El pedido queda con 4 cajas de A12 y 3 de F8 para Centro. ¿Lo registro así?
>
> Comercio: Sí.
>
> Asistente: Listo, quedó registrado el pedido 8276 con esos renglones para retiro en depósito.

El cierre supone una respuesta exitosa del sistema. “Para retiro” describe la modalidad elegida; no afirma que la mercadería esté lista. El aviso de preparación requiere que el depósito confirme ese estado.

Sin integración, el asistente reúne estos datos y tu equipo carga y confirma el pedido. Pegar la plantilla en las instrucciones de Atende no crea una conexión a tu planilla ni transforma la conversación en un formulario guardado.

## Cómo incorporarla a la rutina de ventas

Probá primero con pedidos anonimizados que hoy obliguen a hacer preguntas: una presentación confusa, una sucursal distinta y una cantidad corregida. Revisá si el formato permite resolverlos con pocos intercambios. Si un campo siempre queda vacío pero no cambia la compra, sacalo.

Definí también quién revisa solicitudes incompletas antes del corte. Para intervenir desde la bandeja compartida, elegí **Atender yo**. El asistente queda en pausa mientras el chat figura como **Necesita atención**. Responder desde la bandeja por sí solo no lo pausa.

Cuando el formato ya describe bien tu operación, [revisemos la conexión a tu sistema](/integraciones) para que Atende registre los pedidos. En una [demo](/demo), traé tu catálogo y una lista real anonimizada: alcanza para empezar a definir el recorrido.
