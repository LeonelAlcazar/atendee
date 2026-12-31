import { money } from '../lib/tool-numbers';

export const toolCards = [
  { id: 'orders', name: 'Pedidos por WhatsApp', detail: 'Convertí tu lista de precios en un catálogo con carrito, enlace y QR.' },
  { id: 'card', name: 'Tarjetas personales', detail: 'Imprimí ocho tarjetas por hoja con tus datos y un QR para abrir el chat.' },
  { id: 'cash', name: 'Arqueo y cierre de caja', detail: 'Contá billetes, detectá diferencias y guardá el cierre de cada turno.' },
  { id: 'welcome', name: 'Bienvenida y ausencia', detail: 'Creá tres mensajes para WhatsApp Business con el tono de tu negocio.' },
  { id: 'gift', name: 'Tarjetas de regalo', detail: 'Diseñá un vale con dedicatoria, código y un importe o servicio a elección.' },
  { id: 'flow', name: 'Flujo de caja mensual', detail: 'Proyectá ingresos y egresos, identificá meses en rojo y descargá la planilla.' },
  { id: 'collection', name: 'Recordatorio de pago', detail: 'Prepará un mensaje según el vencimiento y elegí cómo pedir el pago.' },
  { id: 'bio', name: 'Página de enlaces para tu bio', detail: 'Reuní WhatsApp, tu tienda y tus redes en un solo link con tus colores.' },
  { id: 'reminder', name: 'Recordatorios de turnos', detail: 'Elegí cuándo avisar y prepará un mensaje para confirmar o cambiar la cita.' },
  { id: 'quote', name: 'Generador de presupuestos', detail: 'Sumá materiales y mano de obra. Compartí el detalle por WhatsApp o guardalo en PDF.' },
  { id: 'price', name: 'Calculadora de precio de venta', detail: 'Calculá cuánto cobrar o cuánto te queda después de pagar la comisión.' },
  { id: 'list', name: 'Creador de listas de precios', detail: 'Actualizá toda la lista con un aumento o descuento. Copiala o imprimila.' },
  { id: 'qr', name: 'Generador de código QR', detail: 'Creá un cartel para tu menú, catálogo, página de reservas o reseñas.' },
  { id: 'stock', name: 'Control de stock', detail: 'Compará existencias y objetivos. Descargá la planilla para Excel y pedí los faltantes.' },
  { id: 'balance', name: 'Punto de equilibrio', detail: 'Calculá cuántas unidades necesitás vender para cubrir tus costos.' },
  { id: 'barcode', name: 'Códigos de barras', detail: 'Imprimí etiquetas con el código interno de cada producto y su precio.' },
  { id: 'draw', name: 'Sorteo por lista', detail: 'Pegá participantes, quitá duplicados y sorteá ganadores y suplentes.' },
  { id: 'linkGenerator', name: 'Generador de link de WhatsApp', detail: 'Abrí un chat con tu negocio desde Instagram con un mensaje ya escrito.' },
] as const;

export type ToolId = typeof toolCards[number]['id'];

export const toolDetails = {
  orders: {
    heading: 'Pedidos por WhatsApp',
    intro: 'Creá gratis un catálogo con carrito. Compartilo por link o imprimí el QR en tu local.',
    faq: [
      {
        q: '¿Cómo hago un formulario de pedidos para WhatsApp?',
        a: 'Completá el nombre del negocio y el celular argentino que recibe los pedidos. Pegá tu lista de precios, elegí retiro, envío o ambos y creá el catálogo. Probalo como cliente antes de compartir el link o imprimir el cartel.',
      },
      {
        q: '¿Cómo cargo productos desde Excel o Google Sheets?',
        a: 'Copiá dos columnas contiguas, una con el producto y otra con su precio en pesos. Usá una fila por variante, por ejemplo «Café 250 g» y «Café 500 g». Podés incluir hasta 18 productos. Si el enlace es muy largo para el QR, usá nombres más cortos o armá un catálogo por categoría.',
      },
      {
        q: '¿Qué recibe el comercio cuando alguien hace un pedido?',
        a: 'El cliente elige las cantidades y abre WhatsApp con el detalle, los subtotales, el total de productos y la forma de entrega. Puede editar el mensaje antes de enviarlo. El comercio confirma disponibilidad, envío y pago. Este formulario no descuenta stock ni cobra.',
      },
      {
        q: '¿Puedo editar el catálogo y automatizar la toma de pedidos?',
        a: 'Para cambiar productos o precios, cargá el link en «Editar un catálogo anterior» y compartí el nuevo enlace y su QR. La versión anterior conserva sus precios. Para automatizar, conectá a Atende tu catálogo vigente y una planilla que permita anotar pedidos. Cuando se guarda la fila, Atende confirma el registro por WhatsApp. Tu equipo supervisa cada compra.',
      },
    ],
    guide: { href: '/blog/pedidos-de-whatsapp-en-google-sheets', label: 'Cómo registrar pedidos de WhatsApp en Google Sheets' },
    next: ['list', 'stock', 'bio'],
  },
  card: {
    heading: 'Tarjetas personales para imprimir',
    intro: 'Diseñá tu tarjeta gratis. Agregá un QR de WhatsApp y guardá ocho copias en una hoja A4.',
    faq: [
      {
        q: '¿Cómo hago una tarjeta de presentación gratis?',
        a: 'Escribí tu nombre o el de tu empresa. Sumá un celular de WhatsApp o un correo y elegí el diseño. Podés incluir también tu cargo o rubro y tu sitio web. Revisá el resultado y elegí «Imprimir / PDF».',
      },
      {
        q: '¿Cuántas tarjetas personales entran en una hoja A4?',
        a: 'Esta plantilla prepara ocho tarjetas de 90 × 50 mm, en dos columnas y cuatro filas. Elegí papel A4 vertical y escala del 100 %. Desactivá encabezados y pies de página. Hacé una prueba y medí una tarjeta antes de imprimir más hojas.',
      },
      {
        q: '¿Qué hace el QR de la tarjeta?',
        a: 'Si activás el QR, la persona que lo escanea puede abrir un chat de WhatsApp con el número de tu tarjeta. Probalo con otro teléfono y verificá el destino. Cada persona decide si envía un mensaje.',
      },
      {
        q: '¿Cómo comparto mis datos como contacto del teléfono?',
        a: 'Descargá el archivo de contacto en formato vCard y compartilo con quien te lo pida. Al abrir el archivo .vcf en una aplicación de contactos compatible, la persona puede revisar los datos y guardarlos en su agenda.',
      },
    ],
    guide: { href: '/blog/registrar-leads-de-whatsapp-en-google-sheets', label: 'Cómo registrar las consultas de nuevos contactos' },
    next: ['bio', 'linkGenerator', 'gift'],
  },
  cash: {
    heading: 'Arqueo y cierre de caja',
    intro: 'Contá el efectivo, comparalo con las ventas y descargá gratis el cierre del día.',
    faq: [
      {
        q: '¿Qué es un arqueo de caja y cómo se hace?',
        a: 'El arqueo compara el efectivo que debería haber en caja con el dinero que contaste. Para hacerlo, anotá el fondo de apertura, las ventas en efectivo y los demás movimientos del turno. Ingresá el total contado o cargá la cantidad de billetes y monedas de cada valor.',
      },
      {
        q: '¿Cómo calculo si falta o sobra dinero en caja?',
        a: `Al saldo inicial sumale ventas en efectivo y otros ingresos. Restale retiros y gastos pagados en efectivo. Si esperabas ${money(52000)} y contaste ${money(51500)}, faltan ${money(500)}. Si contaste ${money(52500)}, sobran ${money(500)}. Revisá los movimientos antes de guardar el cierre.`,
      },
      {
        q: '¿Dónde anoto las ventas por transferencia, tarjeta o QR?',
        a: 'Registralas en los medios de pago que corresponden. Suman a las ventas del turno y quedan fuera del conteo de efectivo. Si una transferencia se hizo con QR, elegí una sola categoría para evitar contarla dos veces.',
      },
      {
        q: '¿Cómo guardo cada cierre diario?',
        a: 'Podés copiar el resumen para compartirlo con tu equipo o imprimir el informe y elegir «Guardar como PDF» en el navegador. Conservá una copia antes de salir. Para trabajar por turnos, hacé un cierre por cada responsable.',
      },
    ],
    guide: { href: '/blog/recordatorios-de-pago-por-whatsapp-desde-google-sheets', label: 'Cómo avisar a los clientes con saldos pendientes' },
    next: ['flow', 'collection', 'balance'],
  },
  flow: {
    heading: 'Flujo de caja mensual',
    intro: 'Proyectá tus cobros y pagos. Descargá gratis la planilla para Excel.',
    faq: [
      {
        q: '¿Cómo hago un flujo de caja en Excel?',
        a: 'Elegí el primer mes e ingresá el dinero disponible al inicio. Cargá los cobros y pagos de cada mes, hasta completar el período que quieras comparar. Calculá el flujo y descargá el archivo CSV. Al abrirlo en Excel o Google Sheets, elegí punto y coma como separador si los datos quedan en una sola columna.',
      },
      {
        q: '¿Cómo se calcula el saldo final de cada mes?',
        a: `Sumá los ingresos al saldo inicial y restá los egresos. Si arrancás con ${money(30000)}, cobrás ${money(80000)} y pagás ${money(95000)}, cerrás con ${money(15000)}. Ese importe pasa a ser el saldo inicial del mes siguiente.`,
      },
      {
        q: '¿En qué mes cargo una venta que cobro más adelante?',
        a: 'Para proyectar el efectivo disponible, anotá el ingreso en el mes en que esperás cobrarlo. Si vendiste en marzo y el cliente paga en abril, el cobro va en abril. Registrá también cada gasto en el mes en que vas a pagarlo.',
      },
      {
        q: '¿Cómo interpreto un mes en rojo?',
        a: 'Un saldo final negativo indica que los pagos acumulados superarían el dinero disponible según los datos que cargaste. Mirá qué cobros o pagos cambian ese mes y probá otras fechas. El cálculo mensual no muestra faltantes de dinero dentro de un mismo mes.',
      },
    ],
    guide: { href: '/blog/recordatorios-de-pago-por-whatsapp-desde-google-sheets', label: 'Cómo preparar los avisos de vencimiento desde una planilla' },
    next: ['cash', 'balance', 'collection'],
  },
  welcome: {
    heading: 'Mensajes para WhatsApp Business',
    intro: 'Creá gratis tres versiones de tu mensaje de bienvenida o ausencia. Elegí una, editala y copiala.',
    faq: [
      {
        q: '¿Cómo escribo un mensaje de bienvenida para mi negocio?',
        a: 'Nombrá tu negocio y pedí el dato que te ayuda a avanzar. Para una tienda, por ejemplo, «Hola, somos Lino. ¿Qué modelo y talle estás buscando?». Elegí el tipo de consulta y el tono para adaptar el saludo a tus clientes.',
      },
      {
        q: '¿Qué pongo en el mensaje de ausencia de WhatsApp Business?',
        a: 'Incluí el horario de atención y qué puede dejar escrito el cliente. Por ejemplo, «Gracias por escribir al Taller Sur. Atendemos de lunes a viernes de 9 a 18. Dejanos el modelo de tu equipo y qué falla notaste». Evitá prometer un tiempo de respuesta que tu equipo no pueda cumplir.',
      },
      {
        q: '¿Cómo uso el texto como respuesta automática?',
        a: 'Copiá la versión que elegiste. En las herramientas para la empresa de WhatsApp Business, buscá el mensaje de bienvenida o ausencia, pegá el texto y revisá cuándo y a quién se envía. Guardá la configuración y probala desde otro teléfono.',
      },
      {
        q: '¿Cómo hago para que el asistente resuelva la consulta después del saludo?',
        a: 'Elegí «Configurar en Atende» y completá la información de tu negocio. Con una planilla conectada, Atende puede consultar precios y anotar una solicitud. Recién cuando la planilla guarda el dato, confirma el registro al cliente. Vos elegís qué casos pasan a tu equipo.',
      },
    ],
    guide: { href: '/blog/mensajes-automaticos-whatsapp-negocios', label: 'Ver más ejemplos de mensajes para WhatsApp Business' },
    next: ['linkGenerator', 'orders', 'reminder'],
  },
  collection: {
    heading: 'Recordatorio de pago por WhatsApp',
    intro: 'Escribí un aviso de vencimiento amable. Personalizalo y copialo gratis.',
    faq: [
      {
        q: '¿Cómo le recuerdo a un cliente que tiene un pago pendiente?',
        a: 'Identificá tu negocio, nombrá el concepto y agregá la fecha de vencimiento. Antes de enviar, revisá que el pago siga pendiente y que el número sea el correcto. Si el cliente ya pagó, evitá enviarle otro aviso.',
      },
      {
        q: '¿Qué mensaje puedo enviar antes del vencimiento?',
        a: 'Usá una frase corta con una fecha concreta. Por ejemplo, «Hola, Sofi. Te escribimos desde Estudio Sur para recordarte que la cuota de abril vence el 10 de abril. Si ya pagaste, podés dejar de lado este mensaje».',
      },
      {
        q: '¿Qué cambia cuando la fecha de pago ya pasó?',
        a: 'El generador compara la fecha que ingresaste con el día actual en Argentina y propone un aviso antes, el día del vencimiento o después. Podés elegir otra versión y editarla. La fecha por sí sola no permite saber si una deuda sigue pendiente.',
      },
      {
        q: '¿Cómo automatizo recordatorios de pago desde Google Sheets?',
        a: 'Elegí «Configurar en Atende». En tu espacio conectá la planilla, filtrá las filas con pagos pendientes y revisá los destinatarios antes de programar la regla. Atende vuelve a leer la planilla en cada ejecución. Tu equipo verifica los pagos y actualiza los saldos.',
      },
    ],
    guide: { href: '/blog/recordatorios-de-pago-por-whatsapp-desde-google-sheets', label: 'Cómo programar los mensajes según el saldo de cada cliente' },
    next: ['flow', 'cash', 'welcome'],
  },
  gift: {
    heading: 'Tarjetas de regalo para tu negocio',
    intro: 'Diseñá una gift card gratis por un importe o un servicio. Imprimila o guardala en PDF.',
    faq: [
      {
        q: '¿Cómo creo una tarjeta de regalo personalizada?',
        a: 'Ingresá tu negocio y el nombre de quien recibe el regalo. Elegí un importe en pesos o escribí el servicio que incluye. Ingresá tu código de control. La dedicatoria es opcional. Elegí el diseño y creá la tarjeta.',
      },
      {
        q: '¿Puedo regalar una experiencia en lugar de un importe?',
        a: 'Sí. Elegí la opción de servicio y escribí exactamente qué incluye el vale. Por ejemplo, «Desayuno para dos personas» o «Taller de cerámica de dos horas». Así tu equipo y quien recibe la tarjeta conocen el alcance del regalo.',
      },
      {
        q: '¿Cómo envío una gift card por WhatsApp?',
        a: 'Elegí «Imprimir / PDF» y guardá el documento en tu dispositivo. Adjuntalo al chat del destinatario o copiá el texto del regalo. Revisá el código, el nombre y las condiciones de tu negocio antes de enviarlo.',
      },
      {
        q: '¿Cómo controlo el canje de los vales?',
        a: 'Asigná un código distinto a cada tarjeta y anotá qué incluye en tu registro. Cuando alguien la presente, verificá que el código pertenezca a tu comercio y esté disponible. Registrá el canje en ese momento. El generador crea el diseño y el texto. Tu negocio gestiona la emisión y los canjes.',
      },
    ],
    guide: { href: '/blog/como-automatizar-whatsapp-peluquerias', label: 'Cómo atender consultas de servicios y horarios por WhatsApp' },
    next: ['card', 'draw', 'bio'],
  },
  bio: {
    heading: 'Creá tu link en bio',
    intro: 'Juntá WhatsApp, tu tienda y tus redes en una página gratis para tu perfil.',
    faq: [
      {
        q: '¿Cómo pongo varios enlaces en mi bio de Instagram?',
        a: 'Escribí tu nombre o el de tu negocio, elegí un color y agregá un botón por destino. Poné primero lo que querés que hagan tus visitas, por ejemplo «Ver catálogo». Copiá el link completo y pegalo como enlace externo en tu perfil. Abrilo desde otro teléfono y probá cada botón.',
      },
      {
        q: '¿Cómo agrego un botón para que me escriban por WhatsApp?',
        a: 'Creá un enlace con tu número y un mensaje como «Hola, vengo de Instagram y quiero consultar por un producto». Pegalo en Dirección del enlace y usá «Escribime por WhatsApp» como título. Podés sumar hasta seis botones con direcciones públicas que empiecen con https://.',
      },
      {
        q: '¿Necesito una cuenta para crear mi página de enlaces?',
        a: 'La página se arma gratis en tu navegador. El link lleva el diseño y los destinos después del signo #. Compartilo completo y usá solo información pública. Cualquier persona que reciba el enlace puede abrirlo y reenviarlo.',
      },
      {
        q: '¿Cómo actualizo mi página si cambia un enlace?',
        a: 'Volvé a abrir el editor y elegí «Editar un link anterior». Pegá tu link completo, cambiá lo que necesites y reemplazá el enlace de tu perfil por el nuevo. La versión anterior conserva sus botones originales.',
      },
    ],
    guide: { href: '/blog/registrar-leads-de-whatsapp-en-google-sheets', label: 'Cómo registrar las consultas que llegan por WhatsApp' },
    next: ['orders', 'card', 'linkGenerator'],
  },
  reminder: {
    heading: 'Recordatorios de turnos por WhatsApp',
    intro: 'Prepará un aviso gratis con el nombre del cliente, la fecha y la hora del turno.',
    faq: [
      {
        q: '¿Cómo le recuerdo un turno a un cliente por WhatsApp?',
        a: 'Ingresá el nombre de tu negocio y el horario del turno en Argentina. Elegí cuándo querés avisarle y tocá «Preparar recordatorio». Revisá el texto y la hora sugerida. Podés copiar el mensaje o abrir el chat con el número argentino que ingresaste. Vos decidís cuándo enviarlo.',
      },
      {
        q: '¿Qué puedo escribir para que me confirmen la asistencia?',
        a: 'Incluí los datos necesarios para reconocer la cita y una pregunta breve. Por ejemplo, «Hola, Sol. Te recordamos tu turno en Estudio Norte el jueves a las 16. ¿Confirmás que venís o necesitás cambiar el horario?». Evitá incluir datos sensibles.',
      },
      {
        q: '¿Puedo programar recordatorios automáticos desde acá?',
        a: 'Este generador sirve para preparar y enviar avisos a mano. Para automatizarlos elegí «Configurar en Atende», creá tu espacio, conectá WhatsApp y activá los recordatorios de Turnos. Con esa configuración, Atende envía el aviso unas 24 horas antes del turno. Tu equipo puede seguir la conversación.',
      },
      {
        q: '¿Qué pasa si el horario sugerido ya pasó?',
        a: 'Si el turno todavía está por empezar, podés copiar el texto y avisar ahora. La anticipación que elegís acá se usa para calcular la sugerencia manual. El alta en Atende lleva esa preferencia, sin el nombre del cliente, su teléfono ni la fecha del turno.',
      },
    ],
    guide: { href: '/blog/cuando-enviar-recordatorio-de-turnos', label: 'Cuándo conviene enviar un recordatorio de turno' },
    next: ['welcome', 'collection', 'linkGenerator'],
  },
  stock: {
    heading: 'Control de stock',
    intro: 'Calculá qué reponer y descargá gratis tu inventario para Excel.',
    faq: [
      {
        q: '¿Cómo hago un control de stock en Excel?',
        a: 'Usá una fila por presentación y tres columnas en este orden. Primero el nombre del producto, después la cantidad disponible y al final la que querés tener. Pegá las celdas acá y calculá la reposición. Podés revisar hasta 500 productos por vez.',
      },
      {
        q: '¿Cómo calculo la cantidad que tengo que pedir?',
        a: 'Al objetivo se le resta la cantidad actual. Si querés tener 12 paquetes de café y quedan 4, te faltan 8. Si ya tenés 12 o más, la reposición es cero. Antes de pedir, revisá si hay entregas en camino y si el proveedor vende por caja.',
      },
      {
        q: '¿Qué incluye la planilla gratis?',
        a: 'El archivo CSV incluye el inventario completo y una columna con lo que falta. Abrilo en Excel o Google Sheets. Si todo aparece en una columna, elegí punto y coma como separador al importar. Podés volver a pegar las filas con nuevas existencias para recalcular los faltantes.',
      },
      {
        q: '¿Cómo comparto los faltantes con un proveedor?',
        a: 'Copiá el texto para WhatsApp y revisá las cantidades antes de enviarlo. La herramienta trabaja con las filas que pegaste. Cuando recibas mercadería o hagas una venta, actualizá el stock en tu planilla.',
      },
    ],
    guide: { href: '/blog/consultar-stock-tomar-pedidos-whatsapp', label: 'Cómo consultar stock al tomar pedidos por WhatsApp' },
    next: ['barcode', 'list', 'orders'],
  },
  barcode: {
    heading: 'Generador de código de barras',
    intro: 'Creá etiquetas gratis para tus productos. Imprimilas o descargá el código en PNG.',
    faq: [
      {
        q: '¿Cómo creo un código de barras para un producto?',
        a: 'Asignale un código interno único a cada variante, por ejemplo REM-AZ-M para una remera azul talle M. Ingresalo acá, agregá el nombre y el precio si querés e indicá cuántas etiquetas necesitás. Probá una impresión con el lector de tu local antes de imprimir la tanda.',
      },
      {
        q: '¿Qué tipo de código genera la herramienta?',
        a: 'Genera CODE 128 con el identificador que escribiste. Sirve para uso interno si tu lector y tu sistema admiten este formato. Para que aparezca el producto al escanear, guardá el mismo código en tu catálogo. La herramienta no asigna identificadores comerciales GTIN ni genera EAN-13.',
      },
      {
        q: '¿El precio queda grabado en las barras?',
        a: 'Las barras representan solo el código interno. El nombre y el precio se imprimen como texto en la etiqueta. Si cambia el precio, actualizalo en el sistema y volvé a imprimir la etiqueta si muestra el importe.',
      },
      {
        q: '¿Cómo descargo o imprimo las etiquetas gratis?',
        a: 'Descargá un PNG con las barras y sus márgenes blancos para usar en tu diseño. Para imprimir hasta 50 etiquetas con los datos del producto, elegí «Imprimir / PDF». Conservá el espacio blanco a los costados y evitá estirar la imagen.',
      },
    ],
    guide: { href: '/blog/consultar-stock-tomar-pedidos-whatsapp', label: 'Cómo distinguir códigos y presentaciones en un pedido' },
    next: ['stock', 'qr'],
  },
  balance: {
    heading: 'Punto de equilibrio',
    intro: 'Calculá gratis cuántas unidades tenés que vender para cubrir los costos del mes.',
    faq: [
      {
        q: '¿Cómo se calcula el punto de equilibrio de un negocio?',
        a: 'Restá el costo variable de cada unidad a su precio de venta. La diferencia se llama margen de contribución. Dividí los costos fijos mensuales por esa diferencia y redondeá hacia arriba para saber cuántas unidades completas necesitás vender.',
      },
      {
        q: '¿Cuál es un ejemplo de punto de equilibrio?',
        a: `Si vendés una vianda a ${money(8000)} y gastás ${money(5000)} entre ingredientes, envase y entrega, cada venta aporta ${money(3000)}. Con ${money(300000)} de gastos fijos al mes necesitás vender 100 viandas. Si abrís 20 días, son 5 por día en promedio.`,
      },
      {
        q: '¿Qué pasa si quiero ganar más que lo necesario para cubrir gastos?',
        a: 'Completá la ganancia que buscás para el mes. Se suma a los costos fijos antes de dividir por el aporte de cada venta. Si el precio es igual o menor que el costo variable, cada unidad deja cero o da pérdida y necesitás revisar los importes.',
      },
      {
        q: '¿Me sirve si vendo varios productos o servicios?',
        a: 'Usá una unidad comparable, como un servicio por hora o una canasta que solés vender en la misma proporción. Si cambia la mezcla de ventas o suben los costos, volvé a calcular. Incluí las comisiones por cobro en el costo variable de cada venta.',
      },
    ],
    guide: { href: '/blog/cotizaciones-por-whatsapp-automaticas', label: 'Cómo cotizar con los precios de tu negocio por WhatsApp' },
    next: ['price', 'quote', 'flow'],
  },
  draw: {
    heading: 'Sorteo online gratis',
    intro: 'Pegá tu lista de Instagram o WhatsApp y sorteá ganadores y suplentes.',
    faq: [
      {
        q: '¿Cómo hago un sorteo de Instagram gratis?',
        a: 'Reuní los usuarios que cumplieron las condiciones de tu publicación y pegá uno por línea. Revisá el total de participantes, elegí cuántos ganadores y suplentes querés y hacé el sorteo. La herramienta usa la lista que vos preparás. No accede a tu cuenta ni lee comentarios de Instagram.',
      },
      {
        q: '¿Cómo se evitan los nombres repetidos?',
        a: 'La lista se compara sin distinguir mayúsculas ni la arroba inicial. Si escribís @MiTienda y mitienda, participan una sola vez. Si dos personas se llaman igual, agregá identificadores distintos antes de sortear, por ejemplo el número de cupón de cada una.',
      },
      {
        q: '¿Puede salir dos veces la misma persona?',
        a: 'Cada entrada única tiene la misma probabilidad de salir y se retira del grupo después de ser elegida. Los suplentes salen entre los participantes restantes. Usá un solo identificador por persona si tus condiciones permiten una participación por cliente.',
      },
      {
        q: '¿Cómo comparto quién ganó?',
        a: 'Copiá el resultado y pegalo en el canal donde anunciaste el sorteo. Si necesitás dejar constancia del proceso, podés grabar tu pantalla desde la revisión de la lista. Evitá publicar teléfonos o datos privados de los participantes.',
      },
    ],
    guide: { href: '/blog/mensajes-automaticos-whatsapp-negocios', label: 'Cómo preparar mensajes de bienvenida para nuevos clientes' },
    next: ['gift', 'bio', 'linkGenerator'],
  },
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
    next: ['balance', 'list', 'quote'],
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
    next: ['orders', 'stock', 'price'],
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
    next: ['orders', 'card', 'linkGenerator'],
  },
} as const;
