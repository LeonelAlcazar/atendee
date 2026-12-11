import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { pages } from '@/content/pages';
import { buildAssistantWaLink } from '@/lib/wa';
import { createPageMetadata } from '@/lib/metadata';
import { pageGraph } from '@/lib/structured-data';
import { JsonLd } from '@/components/jsonld';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { DemoRequest } from '@/components/demo/DemoRequest';
import { SignupLink } from '@/components/links/SignupLink';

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
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <DemoRequest />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-16 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-title">¿Preferís consultar primero?</h2>
          <a
            href={buildAssistantWaLink('Hola, quiero saber cómo funciona Atende para mi negocio.')}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="demo-assistant-info"
            className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-forest hover:underline"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chateá con el asistente por WhatsApp
          </a>
          <ul className="mt-3 flex flex-wrap gap-2">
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
        <div>
          <h2 className="text-title">Probá con tus propias preguntas</h2>
          <p className="mt-3 max-w-lg leading-relaxed text-muted">
            Creá tu espacio y probá las respuestas gratis en el panel, antes de conectar WhatsApp o
            elegir un plan.
          </p>
          <SignupLink
            placement="trial"
            data-cta="demo-trial"
            className="mt-2 inline-flex min-h-11 items-center font-semibold text-coral-strong hover:underline"
          >
            Crear mi asistente
          </SignupLink>
          <Link
            href="/precios"
            data-cta="demo-pricing"
            className="ml-5 inline-flex min-h-11 items-center font-semibold hover:underline"
          >
            Ver precios
          </Link>
        </div>
      </section>
      <JsonLd value={pageGraph({ ...pages.demo, breadcrumbs })} />
    </>
  );
}
