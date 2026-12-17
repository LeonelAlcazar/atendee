import type { Metadata } from 'next';
import { LegalDocument } from '@/components/legal/LegalDocument';
import { site } from '@/content/site';
import { createPageMetadata } from '@/lib/metadata';

const lastUpdated = '17 de diciembre de 2026';
const linkClass =
  'font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-200 hover:decoration-ink';

export const metadata: Metadata = createPageMetadata({
  title: 'Política de privacidad',
  description:
    'Política de privacidad de atende para el tratamiento de datos personales en Argentina.',
  path: '/politica-de-privacidad',
});

const sections = [
  {
    id: 'responsable',
    title: '1. Responsable y alcance',
    body: (
      <>
        <p>
          Esta política explica cómo {site.legalName} trata datos personales de
          personas que visitan {site.url}, consultan por WhatsApp o email,
          solicitan una propuesta, contratan servicios o interactúan con canales
          operados por atende.
        </p>
        <p>
          El canal de contacto para privacidad es{' '}
          <a className={linkClass} href={`mailto:${site.email}`}>
            {site.email}
          </a>
          . También podés escribirnos por WhatsApp a{' '}
          <a
            className={linkClass}
            href={`https://wa.me/${site.whatsapp.number}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.whatsapp.display}
          </a>
          .
        </p>
        <p>
          Cuando un cliente usa atende para responder mensajes de sus propios
          usuarios, clientes, pacientes, leads o contactos, ese cliente es
          responsable de contar con una base legal válida para tratar esos datos
          y para instruir a atende como proveedor tecnológico.
        </p>
      </>
    ),
  },
  {
    id: 'datos-tratados',
    title: '2. Datos que podemos tratar',
    body: (
      <p>
        La información tratada depende de cómo interactúes con el sitio o con el
        servicio. No pedimos datos sensibles para consultas comerciales y te
        recomendamos no enviarlos salvo que sean estrictamente necesarios para tu
        solicitud.
      </p>
    ),
    points: [
      'Datos identificatorios y de contacto: nombre, apellido, empresa, rol, email, teléfono, ciudad, provincia y país.',
      'Datos comerciales: rubro, necesidades del negocio, mensajes enviados, historial de consultas, propuestas, contratación, facturación y soporte.',
      'Datos de uso y técnicos: fecha y hora de interacción, páginas visitadas, dispositivo, navegador, dirección IP, registros de seguridad y eventos necesarios para operar el sitio o servicio.',
      'Datos conversacionales: mensajes, audios, archivos, etiquetas, respuestas automáticas, estados de conversación y metadatos necesarios para prestar automatización o soporte.',
      'Datos provistos por clientes para configurar el bot: horarios, servicios, catálogos, listas de precios, preguntas frecuentes, políticas comerciales e información operativa del negocio.',
    ],
  },
  {
    id: 'finalidades',
    title: '3. Finalidades del tratamiento',
    body: (
      <p>
        Tratamos datos personales con finalidades determinadas, explícitas y
        relacionadas con la operación comercial y técnica de atende.
      </p>
    ),
    points: [
      'Responder consultas, preparar demos, enviar propuestas y mantener conversaciones comerciales solicitadas.',
      'Implementar, operar, monitorear, mantener, personalizar y mejorar bots, integraciones, flujos conversacionales y soporte.',
      'Gestionar clientes, pagos, facturación, renovaciones, soporte, baja de servicios, auditoría interna y obligaciones administrativas.',
      'Prevenir abusos, fraude, accesos indebidos, incidentes de seguridad, spam o usos no autorizados del servicio.',
      'Cumplir obligaciones legales, regulatorias, contables, fiscales, contractuales o requerimientos válidos de autoridades competentes.',
      'Enviar comunicaciones operativas y comerciales relacionadas con atende, con opción de solicitar baja cuando corresponda.',
    ],
  },
  {
    id: 'base-legal',
    title: '4. Base legal y consentimiento',
    body: (
      <>
        <p>
          El tratamiento se realiza de acuerdo con la Ley 25.326 de Protección de
          Datos Personales, su normativa complementaria y los principios de
          licitud, finalidad, proporcionalidad, calidad, seguridad y
          confidencialidad.
        </p>
        <p>
          Podemos tratar datos por consentimiento, por una relación contractual o
          precontractual, por cumplimiento de obligaciones legales o porque el
          dato resulta necesario para responder una solicitud iniciada por la
          persona interesada o para prestar el servicio contratado.
        </p>
      </>
    ),
  },
  {
    id: 'terceros-transferencias',
    title: '5. Proveedores y transferencias',
    body: (
      <>
        <p>
          Podemos compartir datos con proveedores que ayudan a operar el sitio y
          los servicios, como infraestructura cloud, mensajería, WhatsApp/Meta,
          correo electrónico, pagos, facturación, soporte, analítica,
          inteligencia artificial, seguridad, asesores profesionales o
          integraciones solicitadas por clientes.
        </p>
        <p>
          Esos proveedores pueden estar radicados en Argentina o en el exterior.
          Cuando corresponda, usamos contratos, instrucciones, controles de
          acceso y medidas razonables para que traten los datos sólo para las
          finalidades autorizadas y bajo estándares compatibles con esta política.
        </p>
        <p>
          También podemos revelar información si existe una obligación legal, una
          orden válida de autoridad competente, una necesidad de proteger
          derechos propios o de terceros, o una operación societaria o comercial
          que requiera transferir activos relacionados con el servicio.
        </p>
      </>
    ),
  },
  {
    id: 'conservacion',
    title: '6. Conservación',
    body: (
      <>
        <p>
          Conservamos los datos durante el tiempo necesario para cumplir las
          finalidades informadas, prestar el servicio, atender reclamos, respaldar
          operaciones, cumplir obligaciones legales o defender derechos.
        </p>
        <p>
          Cuando los datos ya no sean necesarios, procuraremos eliminarlos,
          anonimizarlos o bloquearlos según corresponda. El cliente puede pedir
          criterios de retención específicos para su servicio cuando la
          contratación lo requiera.
        </p>
      </>
    ),
  },
  {
    id: 'seguridad',
    title: '7. Seguridad y confidencialidad',
    body: (
      <>
        <p>
          Aplicamos medidas técnicas y organizativas razonables para proteger los
          datos contra accesos no autorizados, pérdida, alteración, divulgación o
          uso indebido. Entre ellas pueden incluirse controles de acceso,
          separación de entornos, registros, backups, cifrado disponible,
          revisión de proveedores y restricciones por necesidad de conocimiento.
        </p>
        <p>
          Ningún sistema conectado a internet es completamente infalible. Si
          detectamos un incidente relevante, adoptaremos medidas de contención,
          análisis y comunicación según su alcance y la normativa aplicable.
        </p>
      </>
    ),
  },
  {
    id: 'derechos',
    title: '8. Derechos de titulares de datos',
    body: (
      <>
        <p>
          En Argentina podés ejercer los derechos de acceso, rectificación,
          actualización y supresión de tus datos personales. Para hacerlo,
          escribinos a{' '}
          <a className={linkClass} href={`mailto:${site.email}`}>
            {site.email}
          </a>{' '}
          con el asunto "Datos personales" e indicá qué derecho querés ejercer.
          Podemos pedir información razonable para verificar tu identidad.
        </p>
        <p>
          El derecho de acceso puede ejercerse gratuitamente en intervalos no
          inferiores a seis meses, salvo que acredites un interés legítimo. Las
          solicitudes de acceso se responderán dentro de los plazos legales
          aplicables y los pedidos de rectificación, actualización o supresión se
          atenderán conforme a la Ley 25.326.
        </p>
        <p>
          La Agencia de Acceso a la Información Pública, órgano de control de la
          Ley 25.326, recibe reclamos y denuncias de quienes consideren afectados
          sus derechos de datos personales.
        </p>
      </>
    ),
  },
  {
    id: 'eliminacion-de-datos',
    title: '9. Eliminación de datos',
    body: (
      <>
        <p>
          <strong>Si tenés un espacio en atende.</strong> Escribinos a{' '}
          <a className={linkClass} href={`mailto:${site.email}`}>
            {site.email}
          </a>{' '}
          desde el email de una persona administradora del espacio, con el
          asunto "Eliminación de datos", e indicá el nombre del espacio. Dentro
          de los 30 días borramos todos los datos de mensajes del espacio
          (conversaciones, mensajes, audios, transcripciones, fotos, videos y
          archivos) y toda la información de usuarios y contactos (cuentas,
          contactos, etiquetas, notas, configuración del asistente y datos de la
          conexión con WhatsApp y Meta), y te confirmamos por email cuando
          terminamos. Sólo conservamos lo que una ley nos obligue a guardar, como
          los comprobantes de facturación, y te avisamos cuáles son.
        </p>
        <p>
          <strong>Si conectaste WhatsApp con Meta.</strong> Podés cortar el
          acceso de atende cuando quieras: desde la página de WhatsApp de tu
          espacio, con la opción para desconectar, o quitando a atende de las
          apps conectadas en la configuración de tu negocio en Meta. Al
          desconectar, atende borra el acceso que Meta le dio a tu cuenta de
          WhatsApp Business y deja de enviar y recibir mensajes por esa vía. Los
          mensajes y contactos se borran como se explica arriba, dentro de los
          30 días desde tu pedido.
        </p>
        <p>
          <strong>Si le escribiste por WhatsApp a un negocio que usa atende.</strong>{' '}
          Escribinos a{' '}
          <a className={linkClass} href={`mailto:${site.email}`}>
            {site.email}
          </a>{' '}
          con el asunto "Eliminación de datos", el número desde el que
          escribiste y el nombre del negocio. Dentro de los 30 días borramos tus
          mensajes y tus datos de contacto, le avisamos al negocio y te
          confirmamos por email.
        </p>
        <p>
          Podemos pedirte información razonable para verificar que la solicitud
          es tuya. Los pedidos se atienden conforme a la Ley 25.326.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: '10. Cookies y tecnologías similares',
    body: (
      <>
        <p>
          En Inicio, Precios y Demo contamos vistas y acciones de forma agregada.
          Esta medición no usa cookies ni identificadores y no incluye datos del
          formulario, URLs completas ni parámetros de búsqueda.
        </p>
        <p>
          Si llegaste desde un anuncio o un enlace con parámetros de campaña
          (utm), los guardamos en tu navegador solo durante la visita. Si creás
          tu espacio, los enviamos a la app junto con lo que escribiste para
          armar tu asistente y el lugar del sitio desde el que empezaste, para
          saber qué canal funciona.
        </p>
        <p>
          El sitio puede usar tecnologías técnicas necesarias para funcionar,
          mantener seguridad, cargar contenido y medir rendimiento.
        </p>
        <p>
          Si aceptás las cookies publicitarias, usamos el píxel de Meta para
          medir visitas al sitio, clics para abrir WhatsApp y altas de cuentas
          en la app. Usamos esos eventos para medir nuestros anuncios. Meta
          recibe la dirección de la página, información del navegador y tu
          dirección IP, y puede usar cookies para asociar la visita con un
          anuncio. Podés cambiar tu elección en «Cookies publicitarias», al pie
          de la página.
        </p>
        <p>
          La etiqueta de Google en el sitio incluye Google Analytics y Google Ads.
          Google Analytics cuenta visitas y algunas interacciones, como el
          desplazamiento o la apertura de enlaces, con sus propias cookies de
          medición. Si aceptás las cookies publicitarias, también medimos los
          pasos para pedir una demo o registrarte. Por ejemplo, registramos qué
          campo requiere corrección, si abriste el borrador en WhatsApp o email
          y si creaste tu cuenta en la app. Estos eventos no incluyen lo que
          escribís en los formularios. Con tu permiso, Google Ads también puede
          asociar tus acciones a un anuncio. Google recibe información de la
          página y del navegador, además de tu dirección IP.
        </p>
        <p>
          Si aceptás las cookies publicitarias, Microsoft Clarity registra cómo
          navegás por el sitio, incluidos los clics y desplazamientos. Usamos
          las grabaciones de sesiones y los mapas de calor para detectar
          dificultades de uso. Microsoft puede usar cookies para reconocer
          visitas sucesivas. Podés retirar tu permiso en «Cookies publicitarias»
          al pie del sitio.
        </p>
        <p>
          Podés configurar tu navegador para bloquear o eliminar cookies, aunque
          algunas funciones podrían verse afectadas.
        </p>
      </>
    ),
  },
  {
    id: 'menores',
    title: '11. Menores de edad',
    body: (
      <p>
        Atende está dirigido a negocios y no busca recopilar datos de niñas,
        niños o adolescentes. Si detectamos que recibimos datos de una persona
        menor de edad sin autorización suficiente, podremos eliminarlos o pedir
        información adicional para gestionar el caso.
      </p>
    ),
  },
  {
    id: 'cambios',
    title: '12. Cambios en esta política',
    body: (
      <>
        <p>
          Podemos actualizar esta política para reflejar cambios operativos,
          técnicos, comerciales o normativos. La versión vigente se publica en
          esta página con su fecha de última actualización.
        </p>
        <p>
          Si un cambio afecta de forma sustancial el tratamiento de datos en una
          relación vigente, procuraremos informarlo por canales razonables.
        </p>
      </>
    ),
  },
];

const references = [
  {
    label: 'Ley 25.326 de Protección de Datos Personales',
    href: 'https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790',
  },
  {
    label: 'AAIP: derechos sobre datos personales',
    href: 'https://www.argentina.gob.ar/aaip/datospersonales/derechos',
  },
  {
    label: 'AAIP: datos personales',
    href: 'https://www.argentina.gob.ar/aaip/datospersonales',
  },
];

export default function PoliticaDePrivacidadPage() {
  return (
    <LegalDocument
      eyebrow="Privacidad"
      title="Política de privacidad"
      description="Cómo recopilamos, usamos, protegemos y compartimos datos personales al operar el sitio y los servicios de atende para el mercado argentino."
      lastUpdated={lastUpdated}
      sections={sections}
      references={references}
    />
  );
}
