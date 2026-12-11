import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import { landing } from '@/content/landing';
import { pages } from '@/content/pages';
import { site } from '@/content/site';
import { buildAssistantWaLink, buildWaLink, waRef } from '@/lib/wa';
import { createPageMetadata } from '@/lib/metadata';
import { demoFormId } from '@/lib/leads';
import { pageGraph } from '@/lib/structured-data';
import { JsonLd } from '@/components/jsonld';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { DemoForm } from '@/components/demo/DemoForm';
import { RubroShowcase } from '@/components/landing/RubroShowcase';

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

export default function DemoPage() {
  const { showcase } = landing;

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-5 sm:px-8 md:pb-14 md:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="max-w-[16ch] text-display">
              Reservá turnos, tomá pedidos <span className="text-forest">y cotizá.</span>
            </h1>
            <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
              Atende lo hace por WhatsApp con tus sistemas conectados. Tu equipo supervisa desde la bandeja.
            </p>
            <div className="mt-6 flex flex-col items-start gap-1.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
              <Button
                href={`#${demoFormId}`}
                data-cta="demo-form-link"
                size="lg"
                className="max-sm:w-full"
              >
                Pedí una demo a medida
                <ArrowDown size={17} aria-hidden="true" />
              </Button>
              <a
                href={buildAssistantWaLink('Hola, quiero saber cómo funciona Atende para mi negocio.')}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="demo-assistant-info"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
              >
                <MessageCircle size={16} aria-hidden="true" className="shrink-0" />
                Chateá con el asistente por WhatsApp
              </a>
            </div>
          </div>
          <RubroShowcase
            compact
            items={showcase.items}
            labels={{
              tablist: showcase.tablistLabel,
              pause: showcase.pause,
              play: showcase.play,
              linkPrefix: showcase.linkPrefix,
            }}
          />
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

      <section id={demoFormId} className="scroll-mt-24 border-t border-line py-10 md:py-16">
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
