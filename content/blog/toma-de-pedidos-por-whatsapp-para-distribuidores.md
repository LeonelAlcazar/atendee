---
title: 'Toma de pedidos por WhatsApp para distribuidores'
seoTitle: 'Toma de pedidos por WhatsApp para distribuidores'
description: 'Registrá pedidos mayoristas desde WhatsApp con Atende conectado a tu sistema. Datos, controles y un ejemplo para distribuidores, con supervisión de tu equipo.'
salesIntro:
  - 'Atende registra pedidos desde WhatsApp en Google Sheets o en tu sistema de gestión.'
  - 'Conectá tu planilla con permiso para anotar o pedí una integración a medida para tu sistema.'
  - 'Tu equipo supervisa las conversaciones y toma las excepciones.'
summary: 'Para tomar pedidos por WhatsApp en una distribuidora, identificá al comercio, verificá las condiciones y hacé que confirme producto, presentación y cantidad. Atende puede agregar una fila por pedido en Google Sheets con permiso para anotar. Para aplicar listas por cuenta y cargar la compra en un sistema de gestión, la conexión se arma a pedido. Sin conexión, el equipo revisa la solicitud, la carga y la confirma.'
publishedAt: '2026-11-16'
updatedAt: '2026-12-31'
category: comercio
tags: ['WhatsApp', 'distribuidores', 'toma de pedidos', 'ventas mayoristas']
related:
  - plantilla-pedidos-mayoristas-whatsapp
  - software-pedidos-whatsapp-distribuidores
  - como-automatizar-whatsapp-distribuidoras
faq:
  - q: '¿Qué necesita una distribuidora para tomar pedidos automáticamente por WhatsApp?'
    a: 'Necesita productos y presentaciones identificables, condiciones comerciales vigentes y un destino para cada pedido. En Atende podés conectar Google Sheets con permiso para anotar o pedir una integración a medida con el sistema de gestión de tu distribuidora.'
  - q: '¿Atende confirma el pedido sin que intervenga un vendedor?'
    a: 'Con una integración preparada para ese circuito, Atende puede registrar el pedido y comunicar la referencia que devuelve el sistema. Los casos fuera de las reglas pasan al equipo. Sin integración, el asistente reúne la solicitud y una persona carga y confirma el pedido.'
  - q: '¿Registrar un pedido significa que ya está reservado el stock?'
    a: 'No necesariamente. Depende de qué operación realice tu sistema al registrar el pedido. La reserva de mercadería, la facturación y la asignación de reparto se acuerdan por separado y solo se comunican si el sistema las confirmó.'
  - q: '¿Puedo empezar si llevo los pedidos en una planilla?'
    a: 'Sí. Conectá Google Sheets desde Asistente → Planillas y elegí «Consultar y anotar». Cuando el cliente acepta el detalle, Atende puede registrar la compra en una fila. Tu equipo controla la preparación y mantiene el stock al día.'
---
Un almacén te pide cuatro cajas, cambia una presentación y agrega otro producto en un mensaje separado. El trabajo termina cuando esa compra queda registrada con los renglones correctos. Si el vendedor todavía tiene que buscar códigos, copiar cantidades y revisar qué mensaje reemplaza al anterior, la toma de pedidos sigue ocupándole tiempo.

Si tu equipo prepara las compras desde una planilla, podés [registrar pedidos de WhatsApp en Google Sheets](/blog/pedidos-de-whatsapp-en-google-sheets). La guía trae dos archivos para descargar, uno de catálogo y otro de pedidos.

Si cada comercio maneja condiciones propias o necesitás que el depósito reciba una orden en su programa, hace falta una [integración con tu sistema de pedidos](/blog/integrar-pedidos-whatsapp-sistema-gestion). Con tu distribuidora definimos qué datos consultar, qué documento crear y qué excepciones resuelve ventas.

## Qué tiene que quedar resuelto antes de cargar un pedido mayorista

Hay cinco decisiones que conviene separar. Cada una evita una confusión distinta entre lo que pide el comercio y lo que puede aceptar la distribuidora.

| Decisión | Dato que necesitás | Si falta o no coincide |
| --- | --- | --- |
| A quién se vende | Cuenta del comercio y sucursal autorizada | Ventas identifica al comprador antes de compartir condiciones particulares |
| Qué se vende | Código, variante y presentación vigente | Se pregunta por el producto; no se elige por parecido |
| Cuánto se vende | Cantidad y unidad: caja, bulto, paquete o unidad | Se aclara antes de calcular el pedido |
| Bajo qué condiciones | Lista aplicable, mínimo y forma de pago autorizada | Se consulta el sistema o se pasa a una persona |
| Qué aceptó el cliente | Resumen final con los cambios incorporados | Se pide el OK antes de registrar |

El teléfono desde el que escribe el cliente ayuda a buscar su cuenta, pero no autoriza por sí solo a ver precios privados o comprar a crédito. Definí qué hacer cuando escribe un encargado nuevo o un número que no figura en tu cartera.

Si tenés condiciones distintas según el comprador, revisá cómo [aplicar listas de precios por cliente](/blog/listas-precios-clientes-mayoristas-whatsapp). Para las existencias, acordá cómo [consultar stock y resolver faltantes](/blog/consultar-stock-tomar-pedidos-whatsapp): ofrecer cuatro cajas cuando pidieron seis requiere una nueva aceptación.

## El recorrido del chat a tu sistema de gestión

Primero se identifica al comercio. Después se completan los renglones y se consultan las condiciones que la integración tenga disponibles. Los datos que cambian, como stock y precios, deben venir de la fuente vigente: una respuesta escrita hace meses no alcanza.

Antes de cargar, el asistente presenta el pedido completo para que el comprador lo revise. Un “sumale dos” necesita una aclaración si puede referirse a más de un producto. Un “sí” a una consulta de disponibilidad tampoco equivale siempre a autorizar la compra.

Con la aceptación explícita, la conexión registra el pedido. Atende comunica el resultado únicamente cuando el sistema confirma la operación. Si la respuesta no llega o devuelve un error, el pedido queda para revisión: el asistente no inventa un número ni asegura que se cargó.

Sin esa conexión, Atende reúne la solicitud en la conversación y tu equipo revisa, carga y confirma. Podés usar la [plantilla de pedidos mayoristas](/blog/plantilla-pedidos-mayoristas-whatsapp) para definir qué datos pedir desde el primer día.

## Cuando el pedido llega como audio o como “lo de siempre”

La forma de pedir cambia qué dato hace falta verificar. En una nota de voz, Atende trabaja con la transcripción; si un código o una cantidad quedan ambiguos, hay que aclararlos antes de cargar. La guía de [pedidos por audio](/blog/pedidos-por-audio-whatsapp-distribuidores) muestra cómo convertir esa transcripción en renglones que el comercio pueda revisar.

Para [repetir un pedido mayorista](/blog/repetir-pedidos-mayoristas-whatsapp), necesitás consultar una compra anterior autorizada y volver a revisar precios, presentaciones y stock. “Lo de siempre” no permite inventar un historial ni mantener condiciones vencidas. Sin acceso a esa compra, se piden los renglones o interviene el vendedor.

## Un pedido que termina registrado

Ejemplo ilustrativo de una integración armada para consultar catálogo y condiciones, y registrar pedidos. Los códigos y el número de pedido son ficticios. Antes del cierre, el sistema ya devolvió la lista correspondiente al comercio.

> Comercio: Necesito cuatro cajas de aceite A12 y dos de fideos F8 para la sucursal Centro.
>
> Asistente: El A12 viene en caja por 6 y el F8 por 12. ¿Son esas presentaciones?
>
> Comercio: Sí. Del F8 dejá tres cajas.
>
> Asistente: Quedan 4 cajas de A12 por 6 y 3 cajas de F8 por 12, para Centro, con las condiciones que acabamos de revisar. ¿Registro el pedido?
>
> Comercio: Sí, registralo.
>
> Asistente: Listo, registré el pedido 8142: 4 cajas de A12 y 3 de F8 para la sucursal Centro.

Ese último mensaje se envía después de la respuesta exitosa de la integración. El pedido registrado no prueba por sí mismo que haya factura, pago, mercadería reservada o un camión asignado. Cada estado necesita su propia confirmación.

## Las excepciones que conviene dejar a ventas

Un cliente puede pedir un precio anterior, comprar por debajo del mínimo o cambiar un pedido que ya está en preparación. Esas decisiones necesitan reglas propias. Para [evitar pedidos duplicados](/blog/evitar-pedidos-duplicados-whatsapp), la integración debe distinguir una nueva compra de una modificación y reconocer la misma solicitud ante un reintento.

Tu equipo supervisa las conversaciones desde la bandeja compartida. Cuando una persona tiene que hacerse cargo, elige **Atender yo**. Mientras el chat figura como **Necesita atención**, el asistente queda en pausa. Contestar desde la bandeja o asignarse la conversación no lo pausa por sí solo.

Para el reparto, diferenciá el día que pide el comercio del día confirmado por tu operación. Una localidad dentro de la zona no demuestra que quede lugar en el próximo recorrido. Usá la guía de [horarios de corte y reparto](/blog/pedidos-whatsapp-horarios-corte-reparto) para separar una compra recibida de una entrega asignada. La [guía operativa para distribuidoras](/blog/como-automatizar-whatsapp-distribuidoras) completa la organización del equipo.

## Qué llevar a una demo de toma de pedidos

Traé un pedido habitual anonimizado, otro con una corrección y una excepción que hoy resuelva ventas. Sumá un fragmento de catálogo con presentaciones y el nombre del sistema donde cargás las compras. Con eso podemos definir qué tendría que consultar Atende, qué tendría que registrar y qué sigue en manos de tu equipo.

Para comparar opciones, usá los [criterios para elegir software de pedidos por WhatsApp](/blog/software-pedidos-whatsapp-distribuidores). Si ya tenés claro el recorrido, [pedí una demo](/demo) y revisamos la conexión necesaria para tu distribuidora.
