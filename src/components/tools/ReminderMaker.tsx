'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Clock3, MessageCircle } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import {
  buildReminder, leadHours, type Reminder, type ReminderErrors, type ReminderInput,
} from '@/lib/reminder-maker';
import { makeWhatsAppLink } from '@/lib/whatsapp-link';

const field = 'mt-2 block h-12 w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal text-ink ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
const empty: ReminderInput = { business: '', firstName: '', date: '', time: '', hours: 24, phone: '' };

function ReminderPreview({ result, phone }: { result: Reminder; phone: string }) {
  const [message, setMessage] = useState(result.message);
  const [now, setNow] = useState(() => Date.now());
  const text = message.trim();
  const link = phone.trim() && text ? makeWhatsAppLink(phone, text, 'ar') : null;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  if (result.appointmentAt <= now) {
    return (
      <p role="alert" className="mt-5 text-sm font-medium text-coral-strong">
        El turno ya empezó. Revisá la fecha y la hora para preparar otro aviso.
      </p>
    );
  }

  return (
    <section data-tool-result aria-label="Tu recordatorio" className="mt-6 scroll-mt-6">
      <div className="rounded-2xl bg-forest-tint p-4 text-forest" role="status">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Clock3 aria-hidden size={16} /> Horario sugerido en Argentina
        </h2>
        <p className="mt-1 text-pretty text-lg font-semibold first-letter:uppercase">{result.suggestedTime}</p>
        {result.suggestedAt < now && (
          <p className="mt-2 text-sm">
            Ese horario ya pasó. Todavía estás a tiempo de avisar antes del turno.
          </p>
        )}
      </div>
      <label className="mt-5 block font-semibold">
        Revisá y editá el mensaje
        <textarea
          className="mt-2 block min-h-32 w-full resize-y rounded-xl bg-surface p-3 text-base font-normal ring-1 ring-inset ring-line-strong [field-sizing:content]"
          rows={6} maxLength={600} value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-invalid={!text}
          aria-describedby="reminder-review"
          spellCheck={false}
        />
      </label>
      <p id="reminder-review" className="mt-2 text-sm text-muted">
        {!text ? 'Escribí el mensaje para continuar.' : link
          ? 'Al abrir WhatsApp se cargan el número y el mensaje. Vos tocás Enviar.'
          : phone.trim() ? 'Revisá el celular para abrir el chat. También podés copiar el mensaje.'
          : 'Copiá el mensaje y pegalo en el chat cuando quieras enviarlo.'}
      </p>
      {text && (
        <ToolActions tool="reminder" text={text} signup={result.signupUrl}>
          {link && (
            <button
              type="button"
              className={buttonClass('primary')}
              onClick={() => window.open(link, '_blank', 'noopener,noreferrer')}
            >
              <MessageCircle aria-hidden size={17} /> Abrir WhatsApp
            </button>
          )}
        </ToolActions>
      )}
    </section>
  );
}

export function ReminderMaker() {
  const [input, setInput] = useState(empty);
  const [errors, setErrors] = useState<ReminderErrors>({});
  const [result, setResult] = useState<Reminder>();
  const offer = useToolOffer('reminder');

  function change<K extends keyof ReminderInput>(key: K, value: ReminderInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
    setErrors({});
    // The number belongs to the chat link only. Correcting it must not
    // discard a message the visitor has already edited.
    if (key !== 'phone') setResult(undefined);
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (result) return;
    const draft = buildReminder(input);
    if (!draft.ok) {
      setErrors(draft.errors);
      const first = Object.keys(draft.errors)[0];
      event.currentTarget.querySelector<HTMLElement>(`[data-reminder-field="${first}"]`)?.focus();
      return;
    }
    const prepared = draft.result;
    offer(() => setResult(prepared), 'Ver mi recordatorio gratis', prepared.signupUrl);
  }

  function props(name: keyof ReminderInput) {
    return {
      'data-reminder-field': name,
      'aria-invalid': !!errors[name],
      'aria-describedby': errors[name] ? 'reminder-error-' + name : undefined,
      className: field,
      value: input[name],
    };
  }

  return (
    <>
      <form onSubmit={prepare} autoComplete="off" noValidate className="space-y-5">
        <label className="block font-semibold">
          Nombre del negocio
          <input {...props('business')} required maxLength={80} placeholder="Estudio Norte"
            onChange={(event) => change('business', event.target.value)} />
        </label>
        <fieldset className="min-w-0">
          <legend className="font-semibold">Turno en horario de Argentina</legend>
          <div className="mt-2 grid min-w-0 grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-2 sm:grid-cols-2 sm:gap-4">
            <label className="min-w-0 text-sm font-semibold">
              Fecha
              <input {...props('date')} type="date" required onChange={(event) => change('date', event.target.value)} />
            </label>
            <label className="min-w-0 text-sm font-semibold">
              Hora
              <input {...props('time')} type="time" required onChange={(event) => change('time', event.target.value)} />
            </label>
          </div>
        </fieldset>
        <label className="block font-semibold">
          ¿Cuánto antes querés avisar?
          <select {...props('hours')} onChange={(event) => change('hours', Number(event.target.value) as ReminderInput['hours'])}>
            {leadHours.map((hours) => <option key={hours} value={hours}>{hours} horas antes</option>)}
          </select>
        </label>
        <div>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
            <label className="min-w-0 text-sm font-semibold">
              Nombre de pila <span className="font-normal text-muted">(opcional)</span>
              <input {...props('firstName')} maxLength={40} placeholder="Nombre del cliente"
                onChange={(event) => change('firstName', event.target.value)} />
            </label>
            <label className="min-w-0 text-sm font-semibold">
              WhatsApp del cliente <span className="font-normal text-muted">(opcional)</span>
              <input {...props('phone')} type="tel" inputMode="tel" maxLength={36} placeholder="351 000 0000"
                onChange={(event) => change('phone', event.target.value)} />
            </label>
          </div>
          <p className="mt-2 text-sm text-muted">
            Para abrir el chat, usá un celular argentino con código de área. Para copiar, dejalo vacío.
          </p>
        </div>
        {Object.keys(errors).length > 0 && (
          <ul role="alert" className="space-y-1 text-sm font-medium text-coral-strong">
            {Object.entries(errors).map(([name, error]) => <li id={'reminder-error-' + name} key={name}>{error}</li>)}
          </ul>
        )}
        <div>
          {!result && (
            <button type="submit" className={buttonClass('primary', 'lg') + ' w-full sm:w-auto'}>
              Preparar recordatorio
            </button>
          )}
          <p className="mt-3 text-pretty text-sm text-muted">
            Acá preparás el mensaje gratis y lo enviás vos. Para automatizar los avisos unas 24 horas antes, creá un espacio en Atende y activá los recordatorios de Turnos.
          </p>
        </div>
      </form>
      {result && <ReminderPreview result={result} phone={input.phone} />}
    </>
  );
}
