import { money } from '../lib/tool-numbers';

export const toolCards = [
  { id: 'quote', name: 'Generador de presupuestos', detail: 'Sumá materiales y mano de obra. Compartí el detalle por WhatsApp o guardalo en PDF.' },
  { id: 'price', name: 'Calculadora de precio de venta', detail: 'Calculá cuánto cobrar o cuánto te queda después de pagar la comisión.' },
  { id: 'list', name: 'Creador de listas de precios', detail: 'Actualizá toda la lista con un aumento o descuento. Copiala o imprimila.' },
  { id: 'qr', name: 'Generador de código QR', detail: 'Creá un cartel para tu menú, catálogo, página de reservas o reseñas.' },
  { id: 'linkGenerator', name: 'Generador de link de WhatsApp', detail: 'Abrí un chat con tu negocio desde Instagram con un mensaje ya escrito.' },
] as const;

export type ToolId = typeof toolCards[number]['id'];

export const toolDetails = {
  price: {
    heading: 'Calculadora de precio de venta',
    intro: 'Calculá cuánto cobrar por producto o revisá el margen de una venta.',
    faq: [
      {
        q: '¿Cómo calculo el precio de venta de un producto?',
        a: `Ingresá el costo por unidad y el porcentaje de la venta que querés conservar. Si pagás una comisión por cobrar, sumala en el último campo. Por ejemplo, con ${money(7000)} de costo, 25 % de margen y 5 % de comisión, el precio es ${money(10000)}. La comisión es de ${money(500)} y te quedan ${money(2500)} por unidad.`,
      },
      {
        q: '¿Qué diferencia hay entre margen y recargo?',
        a: `El margen se calcula sobre el precio de venta. El recargo se calcula sobre el costo. Si algo te cuesta ${money(8000)} y lo vendés a ${money(10000)} sin comisión, ganás ${money(2000)}. Eso representa un margen del 20 % y un recargo del 25 %.`,
      },
      {
        q: '¿Qué fórmula usa la calculadora?',
        a: 'El precio se obtiene dividiendo el costo por la parte del precio que queda para cubrirlo. Si el margen es 25 % y la comisión 5 %, dividís el costo por 0,70. La suma de ambos porcentajes tiene que ser menor que 100 %. El resultado y la comisión se redondean al centavo.',
      },
      {
        q: '¿Cómo compruebo si me conviene un precio que ya estoy cobrando?',
        a: 'Elegí «Margen actual», cargá el costo y el precio que pagó el cliente. Completá la comisión si corresponde. El resultado descuenta solo los costos que ingresaste. Los impuestos y gastos fijos que queden fuera del cálculo pueden cambiar el resultado de tu negocio.',
      },
    ],
    guide: { href: '/blog/listas-precios-clientes-mayoristas-whatsapp', label: 'Cómo aplicar el precio que corresponde a cada cliente' },
    next: ['list', 'quote'],
  },
  quote: {
    heading: 'Generador de presupuestos',
    intro: 'Armá una cotización en pesos para compartir por WhatsApp o guardar en PDF.',
    faq: [
      {
        q: '¿Cómo hago un presupuesto para enviar por WhatsApp?',
        a: 'Escribí el producto o servicio, la cantidad y el precio por unidad. Agregá otros renglones si corresponde. Podés incluir tu negocio, el cliente, un número de presupuesto y las condiciones. Tocá «Crear presupuesto», revisá el total y elegí «Copiar para WhatsApp». Pegalo en el chat del cliente antes de enviarlo.',
      },
      {
        q: '¿Cómo se presupuesta un trabajo con materiales y mano de obra?',
        a: `Separá cada concepto. Si usás dos latas de pintura de ${money(18000)} y trabajás cuatro horas a ${money(12000)} la hora, los subtotales son ${money(36000)} y ${money(48000)}. El presupuesto suma ${money(84000)}. En condiciones podés indicar hasta cuándo mantenés ese precio y si incluye el traslado.`,
      },
      {
        q: '¿Cómo guardo el presupuesto en PDF?',
        a: 'Tocá «Imprimir / PDF». En la ventana de impresión del navegador elegí «Guardar como PDF» si tu dispositivo ofrece esa opción. Desactivá los encabezados y pies de página del navegador para quitar la dirección web y la fecha de impresión. El documento incluye el detalle, el total y los datos que completaste.',
      },
      {
        q: '¿Puedo editar el presupuesto después de generarlo?',
        a: 'Sí. Elegí «Editar presupuesto» mientras tengas abierta la herramienta, corregí los datos y volvé a crearlo. Guardá una copia antes de recargar o cerrar la página. Cada presupuesto se arma en tu navegador.',
      },
    ],
    guide: { href: '/blog/cotizaciones-por-whatsapp-automaticas', label: 'Cómo automatizar cotizaciones por WhatsApp' },
    next: ['price', 'list'],
  },
  list: {
    heading: 'Creador de listas de precios',
    intro: 'Pegá tu lista, ajustá los precios y compartila por WhatsApp o en PDF.',
    faq: [
      {
        q: '¿Cómo hago una lista de precios desde Excel o Google Sheets?',
        a: 'Seleccioná dos columnas contiguas, la primera con productos o servicios y la segunda con precios en pesos. Copiá y pegá las celdas en el recuadro. Podés probar con «Usar ejemplo». Para mantener los importes originales, elegí «Sin cambios» y tocá «Crear lista».',
      },
      {
        q: '¿Cómo aumento todos los precios en un porcentaje?',
        a: `En «Ajuste» elegí «Aumento» y escribí el porcentaje. Un producto de ${money(4500)} con un aumento del 10 % queda en ${money(4950)}. Con «Descuento», el mismo 10 % lo deja en ${money(4050)}. Cada cálculo parte de la lista original y redondea cada precio al centavo.`,
      },
      {
        q: '¿Qué datos ve el cliente?',
        a: 'Al copiar o imprimir recibe los nombres y los precios finales en pesos, junto con el nombre del negocio si lo agregaste. El ajuste queda en la pantalla de trabajo. Verificá las presentaciones, por ejemplo, si el precio corresponde a una unidad o a una caja.',
      },
      {
        q: '¿Cómo guardo mi lista de precios en PDF?',
        a: 'Después de crear la lista, tocá «Imprimir / PDF» y seleccioná «Guardar como PDF» si está disponible en el navegador. Para compartirla mediante un QR, subí el documento a una dirección pública que puedas mantener cuando cambien los precios.',
      },
    ],
    guide: { href: '/blog/pedidos-de-whatsapp-en-google-sheets', label: 'Cómo usar tu catálogo de Google Sheets para atender por WhatsApp' },
    next: ['qr', 'price'],
  },
  qr: {
    heading: 'Generador de código QR',
    intro: 'Creá un QR para tu negocio. Descargá la imagen o imprimí un cartel.',
    faq: [
      {
        q: '¿Cómo hago un código QR para el menú de mi restaurante?',
        a: 'Pegá el enlace público de tu carta o del PDF que ya subiste. Escribí «Escaneá para ver el menú» como título y tocá «Crear código QR». Imprimí el cartel o descargá la imagen para tu diseño. Antes de ponerlo en las mesas, escanealo con otro teléfono que no tenga tu sesión iniciada.',
      },
      {
        q: '¿El código QR gratis tiene vencimiento o límite de escaneos?',
        a: 'El QR es estático y contiene la dirección de destino. Atende no limita los escaneos ni agrega un enlace intermedio. El contenido sigue disponible mientras esa dirección funcione y sus permisos permitan abrirla.',
      },
      {
        q: '¿Puedo cambiar los precios sin volver a imprimir el QR?',
        a: 'Sí, si actualizás el menú o el catálogo en la misma dirección. Si el archivo nuevo tiene otro enlace, generá e imprimí otro QR. Comprobá siempre que la dirección siga siendo pública después de cambiar el archivo.',
      },
      {
        q: '¿Puedo hacer un cartel para recibir reseñas o reservas?',
        a: 'Pegá el enlace que compartís con clientes para escribir una reseña o para ver horarios. El título se incluye en el cartel imprimible. El botón «Descargar PNG» guarda el código solo, con espacio blanco alrededor para que el teléfono pueda leerlo.',
      },
    ],
    guide: { href: '/blog/como-automatizar-whatsapp-restaurantes', label: 'Cómo recibir consultas por WhatsApp en tu restaurante' },
    next: ['linkGenerator', 'list'],
  },
} as const;
