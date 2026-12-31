import Link from 'next/link';
import { Plus } from 'lucide-react';
import { JsonLd } from '@/components/jsonld';
import { pages } from '@/content/pages';
import { site } from '@/content/site';
import { createPageMetadata } from '@/lib/metadata';
import { pageGraph } from '@/lib/structured-data';
import { ToolOfferProvider } from '@/components/tools/ToolOffer';
import { WhatsAppLinkMaker } from './WhatsAppLinkMaker';

const page = pages.linkGenerator;
export const metadata = createPageMetadata(page);
const faq = [
  {
    q: '¿Cómo hago un link de WhatsApp con mi número?',
    a: 'Ingresá tu número, escribí un mensaje si querés y tocá «Copiar link». Para hacerlo a mano, agregá tu número internacional después de https://wa.me/ usando solo dígitos. Probá el enlace y comprobá a qué chat te lleva antes de compartirlo.',
  },
  {
    q: '¿Cómo escribo un celular de Argentina?',
    a: 'Usá el código de área y el número local, sin el 0 inicial ni el 15. El generador agrega 54 y 9. Por ejemplo, para el celular ficticio 0351 15 000 0000 de Córdoba, el enlace queda https://wa.me/5493510000000. Si pegás el número con +54 9, el prefijo se usa una sola vez.',
  },
  {
    q: '¿El mensaje se envía cuando alguien abre el link?',
    a: 'El texto queda escrito en el chat. La persona puede editarlo y decide si lo envía. Si dejás el campo vacío, el enlace abre la conversación sin texto sugerido. Podés usar un saludo distinto para cada canal, como «Hola, vengo de Instagram y quiero consultar precios».',
  },
  {
    q: '¿Cómo pongo el enlace en Instagram o en un cartel?',
    a: 'Pegá el link en los enlaces de tu perfil de Instagram. Para un cartel, descargá el código QR en PNG y hacé una prueba de impresión. Escanealo con otro teléfono y verificá el número y el texto. Si cambiás el mensaje o el número, descargá el QR nuevo.',
  },
  {
    q: '¿El QR sirve para vincular mi cuenta de WhatsApp?',
    a: 'Este QR abre una conversación con tu negocio. Para conectar tu cuenta a Atende, entrá en WhatsApp dentro de tu espacio y elegí la vinculación por QR o por código. El QR de vinculación es privado y nunca se publica en un cartel.',
  },
];

export default function GeneratorPage() {
  return (
    <div className="mx-auto max-w-[42rem] px-4 pb-20 pt-3 sm:px-6 sm:pt-6">
      <Link href={pages.tools.path} className="mb-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        ← Herramientas gratis
      </Link>
      <header className="text-center">
        <h1 className="text-balance text-headline">Generador de link de WhatsApp<span className="text-coral">.</span></h1>
        <p className="mt-3 text-pretty text-muted sm:text-lg">Copiá tu link o descargá el QR. Gratis y sin registro.</p>
      </header>
      <ToolOfferProvider><WhatsAppLinkMaker /></ToolOfferProvider>
      <p className="mt-4 text-center text-sm text-muted">El link y el QR se generan en tu navegador.</p>
      <div data-consent-slot />
      <section className="mt-14 sm:mt-20" aria-labelledby="preguntas">
        <h2 className="text-title" id="preguntas">Preguntas frecuentes</h2>
        <div className="mt-4">
          {faq.map(({ q, a }) => (
            <details key={q} className="group border-b border-line">
              <summary className="flex min-h-14 items-center justify-between gap-4 py-4 font-semibold leading-snug">
                {q}
                <Plus className="shrink-0 group-open:rotate-45" size={18} aria-hidden />
              </summary>
              <p className="pb-5 leading-relaxed text-muted [overflow-wrap:anywhere]">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Ayuda de WhatsApp sobre{' '}
          <a href="https://faq.whatsapp.com/5913398998672934?locale=es_LA" className="underline underline-offset-4">clic para chatear</a>
          {' '}y el{' '}
          <a href="https://faq.whatsapp.com/1294841057948784?locale=es_LA" className="underline underline-offset-4">formato internacional del número</a>.
        </p>
        <Link href={pages.bio.path} className="mt-4 block min-h-11 py-2 font-semibold text-coral-strong hover:underline">
          Armar una página con WhatsApp y otros enlaces para tu bio
        </Link>
        <Link href={pages.qr.path} className="mt-4 block min-h-11 py-2 font-semibold text-coral-strong hover:underline">
          Crear un QR para un menú o catálogo
        </Link>
        <Link href="/blog/mensajes-automaticos-whatsapp-negocios" className="mt-4 inline-block min-h-11 py-2 font-semibold text-coral-strong hover:underline">
          Ver mensajes de bienvenida y ausencia para WhatsApp Business
        </Link>
      </section>
      <JsonLd value={pageGraph({
        ...page, faq,
        extra: [{
          '@type': 'WebApplication',
          '@id': site.url + page.path + '#generador',
          url: site.url + page.path,
          name: page.title,
          description: page.description,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Web',
          inLanguage: 'es-AR',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'ARS' },
          mainEntityOfPage: { '@id': site.url + page.path + '#webpage' },
        }],
      })} />
    </div>
  );
}
