---
title: 'Cuánto cuesta automatizar WhatsApp para tomar pedidos en Argentina'
seoTitle: 'Cuánto cuesta automatizar WhatsApp en Argentina'
description: >-
  Calculá el costo de tomar pedidos y dar turnos por WhatsApp. Compará planes de Atende,
  respuestas por chat, conexión con tu sistema y cargos de la API de Meta.
summary: >-
  Para estimar el costo de automatizar WhatsApp, multiplicá los chats que vas a
  delegar por las respuestas que necesita cada uno. Buscá un plan que cubra ese
  consumo y sumá las horas del equipo, la configuración inicial y las conexiones
  a medida. Si usás la API oficial de Meta, calculá los cargos de mensajería por
  separado según el destino y la categoría.
salesIntro:
  - "Calculá cuánto te costaría registrar un pedido desde WhatsApp. Con Google Sheets conectado y permiso para anotar, Atende guarda la compra y tu equipo la revisa."
  - "Compará las respuestas del plan, las integraciones que necesitás y el tiempo de tu equipo."
publishedAt: '2026-09-10'
updatedAt: '2026-12-31'
showPlanPrices: true
category: guias
tags:
  - WhatsApp
  - costos
  - tarifas de Meta
  - automatización
related:
  - como-automatizar-whatsapp-empresa
  - bot-de-whatsapp-gratis-o-pago
  - automatizar-whatsapp-gratis
  - mejor-alternativa-a-whatsapp-business
faq:
  - q: ¿Cuánto cobra Meta por mensaje en Argentina?
    a: >-
      En la API oficial el importe depende del país del destinatario y la
      categoría del mensaje. Revisá la tarifa vigente para Argentina en la
      moneda de tu cuenta y si te corresponde algún tramo sin cargo.
  - q: ¿Una respuesta del asistente equivale a un mensaje facturado por Meta?
    a: >-
      Son dos cuentas distintas. El plan de Atende cuenta las respuestas
      del asistente. Si usás la API oficial, Meta factura según sus reglas de
      mensajería. Un aviso programado por tu equipo puede generar un cargo
      de Meta aunque no haya una respuesta del asistente.
  - q: ¿Si conecto WhatsApp por QR pago tarifas de Meta?
    a: >-
      El QR por sí solo no te dice qué conexión usa la herramienta. Preguntá si
      los mensajes salen por la API oficial de Meta o por un dispositivo
      vinculado a la app. En Atende, cuando usás la API oficial, Meta cobra
      los mensajes que correspondan directamente a tu negocio.
  - q: ¿La conexión con mi agenda o mi stock viene en el plan?
    a: >-
      Depende de dónde guardes los datos. Podés configurar Turnos en Atende o
      conectar Google Sheets desde el panel para consultar stock. Para registrar
      pedidos en la planilla habilitá la escritura. Si usás una agenda externa
      o un sistema de gestión propio, pedí una cotización para esa conexión.
  - q: ¿Cuánto cuesta Atende?
    a: >-
      Consultá los precios vigentes en el catálogo de esta guía o en la página
      Precios, sin crear una cuenta. Los planes con IA incluyen respuestas
      del asistente por mes. Antes de elegir uno, cada espacio puede
      probar su asistente gratis en el chat de prueba. La conexión a pedido se
      cotiza para cada negocio.
sources:
  - title: 'Meta: precios de WhatsApp Business Platform y tarifas por país'
    url: 'https://developers.facebook.com/docs/whatsapp/pricing'
    checkedAt: '2026-11-06'
  - title: 'Meta: mensajes de servicio y de utilidad desde octubre de 2026'
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages'
    checkedAt: '2026-11-06'
  - title: 'Meta: planes de Meta One'
    url: 'https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/'
    checkedAt: '2026-11-06'
  - title: 'WhatsApp Business: Meta One en la aplicación'
    url: 'https://whatsappbusiness.com/es-la/products/business-app-meta-one/'
    checkedAt: '2026-11-06'
  - title: 'WhatsApp Business: precios de la Plataforma (página comercial)'
    url: 'https://whatsappbusiness.com/es-la/products/platform-pricing/'
    checkedAt: '2026-11-06'
  - title: 'WhatsApp Business: Política de mensajes (última actualización 23 de septiembre de 2026)'
    url: 'https://whatsappbusiness.com/es-la/policy/'
    checkedAt: '2026-11-06'
---
Para calcular cuánto cuesta registrar pedidos o reservar turnos por WhatsApp, sumá la suscripción, los mensajes que cobra Meta si usás su API oficial, la puesta en marcha, la conexión con tu sistema y las horas de tu equipo. En Atende, cada plan con IA incluye respuestas del asistente por mes. Con la API oficial, Meta le cobra sus mensajes directamente a tu negocio.

Para ver qué entra en los planes de Atende, andá a [precios](/precios). Si todavía no sabés si tenés que pagar algo, empezá por [bot de WhatsApp gratis o pago](/blog/bot-de-whatsapp-gratis-o-pago).

## Las cinco partes de la cuenta

| Parte | Se mide en | Quién la cobra | Qué la mueve |
| --- | --- | --- | --- |
| Suscripción de la herramienta | Respuestas, mensajes, contactos o usuarios, según el proveedor | El proveedor | Volumen y funciones |
| Mensajes de Meta | Mensaje entregado | Meta, directo o a través del proveedor | Solo en la API oficial: categoría del mensaje y país del contacto |
| Implementación | Horas o un pago inicial | El proveedor, o tu equipo si la hace | Cuánto hay que configurar y probar |
| Conexión con tus sistemas | Cada sistema y cada acción | Quien la arma | Qué sistema es, qué acciones hace y quién la mantiene |
| Tiempo de tu equipo | Horas por mes | Vos, en sueldos | Derivaciones, revisión y datos al día |

La mayoría de las propuestas muestra una o dos de estas filas. Tu trabajo al comparar es completar las que faltan, aunque el valor sea cero.

## Cuánto cobra Meta por mensaje en Argentina

Para hacer la cuenta con tu propio volumen, abrí el [tarifario de WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing) y elegí el país del destinatario y la moneda de facturación. Separá los mensajes de servicio de las plantillas de utilidad, autenticación y marketing. Consultá las condiciones de cada categoría, los tramos sin cargo y los descuentos que correspondan a tu cuenta.

| Tipo de mensaje | Ejemplo de tu negocio | Dato que necesitás |
| --- | --- | --- |
| Servicio | Responder una consulta de stock | Respuestas entregadas sujetas a cobro |
| Utilidad | Recordar un turno confirmado | Avisos facturables según la categoría de la plantilla |
| Marketing | Enviar una promoción autorizada | Plantillas promocionales entregadas |
| Autenticación | Enviar un código de acceso | Códigos entregados por la plataforma |

Multiplicá **mensajes facturables × tarifa de la categoría** para cada fila y sumá los subtotales en la misma moneda. Revisá el detalle de un mes en tu cuenta antes de proyectar el siguiente. Si tu proveedor incluye parte de la mensajería en el abono, descontá esa parte para no contarla dos veces.

## Ejemplo de cálculo para un comercio

Si delegás 300 consultas por mes y el asistente responde tres veces por consulta, necesitás unas 900 respuestas. Si en 60 de esos chats el cliente pide cambiar el talle y el asistente contesta dos veces más, agregá 120. El total estimado sube a **1.020 respuestas**. Probá ambos escenarios en la [calculadora de planes](/precios#calculadora).

Ahora separá los avisos de retiro que inicia tu sistema. Si se enviaron 80 plantillas de utilidad y las 80 figuran como facturables, su costo de mensajería es 80 veces la tarifa de utilidad de tu cuenta. Sumalo al costo de la atención por la API. Si el envío sale de tu sistema, también necesitás presupuestar esa conexión.

## Qué cambia en la cuenta según cómo conectes tu número

En la pantalla WhatsApp de Atende podés vincular un dispositivo por QR o código. Si tu espacio ofrece «Conectar con Meta», consultá si tu número puede usar la API oficial antes de presupuestar.

**Por la API oficial** se aplican las tarifas vigentes de Meta, y fuera de la ventana de 24 horas [solo podés escribir con plantillas aprobadas](https://whatsappbusiness.com/es-la/policy/). Meta le cobra esos mensajes directo a tu negocio, con un medio de pago que cargás en WhatsApp Manager: las plantillas, como los mensajes recurrentes, y las respuestas que pasan el cupo gratis del mes.

**Con QR o código en Atende**, el número sigue en la app y se vincula un dispositivo. Esta vía es distinta de la API oficial. Meta publica esas tarifas solo para la Plataforma y, [al presentar Meta One](https://whatsappbusiness.com/es-la/products/business-app-meta-one/), dijo que "la aplicación WhatsApp Business sigue siendo gratis" y que "no habrá cambios en los mensajes". Nuestra lectura es que esa tarifa no se aplica a los mensajes que salen únicamente por la app.

Por ninguna de las dos rutas te pueden prometer que WhatsApp no va a restringir un número, y por QR mandar mensajes que el contacto no pidió suma riesgo. Si tu negocio tiene que mandar campañas o exige la API oficial, esa es la ruta, con sus tarifas.

## Implementación: quién hace qué

Acá el valor depende de quién pone las horas. Pedí que la propuesta diga qué hace el proveedor y qué te queda a vos: escribir la información del negocio, cargar preguntas frecuentes, invitar al equipo, probar y corregir. Si te dicen “la implementación está incluida”, preguntá cuántas rondas de ajustes entran y qué pasa cuando cambian tus precios.

En Atende esa parte la hacés vos, desde el panel, con pasos concretos: creás tu espacio, le contás qué hace tu negocio, lo probás gratis en el chat de prueba, verificás la disponibilidad para tu número, elegís un plan y lo vinculás. El costo es tu tiempo. Las pruebas desde otro número, con el número ya conectado, consumen respuestas.

## La conexión: lo que separa juntar el pedido de registrarlo

Esta es la parte que más varía y la que menos se explica. Se mide por sistema y por acción: leer stock es un trabajo, y escribir un pedido en tu sistema es otro. Con una agenda conectada, el resultado se ve en la reserva.

> **Ejemplo ilustrativo, con la agenda conectada**
>
> **Cliente:** ¿Tenés turno para el viernes a la mañana?
>
> **Asistente:** Tengo viernes 9:30 u 11:00. ¿Cuál te queda mejor?
>
> **Cliente:** 9:30
>
> **Asistente:** Listo, te reservé el viernes a las 9:30.

Si usás [Turnos en Atende](/servicios/turnos-whatsapp), activá la agenda y configurá los servicios y horarios para que el asistente reserve por WhatsApp. Si querés mantener una agenda externa, la conexión se cotiza a pedido. Sin acceso a la agenda, el asistente reúne la solicitud y tu equipo confirma el turno.

Sea con quien sea, antes de aceptar un presupuesto de conexión preguntá:

- Qué sistema toca y qué acciones hace, una por una.
- Si solo lee datos o también escribe.
- Quién la mantiene cuando tu sistema cambia, y si ese mantenimiento se paga aparte.
- Qué le dice el asistente al cliente si el sistema no responde.
- Cómo evita cargar dos veces el mismo pedido.

Las condiciones de una conexión con Atende se hablan en la [demo](/demo), y acá está [qué se puede conectar hoy](/integraciones).

## El tiempo de tu equipo también entra

Es el costo que nadie factura. Automatizar saca preguntas repetidas y deja otras tareas: leer derivaciones, corregir respuestas, mantener horarios y precios al día. Una cuenta simple para estimarlo:

**Horas por mes = (derivaciones del mes × minutos por derivación ÷ 60) + horas de revisión + horas de actualizar datos**

Multiplicalo por lo que te cuesta una hora de esa persona y sumalo al resto. Usá tus propios números, medidos en un período normal. No supongas que cada respuesta automática ahorra los mismos minutos ni que cada consulta contestada termina en una venta.

## Cómo se ve esta cuenta en Atende

| Parte | En Atende |
| --- | --- |
| Suscripción | Se mide en respuestas del asistente. Una conversación usa varias. Si el cliente manda varios mensajes seguidos, se agrupan en una respuesta, y lo que escribe tu equipo no consume. Los planes vigentes están en la [página de precios](/precios), sin crear una cuenta. |
| Mensajes de Meta | Si tu espacio usa la API oficial, Meta se los cobra directamente a tu negocio. |
| Implementación | Desde el panel, a cargo tuyo. |
| Conexión | Turnos y Google Sheets se configuran desde el panel. Las conexiones a otros sistemas se cotizan a pedido. |
| Equipo | El mismo trabajo de revisión que con cualquier herramienta. |

Si se agotan las respuestas del mes y los créditos, el asistente deja de responder. Estimá cuántas respuestas necesitás según tus consultas y la cantidad de intercambios por consulta en la [calculadora de Atende](/precios#calculadora). El Plan CRM permite trabajar desde la bandeja de forma manual.

Para probar sin gastar, cada espacio tiene gratis el [chat de prueba](/blog/automatizar-whatsapp-gratis), antes de elegir un plan. Ahí podés consultar una planilla, sin escribir filas ni reservar turnos. Otras herramientas conectadas pueden ejecutar acciones reales.

## Cómo comparar dos presupuestos

Llevá a cada proveedor los mismos tres casos: una pregunta frecuente, una excepción que toma una persona y una consulta que necesita datos de otro sistema. Pedí que te muestren cómo se resuelve cada uno con lo que están presupuestando, y completá esta tabla:

| Pregunta | Proveedor A | Proveedor B |
| --- | --- | --- |
| ¿Qué unidad cobra y qué pasa al superarla? | | |
| ¿Usa la API oficial? ¿Quién paga a Meta, y con qué recargo? | | |
| ¿Qué implementación entra y qué queda a tu cargo? | | |
| ¿Qué conexiones están en el precio, y qué acciones hacen? | | |
| ¿Cuántas personas pueden usar la bandeja? | | |
| ¿Qué pasa con tu número si te vas? | | |

Si una celda queda vacía, ese es el costo que todavía no conocés. Las [comparativas del blog](/blog/tema/alternativas) te ayudan a armar la lista de candidatos.
