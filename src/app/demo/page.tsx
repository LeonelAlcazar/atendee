import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  MessageCircle,
  Sheet,
} from 'lucide-react';
import { pages } from '@/content/pages';
import { site } from '@/content/site';
import { buildAssistantWaLink, buildWaLink, waRef } from '@/lib/wa';
import { createPageMetadata } from '@/lib/metadata';
import { pageGraph } from '@/lib/structured-data';
import { JsonLd } from '@/components/jsonld';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { DemoForm } from '@/components/demo/DemoForm';

export const metadata = createPageMetadata(pages.demo);
const breadcrumbs = [
  { name: 'Inicio', path: '/' },
  { name: 'Pedí una demo', path: '/demo' },
];

const questions = [
  {
    label: 'Qué puedo automatizar',
    message: 'Hola, quiero saber qué puedo automatizar con Atende en mi negocio.',
    placement: 'demo-assistant-actions',
  },
  {
    label: 'Planes y precios',
    message: 'Hola, ¿qué planes tiene Atende y cómo se cobra?',
    placement: 'demo-assistant-plans',
  },
  {
    label: 'Cómo conecto mi número',
    message: 'Hola, ¿cómo conecto el WhatsApp de mi negocio a Atende?',
    placement: 'demo-assistant-connection',
  },
];

function OrderPreview() {
  return (
    <figure className="overflow-hidden rounded-[2rem] bg-forest p-3.5 text-white shadow-float sm:p-5">
      <figcaption className="flex items-center gap-2 px-2 pb-3 pt-1 text-sm font-semibold sm:pb-4">
        <MessageCircle size={17} aria-hidden="true" />
        Pedido por WhatsApp
      </figcaption>
      <div className="rounded-[1.35rem] bg-forest-tint p-4 text-ink sm:p-6">
        <div className="flex flex-col gap-2.5 text-[0.9375rem] leading-snug sm:text-base">
          <p className="max-w-[90%] self-end rounded-2xl rounded-tr-sm bg-white px-3.5 py-2.5">
            <span className="sr-only">Cliente: </span>
            Hola, quiero dos cafés de 500 g para retirar mañana.
          </p>
          <p className="max-w-[90%] self-start rounded-2xl rounded-tl-sm bg-forest px-3.5 py-2.5 text-white">
            <span className="sr-only">Atende: </span>
            Listo, anoté tu pedido. Lo retirás mañana por el local.
          </p>
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card sm:mt-6 sm:p-4">
          <Sheet size={19} className="shrink-0 text-forest" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-forest">Guardado en Google Sheets</p>
            <p className="mt-0.5 text-sm text-muted">2 cafés de 500 g · Retiro mañana</p>
          </div>
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest-tint text-forest">
            <Check size={15} strokeWidth={2.5} aria-hidden="true" />
          </span>
        </div>
      </div>
    </figure>
  );
}

export default function DemoPage() {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-5 sm:px-8 md:pb-14 md:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="max-w-[12ch] text-display">
              Registrá pedidos por <span className="text-forest">WhatsApp.</span>
            </h1>
            <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
              Con tu planilla conectada, Atende guarda el pedido y lo confirma en el chat. Tu equipo puede intervenir desde la bandeja.
            </p>
            <div className="mt-6 flex flex-col items-start gap-1.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
              <Button
                href={buildAssistantWaLink('Hola, quiero saber cómo funciona Atende para mi negocio.')}
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                data-cta="demo-assistant-info"
                className="max-sm:w-full"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Pedir info por WhatsApp
              </Button>
              <a
                href="#demo-a-medida"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
              >
                Pedir una demo a medida
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <OrderPreview />
        </div>

        <div className="mt-8 border-t border-line pt-5 sm:mt-10 lg:flex lg:items-center lg:gap-6">
          <h2 className="font-semibold">Preguntale al asistente</h2>
          <ul className="mt-3 flex flex-wrap gap-2 lg:mt-0">
            {questions.map(({ label, message, placement }) => (
              <li key={placement}>
                <Button
                  href={buildAssistantWaLink(message)}
                  variant="outline"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta={placement}
                  className="!px-3.5"
                >
                  {label}
                  <ArrowUpRight className="text-muted" size={15} aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="demo-a-medida" className="scroll-mt-24 border-t border-line py-10 md:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-title">Una demo para tu negocio</h2>
            <p className="mt-3 max-w-[42ch] leading-relaxed text-muted">
              Contanos qué querés automatizar. Vemos la tarea, la conexión que necesita y cómo la supervisa tu equipo.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
              <li>
                <a
                  href={buildWaLink(
                    'Hola, quiero pedir una demo de Atende para mi negocio.',
                    waRef('/demo', 'directo'),
                  )}
                  data-cta="demo-direct-whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:underline"
                >
                  WhatsApp del equipo <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  data-cta="demo-direct-email"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  Email
                </a>
              </li>
              <li>
                <Link
                  href="/precios"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  Ver planes
                </Link>
              </li>
            </ul>
          </div>
          <DemoForm />
        </div>
      </section>
      <JsonLd value={pageGraph({ ...pages.demo, breadcrumbs })} />
    </>
  );
}
