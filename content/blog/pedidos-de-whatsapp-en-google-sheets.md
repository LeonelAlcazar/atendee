---
title: 'Cómo registrar pedidos de WhatsApp en Google Sheets con dos plantillas gratis'
seoTitle: 'Pedidos de WhatsApp en Google Sheets con plantillas gratis'
description: 'Registrá pedidos de WhatsApp en Google Sheets. Descargá dos plantillas CSV para tu catálogo y tus pedidos, y probá cómo pasar del chat a una fila por compra.'
summary: 'Para registrar pedidos de WhatsApp en Google Sheets, separá el catálogo de la hoja de pedidos. En Atende conectá el catálogo con «Solo consultar» y los pedidos con «Consultar y anotar». Cuando el cliente acepta el detalle, el asistente agrega una fila con una referencia y confirma la carga si salió bien. Tu equipo revisa la preparación y actualiza el stock.'
publishedAt: '2026-12-31'
updatedAt: '2026-12-31'
category: comercio
tags: ['WhatsApp', 'Google Sheets', 'planilla de pedidos', 'stock', 'plantillas CSV']
related:
  - plantilla-pedidos-mayoristas-whatsapp
  - consultar-stock-tomar-pedidos-whatsapp
  - integrar-pedidos-whatsapp-sistema-gestion
faq:
  - q: '¿Puedo usar las plantillas de pedidos sin tener una cuenta en Atende?'
    a: 'Sí. Descargá los dos CSV e importalos en Google Sheets. Si cargás a mano, asignale una referencia distinta a cada compra. Para que el asistente de Atende agregue filas necesitás un plan con IA, WhatsApp conectado y permiso para anotar en la planilla.'
  - q: '¿Por qué no puedo elegir «Consultar y anotar» en Atende?'
    a: 'Revisá si administrás el espacio y si la cuenta de Google conectada puede editar el archivo. La primera fila tiene que incluir una columna llamada Referencia y otra para los datos del pedido. Si sumaste esa columna, tocá «Ya la agregué». Si la opción no aparece, consultanos por la disponibilidad en tu espacio.'
  - q: '¿El pedido descuenta stock automáticamente en Google Sheets?'
    a: 'No. Con estas plantillas Atende consulta el catálogo y agrega una fila en Pedidos. Tu equipo actualiza las cantidades. Para reservar mercadería en tu sistema de inventario hace falta una conexión a medida que confirme esa operación.'
  - q: '¿Puedo probar la carga de un pedido en el chat de prueba?'
    a: 'El chat de prueba de Atende puede consultar las planillas. Para comprobar que se agrega una fila hace falta una conversación de WhatsApp con el asistente activo y la escritura habilitada. Usá una copia separada de tus pedidos reales.'
sources:
  - title: 'Ayuda de Google sobre cómo importar archivos en Hojas de cálculo'
    url: 'https://support.google.com/docs/answer/12236443?hl=es'
    checkedAt: '2026-12-31'
---
## Descargá las dos plantillas para Google Sheets

- [Descargar catálogo con stock de ejemplo (CSV)](/plantillas/catalogo-whatsapp.csv). Cada fila representa una presentación que vendés.
- [Descargar planilla de pedidos de WhatsApp (CSV)](/plantillas/pedidos-whatsapp.csv). Cada fila reúne todos los artículos de una compra.

Para compartir los precios con un cliente sin mostrarle las existencias, armá una copia con las columnas de producto y precio. Pegalas en el [creador de listas de precios para WhatsApp](/crear-lista-de-precios). El catálogo de stock queda para el equipo.

Podés usarlas a mano o conectarlas a Atende. En los dos casos, el dato clave es la unidad de venta. Si una cafetería te pide 100 vasos y vendés paquetes de 50, el pedido tiene que decir **2 paquetes de 50 vasos**. Así el depósito sabe qué preparar y vos sabés cuánto descontar.

Si querés que el comprador elija las cantidades, pegá esas dos columnas en el [creador de catálogos para pedidos por WhatsApp](/formulario-de-pedidos-whatsapp). Cuando cambien los precios de la hoja, generá un link nuevo.

## Cómo armar la planilla sin pisar tus datos

1. Abrí una hoja de cálculo nueva. En **Archivo → Importar → Subir**, elegí el primer CSV. Insertalo en una pestaña nueva y usá la coma como separador.
2. Repetí el paso con el segundo archivo. Llamá **Catálogo** y **Pedidos** a las pestañas. Revisá que cada una tenga cuatro columnas y los títulos en la primera fila.
3. Dejá filas vacías al final para las próximas compras. Antes de usar la planilla con clientes, borrá los dos pedidos de ejemplo y reemplazá los productos y las cantidades por los de tu negocio.

En Catálogo, usá nombres distintos para cada tamaño. «Vaso térmico 250 ml» y «Vaso térmico 350 ml» tienen su propio código y su propio stock. Con un solo renglón que diga «Vaso térmico» podrías ofrecer el tamaño agotado.

## Qué conectar en Atende y qué permiso darle

Desde **Asistente → Planillas**, conectá tu cuenta de Google y elegí el archivo. Guardá una pestaña por vez. Para la segunda, tocá **Conectar otra planilla** y volvé a elegir el mismo archivo.

| Pestaña | Permiso | Qué escribir en «¿Para qué la usa?» |
| --- | --- | --- |
| Catálogo | Solo consultar | Buscar el producto por nombre completo y consultar cuántos paquetes quedan. |
| Pedidos | Consultar y anotar | Anotar una fila por compra aceptada con el detalle y la sucursal de retiro. |

Atende completa **Referencia** cuando registra la compra. En **Detalle** van los códigos, las cantidades y las presentaciones. Tu equipo completa **Estado** a medida que prepara y entrega el pedido. Como el asistente también puede consultar la pestaña, dejá los datos personales y las notas privadas fuera de estas plantillas.

En el contexto del asistente, probá con una instrucción como esta.

> Consultá el catálogo antes de ofrecer cantidades. Si falta el tamaño, preguntalo. Resumí los artículos y la sucursal de retiro. Esperá que el cliente acepte antes de anotar el pedido. Confirmá la carga solo si recibís la referencia y compartila en el chat. Si pide cambiar una compra ya registrada, pasá la conversación al equipo.

## Cómo queda un pedido con dos productos

Ejemplo ilustrativo con las dos pestañas conectadas y WhatsApp activo. La cafetería ya conoce las condiciones de compra.

> Cliente — Necesito 100 vasos térmicos de 250 ml con sus tapas. Retiro en Centro.
>
> Asistente — Hay stock. Serían 2 paquetes de 50 vasos y 2 de 50 tapas para retirar en Centro. ¿Lo anoto así?
>
> Cliente — Sí, anotá el pedido.
>
> Asistente — Listo, registré los 2 paquetes de vasos y los 2 de tapas para Centro. Tu referencia es EJEMPLO-01.

Buscá esa referencia en la plantilla de pedidos. Vas a encontrar los códigos VT250 y TT250 juntos en **Detalle**. La referencia de una compra real la genera Atende. Tu equipo puede copiarla del chat y buscarla en la planilla, incluso si dos clientes pidieron lo mismo.

El catálogo sigue mostrando tres paquetes de vasos y seis de tapas. Si el depósito aparta los del pedido, le queda **un paquete de vasos y cuatro de tapas** para vender. Quien controla el stock tiene que actualizar ambas filas. Si varios locales venden las últimas unidades a la vez, revisá cómo [conectar tu sistema de gestión](/blog/integrar-pedidos-whatsapp-sistema-gestion) para que pueda reservarlas.

## Tres pruebas antes de tomar pedidos reales

| Qué probar | Qué revisar |
| --- | --- |
| Preguntá por vasos de 350 ml en el chat de prueba. | El catálogo marca cero. El asistente debería aclarar el faltante. |
| Preguntá por vasos de 250 ml, cambiá el stock de 3 a 1 y volvé a consultar. | La segunda respuesta debería reflejar la cantidad nueva. El chat de prueba no agrega filas. |
| Con WhatsApp conectado, hacé un pedido de prueba en una copia con stock suficiente. | Después de aceptar el resumen, buscá una sola fila nueva con el detalle acordado y la misma referencia que recibiste en WhatsApp. |

Si falta la confirmación, revisá la planilla antes de repetir la carga. Sin la conexión a Google Sheets, el asistente reúne los datos en el chat y tu equipo registra y confirma el pedido. Para ese caso también tenés una [plantilla de mensaje para pedir cantidades y presentaciones](/blog/plantilla-pedidos-mayoristas-whatsapp).
