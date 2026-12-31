'use client';

import { useState, type FormEvent } from 'react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { buildWelcome, welcomeTasks, type WelcomeInput, type WelcomeResult } from '@/lib/welcome-maker';

const field = 'mt-2 block h-12 w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
const types = { welcome: 'Bienvenida', away: 'Ausencia' } as const;
const variants = ['Breve', 'Guiada', 'Con opciones'];
const selected = 'bg-forest text-white';
const empty: WelcomeInput = { kind: 'welcome', task: 'general', tone: 'warm', business: '', hours: '', extra: '' };
const example = { business: 'Punto Norte', hours: 'de lunes a viernes de 9 a 18', extra: 'La entrada al local es por el pasaje lateral.' };

function Messages({ kind, result }: { kind: WelcomeInput['kind']; result: WelcomeResult }) {
  const [version, setVersion] = useState(0);
  const [drafts, setDrafts] = useState(result.messages);
  const text = drafts[version].trim();
  const edited = drafts[version] !== result.messages[version];

  function update(value: string) {
    setDrafts((current) => current.map((draft, i) => i === version ? value : draft));
  }

  return (
    <section data-tool-result className="mt-6 scroll-mt-6" aria-labelledby="welcome-title">
      <h2 id="welcome-title" className="text-title">Elegí y editá tu mensaje</h2>
      <div role="group" aria-label="Versión del mensaje" className="mt-3 flex flex-wrap gap-1.5">
        {variants.map((label, i) => (
          <button type="button" key={label} onClick={() => setVersion(i)} aria-pressed={i === version}
            className={'min-h-11 rounded-full px-3 text-sm font-semibold sm:px-4 ' + (i === version ? selected : 'bg-bg hover:bg-forest-tint')}>
            {label}
          </button>
        ))}
      </div>
      <textarea
        rows={6} maxLength={600} value={drafts[version]} spellCheck={false}
        aria-label={'Versión ' + variants[version].toLowerCase()} aria-invalid={!text}
        className="mt-3 block min-h-36 w-full resize-y rounded-2xl bg-forest-tint p-4 text-base text-forest [field-sizing:content]"
        onChange={(event) => update(event.target.value)}
      />
      {edited && (
        <button type="button" className="inline-flex min-h-11 items-center text-sm font-semibold text-coral-strong hover:underline"
          onClick={() => update(result.messages[version])}>
          Restaurar esta versión
        </button>
      )}
      <p className="mt-3 text-pretty text-sm text-muted">
        {text
          ? `Copiá el texto y pegalo en «Mensaje de ${types[kind].toLowerCase()}» de WhatsApp Business. ${kind === 'away' ? 'Revisá el horario y los destinatarios' : 'Elegí los destinatarios'} antes de activarlo.`
          : 'Escribí un mensaje o restaurá esta versión para copiarla.'}
      </p>
      {text && <ToolActions tool="welcome" text={text} copyLabel="Copiar mensaje" signup={result.signupUrl} />}
    </section>
  );
}

export function WelcomeMaker() {
  const offer = useToolOffer('welcome');
  const [input, setInput] = useState(empty);
  const [result, setResult] = useState<WelcomeResult>();
  const [error, setError] = useState<{ field: keyof WelcomeInput; error: string }>();
  const usingExample = input.business === example.business && input.hours === example.hours && input.extra === example.extra;
  const hasData = !!(input.business.trim() || input.hours.trim() || input.extra.trim());

  function change(changes: Partial<WelcomeInput>) {
    setInput({ ...input, ...changes });
    setResult(undefined);
    setError(undefined);
  }

  function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (result) return;
    const draft = buildWelcome(input);
    if (!draft.ok) {
      setError(draft);
      document.getElementById('welcome-' + draft.field)?.focus();
      return;
    }
    offer(() => setResult(draft.result), 'Ver mis mensajes gratis', draft.result.signupUrl);
  }

  return (
    <>
      <form onSubmit={create} noValidate autoComplete="off" className="space-y-4">
        <fieldset>
          <legend className="sr-only">Tipo de mensaje</legend>
          <div className="grid grid-cols-2 gap-1 rounded-full bg-bg p-1">
            {(Object.keys(types) as WelcomeInput['kind'][]).map((kind) => (
              <button type="button" key={kind} aria-pressed={kind === input.kind}
                onClick={() => { if (kind !== input.kind) change({ kind }); }}
                className={'min-h-11 rounded-full px-2 font-semibold ' + (kind === input.kind ? selected : 'hover:bg-forest-tint')}>
                {types[kind]}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <label className="font-semibold" htmlFor="welcome-business">Nombre del negocio</label>
            <button type="button" className="min-h-11 text-sm font-semibold text-coral-strong enabled:hover:underline disabled:text-muted"
              disabled={hasData && !usingExample}
              onClick={() => change(usingExample ? { business: '', hours: '', extra: '' } : example)}>
              {usingExample ? 'Quitar ejemplo' : 'Usar ejemplo'}
            </button>
          </div>
          <input className={field + ' !mt-0'} id="welcome-business" required maxLength={60}
            placeholder="Punto Norte" value={input.business} onChange={(event) => change({ business: event.target.value })}
            aria-invalid={error?.field === 'business'} aria-describedby={error?.field === 'business' ? 'welcome-error' : undefined} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="min-w-0 text-sm font-semibold">
            Tipo de consulta
            <select id="welcome-task" className={field} value={input.task}
              onChange={(event) => change({ task: event.target.value as WelcomeInput['task'] })}>
              {Object.entries(welcomeTasks).map(([key, task]) => <option key={key} value={key}>{task.label}</option>)}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold">
            Tono
            <select id="welcome-tone" className={field} value={input.tone}
              onChange={(event) => change({ tone: event.target.value as WelcomeInput['tone'] })}>
              <option value="warm">Cercano</option>
              <option value="professional">Profesional</option>
            </select>
          </label>
        </div>
        <label className="block text-sm font-semibold">
          Horario de atención <span className="font-normal text-muted">(opcional)</span>
          <input id="welcome-hours" className={field} maxLength={80} value={input.hours}
            placeholder={example.hours} onChange={(event) => change({ hours: event.target.value })} />
        </label>
        <label className="block text-sm font-semibold">
          Dato público útil <span className="font-normal text-muted">(opcional)</span>
          <input id="welcome-extra" className={field} maxLength={100} value={input.extra}
            placeholder={input.kind === 'away' ? 'Volvemos el lunes a las 9.' : 'Los retiros son por la puerta lateral.'}
            onChange={(event) => change({ extra: event.target.value })} />
        </label>
        {error && <p role="alert" id="welcome-error" className="text-sm font-medium text-coral-strong">{error.error}</p>}
        {!result && (
          <div>
            <button type="submit" className={buttonClass('primary', 'lg') + ' w-full sm:w-auto'}>Crear mensajes</button>
            <p className="mt-2 text-sm text-muted">Elegí uno de los tres textos y copialo. Vos lo activás en WhatsApp Business.</p>
          </div>
        )}
      </form>
      {result && <Messages result={result} kind={input.kind} />}
    </>
  );
}
