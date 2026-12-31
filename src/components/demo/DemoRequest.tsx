'use client';

import { useEffect, useState } from 'react';
import { campaigns } from '@/content/campaigns';
import { ChatMockup } from '@/components/ui/ChatMockup';
import { RubroShowcase } from '@/components/landing/RubroShowcase';
import { buildWaLink, waRef } from '@/lib/wa';
import { site } from '@/content/site';
import { landing } from '@/content/landing';
import { demoFormId, demoTaskForSource, demoTasks, getDemoContext, isAppointmentReminderSource } from '@/lib/leads';
import { DemoForm } from './DemoForm';

const { showcase } = landing;

// These headlines correspond to the tasks a service or industry page can preselect.
const titles: Record<string, string> = {
  [demoTasks[0]]: 'Reservá turnos por WhatsApp.',
  [demoTasks[1]]: 'Tomá reservas por WhatsApp.',
  [demoTasks[2]]: 'Consultá stock y tomá pedidos por WhatsApp.',
  [demoTasks[3]]: 'Cotizá y calculá cuotas por WhatsApp.',
  [demoTasks[4]]: 'Registrá las consultas de WhatsApp en tu CRM.',
  [demoTasks[5]]: 'Derivá las consultas de WhatsApp a tu equipo.',
  [demoTasks[6]]: 'Programá recordatorios por WhatsApp.',
};

export function DemoRequest() {
  const [context, setContext] = useState<ReturnType<typeof getDemoContext>>();
  const [choice, setChoice] = useState<{ task: string; slug?: string }>();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setContext(getDemoContext(new URLSearchParams(window.location.search)));
    setReady(true);
  }, []);

  const pricing = context?.source === 'precios';
  const task = choice?.task ?? context?.task ?? '';
  const source = context?.source === 'guia-comprobantes' ? 'estudios-contables' : context?.source;
  const campaign = (source === 'odontologia' || source === 'estudios-contables') && context?.task === task && !choice?.slug
    ? campaigns[source]
    : undefined;
  const reminder = task === demoTasks[6] && isAppointmentReminderSource(source);
  const title = pricing
    ? 'Cotizá la conexión con tu sistema.'
    : reminder
      ? 'Recordá los turnos del día siguiente por WhatsApp.'
      : campaign?.demoTitle ?? titles[task] ?? '¿Qué hacés en la computadora cuando te escribe un cliente?';
  // Two industries can share a task. Keep the exact one the visitor picked.
  const exampleSlug =
    choice?.slug ??
    showcase.items.find((item) => item.slug === context?.source && context?.task === task)?.slug ??
    showcase.items.find((item) => demoTaskForSource(item.slug) === task)?.slug;

  return (
    <section className="mx-auto grid max-w-7xl items-start gap-6 px-5 pb-12 pt-5 md:px-8 md:pb-20 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-8 lg:pt-10">
      <div>
        <h1 className="text-balance text-headline">{title}</h1>
        <p className="mt-4 max-w-xl text-pretty text-lead text-muted">
          {pricing
            ? 'Contanos qué querés registrar por WhatsApp y dónde. Revisamos qué se puede conectar y te pasamos un presupuesto.'
            : reminder
              ? 'Activá los avisos en la agenda de Atende. Tu equipo sigue las respuestas y el asistente puede reprogramar la cita en el chat.'
              : 'En la demo te mostramos qué necesitás conectar, cuánto cuesta y cómo tu equipo supervisa cada chat.'}
        </p>
      </div>
      <div id={demoFormId} className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <DemoForm
          ready={ready}
          context={context}
          task={task}
          setTask={(task) => setChoice({ task })}
        />
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 text-sm text-muted">
          Sin formulario
          <a
            href={buildWaLink(
              reminder ? 'Quiero ver cómo enviar recordatorios de turnos por WhatsApp.'
                : campaign?.request ?? 'Hola, quiero pedir una demo de Atende para mi negocio.',
              waRef('/demo', 'directo'),
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="demo-direct-whatsapp"
            className="inline-flex min-h-11 items-center font-semibold text-ink hover:underline"
          >
            WhatsApp del equipo
          </a>
          <a
            href={`mailto:${site.email}`}
            data-cta="demo-direct-email"
            className="inline-flex min-h-11 items-center font-semibold text-ink hover:underline"
          >
            Email
          </a>
        </p>
        <div data-consent-slot />
      </div>
      <div className="min-w-0">
        {reminder ? (
          <ChatMockup
            className="mx-auto lg:mx-0"
            messages={[
              { from: 'us', text: 'Hola, te recordamos tu turno del 06/01 a las 10:30. Si necesitás cambiarlo, escribinos por acá.' },
              { from: 'them', text: '¿Puedo ir el viernes a la tarde?' },
              { from: 'us', text: 'El viernes tengo libre a las 16. ¿Te sirve?' },
              { from: 'them', text: 'Sí, pasalo al viernes.' },
              { from: 'us', text: 'Listo, pasé tu turno al viernes 08/01 a las 16.' },
            ]}
            result={{ label: 'Turno reprogramado', detail: 'Viernes 08/01 · 16:00' }}
          />
        ) : campaign ? (
          <ChatMockup messages={campaign.messages} result={campaign.result} className="mx-auto lg:mx-0" />
        ) : <RubroShowcase
          key={exampleSlug}
          initialSlug={exampleSlug}
          compact
          onChoose={(slug) => {
            const task = demoTaskForSource(slug);
            if (task) setChoice({ task, slug });
          }}
          items={showcase.items}
          labels={{
            tablist: showcase.tablistLabel,
            pause: showcase.pause,
            play: showcase.play,
            linkPrefix: showcase.linkPrefix,
          }}
        />}
      </div>
    </section>
  );
}
