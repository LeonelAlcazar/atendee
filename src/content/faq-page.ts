import type { FaqItem } from './faq';
import { definition, namesakeAnswer, whatsappConnection } from './que-es-atende';
import { site } from './site';

export type FaqGroup = {
  id: string;
  title: string;
  next?: { href: string; label: string };
  items: FaqItem[];
};

// Operational questions about Atende only. Generic "qué es un bot" answers
// belong in the guides. Answers are plain text: the same objects feed the page
// and the FAQ schema, and the site audit compares them.
export const faqGroups: FaqGroup[] = [
  {
    id: 'atende',
    next: { href: '/que-es-atende', label: 'Ver la ficha de Atende' },
    title: 'Qué es Atende',
    items: [
      {
        q: '¿Qué es Atende?',
        a: definition,
      },
      {
        q: '¿Atende es lo mismo que Atendium o AtiendeApp?',
        a: namesakeAnswer,
      },
    ],
  },
  {
    id: 'numero',
    title: 'Tu número y la conexión',
    next: { href: '/que-es-atende#conexion', label: 'Ver cómo empezar con Atende' },
    items: [
      {
        q: '¿Atende funciona con el número que ya tengo?',
        a: 'Cada espacio conecta un número. Si tu número de WhatsApp Business cumple los requisitos, tus clientes pueden seguir escribiéndote ahí. Revisá la disponibilidad antes de elegir un plan.',
      },
      {
        q: '¿Cómo vinculo WhatsApp con Atende desde el mismo celular sin escanear un QR?',
        a: 'En el panel de Atende, entrá a WhatsApp, elegí «Con un código», ingresá tu número con código de área y tocá «Pedir código». En WhatsApp abrí Dispositivos vinculados → Vincular un dispositivo → Vincular con el número de teléfono. Escribí ahí el código que muestra Atende.',
      },
      {
        q: '¿Cómo conecto mi WhatsApp con un QR?',
        a: 'En otra pantalla abrí el panel de Atende y entrá a WhatsApp → Con QR → Mostrar QR. En el celular de tu negocio abrí WhatsApp → Dispositivos vinculados → Vincular un dispositivo y escaneá el QR. Revisá en el panel que el número figure conectado.',
      },
      {
        q: '¿Atende usa la API oficial de Meta?',
        a: `${whatsappConnection} Si usás la API oficial, Meta le cobra sus mensajes directamente a tu negocio.`,
      },
      {
        q: '¿Qué pasos hay que seguir para empezar?',
        a: 'Creás tu espacio, le contás qué hace tu negocio y probás el asistente gratis en el chat de prueba. Cuando te convence, elegís un plan y conectás tu número desde la pantalla WhatsApp del panel.',
      },
      {
        q: '¿Qué necesito para conectar mi número?',
        a: 'Revisá qué opción te muestra la pantalla WhatsApp de tu espacio. Si usás «Conectar con Meta», necesitás acceso a la cuenta de tu negocio en Meta y al número que querés vincular.',
      },
      {
        q: '¿Apenas conecto ya les responde a mis clientes?',
        a: 'Con WhatsApp vinculado, IA activa y saldo disponible, el asistente puede responder a los contactos que escriban. Antes, cada espacio puede probarlo gratis en el chat de prueba del panel, que tiene un límite de mensajes. Esas respuestas no salen por WhatsApp. Las herramientas que uses en esa prueba pueden realizar acciones reales.',
      },
      {
        q: '¿Qué pasa si se desconecta mi WhatsApp?',
        a: 'El asistente deja de responder hasta que vuelvas a conectar. Cuando el panel detecta la desconexión, aparece un aviso en Chats. Tocá el aviso para revisar la conexión en WhatsApp.',
      },
    ],
  },
  {
    id: 'mensajes',
    next: { href: '/blog/pedidos-por-audio-whatsapp-distribuidores', label: 'Ver cómo tomar un pedido por audio' },
    title: 'Qué entiende y qué no',
    items: [
      {
        q: '¿Qué mensajes entiende Atende?',
        a: 'En un chat individual, el asistente usa el texto y, con la IA activa, la transcripción disponible de una nota de voz. Si te mandan una foto o un documento, la bandeja muestra el archivo a tu equipo. El asistente recibe el texto que lo acompaña y no interpreta su contenido.',
      },
      {
        q: '¿Qué pasa si un cliente manda un audio o una foto?',
        a: 'El audio aparece en la bandeja. Con el asistente activo, la transcripción disponible figura debajo del audio y puede servir para tomar el pedido. En Plan CRM o con el asistente apagado, tu equipo escucha la nota de voz. También podés elegir qué tipos de archivo pasan directo a tu equipo, sin respuesta del asistente.',
      },
      {
        q: '¿Responde a cualquier hora?',
        a: 'Sí, a cualquier hora, mientras el servicio y tu WhatsApp estén conectados. No es una garantía de disponibilidad, y tampoco significa que tu equipo esté atendiendo a esa hora.',
      },
      {
        q: '¿Cuánto tarda en contestar?',
        a: 'No es instantáneo y no publicamos un tiempo. El asistente espera un momento por si el contacto sigue escribiendo, junta esos mensajes y contesta una sola vez.',
      },
      {
        q: '¿De dónde saca las respuestas?',
        a: 'De lo que escribís en Contexto del asistente, de tus preguntas frecuentes y, si hay una conexión, de lo que devuelve tu sistema. Está armado para no inventar datos: si le falta algo, lo dice o deriva. Es un diseño, no una garantía.',
      },
      {
        q: '¿Se acuerda de conversaciones anteriores?',
        a: 'Tiene en cuenta la conversación en curso y las notas que guardó sobre el contacto y el negocio. No lee todo el historial ni las Notas internas de tu equipo.',
      },
      {
        q: '¿Sirve para consultas de salud?',
        a: 'Para lo administrativo, como turnos y horarios. Las consultas clínicas van a una persona: dejalo escrito en Contexto del asistente y no uses este canal para juntar datos de pacientes.',
      },
    ],
  },
  {
    id: 'equipo',
    title: 'Tu equipo y el control',
    items: [
      {
        q: '¿Cómo sigo yo una conversación?',
        a: 'Tocá «Atender yo» para pausar al asistente en ese chat. Contestar desde la bandeja o asignarte el chat no lo pausa.',
      },
      {
        q: '¿Hasta cuándo queda frenado el asistente en ese chat?',
        a: 'Mientras figure Necesita atención, responde tu equipo. Para que vuelva a responder, elegí «Devolver al asistente». Si el chat se cierra por inactividad y el contacto vuelve a escribir, empieza un nuevo ciclo.',
      },
      {
        q: '¿Cómo apago el asistente para todos los chats?',
        a: 'Podés apagar el asistente en la configuración de tu espacio. Para seguir un solo caso a mano, elegí «Atender yo» en esa conversación.',
      },
      {
        q: '¿Me avisan cuando el asistente deriva una conversación?',
        a: 'La conversación queda marcada como Necesita atención en la bandeja. Tu equipo puede asignarla a la persona que la va a seguir.',
      },
      {
        q: '¿Veo si respondió el asistente o una persona?',
        a: 'Los mensajes enviados desde la bandeja muestran el nombre de la persona cuando está disponible, o la etiqueta Equipo. Los envíos programados aparecen como Mensaje recurrente.',
      },
      {
        q: '¿Cómo busco una conversación?',
        a: 'Por contacto o teléfono, no por el texto de los mensajes. También filtrás por estado, etiqueta o responsable.',
      },
      {
        q: '¿Hay permisos por persona?',
        a: 'Cada persona entra con su cuenta. Un administrador del espacio puede invitar personas y armar equipos para distribuir la atención.',
      },
      {
        q: '¿Se puede usar desde el celular?',
        a: 'Sí. La bandeja funciona en el celu: leés, respondés y asignás desde el navegador.',
      },
    ],
  },
  {
    id: 'conexiones',
    next: { href: '/integraciones#demo', label: 'Ver cómo se registra una consulta en la demo de motos' },
    title: 'Turnos, planillas y conexiones a medida',
    items: [
      {
        q: '¿Atende reserva turnos y registra pedidos solo?',
        a: 'En WhatsApp, con Turnos activo, el asistente reserva en la agenda de tu espacio. Con una planilla de Google Sheets conectada y permiso para anotar, registra pedidos. Si usás otro sistema, revisamos qué conexión necesitás.',
      },
      {
        q: '¿Con qué sistemas se conecta?',
        a: 'Configurá Turnos o conectá Google Sheets desde el panel. Para usar otra agenda, un sistema de stock o un CRM, revisamos si permite conectarse y cotizamos el trabajo a medida.',
      },
      {
        q: '¿El asistente puede consultar o anotar en mi planilla de Google Sheets?',
        a: 'Sí. Con tu planilla conectada desde el panel, el asistente la consulta en la conversación, por ejemplo para ver un precio o un horario. Si lo permitís, también anota una fila, como un pedido o un interesado, y le confirma al contacto lo que quedó anotado.',
      },
      {
        q: '¿Cuánto cuesta una conexión?',
        a: 'Si necesitás una integración a medida, se cotiza aparte según tu sistema y la tarea. Podés conectar Google Sheets desde el panel con un plan con IA.',
      },
      {
        q: '¿Cómo sé que la reserva se hizo de verdad?',
        a: 'Con una agenda conectada, el cliente elige el jueves a las 16, la agenda guarda el turno y recién entonces Atende le escribe “Listo, te reservé el jueves a las 16”. Tu equipo puede comprobarlo en la agenda. Si falla la reserva, queda pendiente.',
      },
      {
        q: '¿Qué pasa si la conexión falla?',
        a: 'Si falla una herramienta conectada, el asistente puede seguir conversando sin ella. Antes de confirmar un turno o pedido pendiente, tu equipo debe verificar si quedó registrado en la agenda o en el sistema.',
      },
      {
        q: '¿Puede mandar recordatorios o seguimientos?',
        a: 'Sí. Si usás Turnos en Atende, activá los recordatorios en Contactos → Mensajes recurrentes. Atende avisa el día anterior a quienes tienen un turno confirmado con teléfono. Con Meta, la plantilla necesita aprobación. Si usás otra agenda, evaluamos la conexión a pedido. También podés programar textos diarios, semanales o mensuales para contactos, etiquetas o filas de una planilla de Google Sheets conectada. Quien responde BAJA deja de recibir mensajes recurrentes hasta que responda ALTA. Tu equipo decide a quién volver a escribirle.',
      },
      {
        q: '¿Tienen alguna conexión funcionando?',
        a: 'Sí. Google Sheets lo conecta cada espacio desde el panel. De las conexiones a pedido, la que podés ver andando es una demo para una concesionaria de motos: consulta stock y precios, calcula financiación y registra al interesado en Google Sheets. Es una demo, no un cliente.',
      },
      {
        q: '¿Qué es WhatsApp MCP y en qué se diferencia?',
        a: 'Deja que una aplicación de IA que vos autorizás lea tus conversaciones y mande mensajes de texto. Las conexiones van al revés: le dan acciones al asistente. WhatsApp MCP no suma ninguna, y la compatibilidad con cada aplicación todavía no está confirmada.',
      },
    ],
  },
  {
    id: 'planes',
    next: { href: '/precios#calculadora', label: 'Calcular cuántas respuestas necesita mi negocio' },
    title: 'Planes y créditos',
    items: [
      {
        q: '¿Dónde veo los precios?',
        a: 'Los planes y sus precios están publicados en la página Precios. Podés consultarlos sin crear una cuenta. Para contratar, entrá a Suscripción en tu espacio. Las conexiones con tu sistema se cotizan por separado.',
      },
      {
        q: '¿Puedo probarlo sin tarjeta?',
        a: 'Sí. Antes de elegir un plan, probá las respuestas gratis en el panel. El chat de prueba puede consultar tus planillas sin agregar filas ni reservar turnos. Para atender por WhatsApp necesitás un plan con IA y tu número conectado.',
      },
      {
        q: '¿Qué diferencia hay entre Plan CRM y los planes con IA?',
        a: 'Plan CRM es manual: bandeja, etiquetas, notas y WhatsApp MCP, sin asistente. Los planes con IA suman el asistente y cambian en la cantidad de respuestas por mes. Los nombres y precios vigentes están en la página de precios.',
      },
      {
        q: '¿Qué pasa si se terminan las respuestas y los créditos?',
        a: 'El asistente deja de responder y el contacto no recibe nada. Con un plan activo, los mensajes siguen entrando a la bandeja. Sin plan y sin créditos, dejan de entrar a Atende y el panel muestra solo Suscripción, Ajustes, Aplicaciones conectadas y el chat de prueba.',
      },
      {
        q: '¿Me avisan antes de quedarme sin respuestas?',
        a: 'Con el asistente activo y sin créditos extra, el panel muestra un aviso cuando te quedan pocas respuestas del plan. En Suscripción podés revisar el saldo y la renovación.',
      },
    ],
  },
  {
    id: 'datos',
    next: { href: '/politica-de-privacidad', label: 'Leer la política de privacidad' },
    title: 'Datos y privacidad',
    items: [
      {
        q: '¿Qué datos guarda Atende?',
        a: 'La bandeja guarda mensajes, adjuntos disponibles de chats individuales, datos del contacto, estados, etiquetas y notas del equipo. También se guarda la configuración de tu espacio y de la biblioteca de archivos.',
      },
      {
        q: '¿Guarda los audios y las fotos que mandan mis clientes?',
        a: 'Sí. Los audios, fotos, videos, documentos y stickers disponibles quedan en la bandeja. Los archivos de visualización única no se guardan. Si el asistente está apagado, el audio llega sin transcripción.',
      },
      {
        q: '¿Otro negocio puede ver mis conversaciones?',
        a: 'No. Cada espacio lee solo sus propios datos.',
      },
      {
        q: '¿Quién responde por los datos de mis contactos?',
        a: 'Tu negocio, porque es quien trata esos datos y le da instrucciones a Atende como proveedor. La Política de privacidad lo explica.',
      },
      {
        q: '¿Cómo pido acceder a mis datos, corregirlos o borrarlos?',
        a: `Escribinos a ${site.email} con el asunto “Datos personales” e indicá qué querés hacer.`,
      },
    ],
  },
];

export const faqPageItems: FaqItem[] = faqGroups.flatMap((group) => group.items);
