'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { appointmentMessage, messageFields, messageFieldType } from '@/lib/appointment-message';
import { trackFunnel } from '@/lib/funnel';
import type { BlogPost } from '@/lib/blog-content';

type Messages = NonNullable<BlogPost['messages']>;

export function MessagePicker({ messages }: { messages: Messages }) {
  const [index, setIndex] = useState(0);
  return (
    <section aria-label="Mensajes para copiar" className="mt-6 max-w-2xl rounded-3xl bg-surface p-5 shadow-card sm:p-7">
      <label className="flex flex-col gap-2 text-sm font-semibold sm:flex-row sm:items-center sm:gap-5">
        Elegí el mensaje
        <select
          className="min-h-11 min-w-0 max-w-full rounded-md border border-line-strong bg-surface px-3 text-base sm:flex-1"
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
        >
          {messages.map(({ label }, i) => <option key={i} value={i}>{label}</option>)}
        </select>
      </label>
      <MessagePreview key={index} number={index + 1} text={messages[index].text} />
      <div data-consent-slot />
    </section>
  );
}

function MessagePreview({ text, number }: { text: string; number: number }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const fields = messageFields(text);
  const preview = appointmentMessage(text, values);
  const incomplete = preview.includes('[');
  return (
    <div data-clarity-mask="true">
      {fields.length > 0 && (
        <details className="mt-2">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-forest">
            Personalizar antes de copiar
          </summary>
          <div className="grid grid-cols-1 gap-3 py-2 sm:grid-cols-2">
            {fields.map(field => (
              <label key={field} className="flex min-w-0 flex-col gap-1 text-sm font-medium">
                {field.charAt(0).toUpperCase() + field.slice(1)}
                <input
                  type={messageFieldType(field)}
                  autoComplete="off"
                  maxLength={180}
                  className="min-h-11 w-full min-w-0 rounded-md border border-line-strong bg-surface px-3 text-base"
                  value={values[field] ?? ''}
                  onChange={event => setValues({ ...values, [field]: event.target.value })}
                />
              </label>
            ))}
          </div>
          <span className="text-sm text-muted">Completá solo datos del negocio y del horario. Revisá el texto antes de enviarlo.</span>
        </details>
      )}
      <p className="mt-4 select-all rounded-2xl rounded-bl-none bg-forest-tint p-4 leading-relaxed text-forest [overflow-wrap:anywhere]">{preview}</p>
      <CopyMessage key={preview} text={preview} number={number} incomplete={incomplete} />
    </div>
  );
}

function CopyMessage({ text, number, incomplete }: { text: string; number: number; incomplete: boolean }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
      trackFunnel('atende_message_copy', { template_number: number });
    } catch {
      setStatus('manual');
    }
  }
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-semibold text-white hover:bg-forest-deep"
      >
        {status === 'copied' ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        {status === 'copied' ? 'Copiado' : 'Copiar mensaje'}
      </button>
      <span role="status" className="text-sm text-muted">
        {status === 'manual' ? 'Seleccioná el texto y copialo a mano.'
          : incomplete ? 'Completá los datos entre corchetes antes de enviar.'
            : status === 'copied' ? 'Listo para pegar en WhatsApp.' : 'Revisá el mensaje antes de enviarlo.'}
      </span>
    </div>
  );
}
