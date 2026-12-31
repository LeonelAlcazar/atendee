'use client';

import { useState, type FormEvent } from 'react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { argentinaToday } from '@/lib/dates';
import {
  buildPayment, hasPaymentDetails, paymentStages,
  type PaymentInput, type PaymentResult, type PaymentStage,
} from '@/lib/payment-maker';

const field = 'mt-2 block h-12 w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
const empty: PaymentInput = { business: '', concept: '', firstName: '', amount: '', due: '', tone: 'warm' };
const timing = {
  before: 'Todavía falta para el vencimiento.',
  today: 'El vencimiento es hoy.',
  after: 'La fecha de vencimiento ya pasó.',
};

function PaymentDraft({ result }: { result: PaymentResult }) {
  const [stage, setStage] = useState(result.suggested);
  const [messages, setMessages] = useState(result.messages);
  const text = messages[stage].trim();
  const invalid = !text || hasPaymentDetails(text);

  function edit(value: string) {
    setMessages({ ...messages, [stage]: value });
  }

  return (
    <section data-tool-result className="mt-6 scroll-mt-6" aria-labelledby="payment-title">
      <h2 id="payment-title" className="text-title">Tu aviso de pago</h2>
      <p className="mt-2 text-sm text-muted">{timing[result.suggested]} Elegí cuándo vas a enviarlo.</p>
      <div role="group" aria-label="Momento del aviso" className="mt-3 grid grid-cols-3 gap-1 rounded-full bg-bg p-1">
        {(Object.keys(paymentStages) as PaymentStage[]).map((key) => (
          <button type="button" key={key} aria-pressed={key === stage} onClick={() => setStage(key)}
            className={'min-h-11 rounded-full text-sm font-semibold ' + (stage === key ? 'bg-forest text-white' : 'hover:bg-forest-tint')}>
            {paymentStages[key]}
          </button>
        ))}
      </div>
      <label className="mt-4 block text-sm font-semibold">
        Revisá y editá el mensaje
        <textarea
          className="mt-2 block min-h-36 w-full resize-y rounded-2xl bg-forest-tint p-4 text-base font-normal text-forest [field-sizing:content]"
          rows={7} maxLength={600} value={messages[stage]} spellCheck={false}
          onChange={(event) => edit(event.target.value)} aria-invalid={invalid} aria-describedby="payment-review"
        />
      </label>
      {messages[stage] !== result.messages[stage] && (
        <button type="button" className="inline-flex min-h-11 items-center text-sm font-semibold text-coral-strong hover:underline"
          onClick={() => edit(result.messages[stage])}>
          Restaurar esta versión
        </button>
      )}
      <p id="payment-review" className={'mt-3 text-sm ' + (invalid ? 'font-medium text-coral-strong' : 'text-muted')}>
        {!text ? 'Escribí el aviso o restaurá la versión original.' : invalid
          ? 'Quitá los enlaces, identificadores personales y datos bancarios para copiar el aviso.'
          : stage === result.suggested
            ? 'Antes de enviar, verificá el saldo y el destinatario. Si ya pagó, omití el aviso.'
            : 'Esta versión es para otro momento. Revisá la fecha y el estado del pago antes de usarla.'}
      </p>
      {!invalid && <ToolActions tool="collection" text={text} copyLabel="Copiar mensaje" signup={result.signupUrl} />}
    </section>
  );
}

export function PaymentMaker() {
  const offer = useToolOffer('collection');
  const [input, setInput] = useState(empty);
  const [example, setExample] = useState(false);
  const [result, setResult] = useState<PaymentResult>();
  const [error, setError] = useState<{ field: keyof PaymentInput; error: string }>();
  const hasData = input.business || input.concept || input.firstName || input.due || input.amount;

  function change(value: PaymentInput) {
    setInput(value);
    setExample(false);
    setError(undefined);
    setResult(undefined);
  }

  function toggleExample() {
    if (example) {
      change({ ...empty, tone: input.tone });
      return;
    }
    change({
      ...input, business: 'Club Norte', firstName: 'Sol', concept: 'Cuota mensual', amount: '18.500',
      due: argentinaToday(new Date(Date.now() + 3 * 86_400_000)),
    });
    setExample(true);
  }

  function controls(key: Exclude<keyof PaymentInput, 'tone'>) {
    const invalid = error?.field === key;
    return {
      id: 'payment-' + key,
      value: input[key],
      'aria-invalid': invalid,
      'aria-describedby': invalid ? 'payment-error' : undefined,
      className: field,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => change({ ...input, [key]: event.target.value }),
    };
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (result) return;
    const draft = buildPayment(input);
    if (!draft.ok) {
      setError(draft);
      document.getElementById('payment-' + draft.field)?.focus();
      return;
    }
    offer(() => setResult(draft.result), 'Ver mi aviso gratis', draft.result.signupUrl);
  }

  return (
    <>
      <form onSubmit={prepare} noValidate autoComplete="off" className="space-y-4">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <label className="font-semibold" htmlFor="payment-business">Nombre del negocio</label>
            <button type="button" onClick={toggleExample} disabled={!!hasData && !example}
              className="min-h-11 text-sm font-semibold text-coral-strong enabled:hover:underline disabled:text-muted">
              {example ? 'Quitar ejemplo' : 'Usar ejemplo'}
            </button>
          </div>
          <input {...controls('business')} className={field + ' !mt-0'} maxLength={60} required placeholder="Club Norte" />
        </div>
        <div>
          <label className="block text-sm font-semibold">
            Concepto
            <input {...controls('concept')} maxLength={70} required placeholder="Cuota mensual" />
          </label>
          <p className="mt-2 text-sm text-muted">Usá una descripción general, sin datos sensibles, bancarios ni enlaces.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="min-w-0 text-sm font-semibold">
            Fecha de vencimiento
            <input {...controls('due')} type="date" required />
          </label>
          <label className="min-w-0 text-sm font-semibold">
            Monto en pesos <span className="font-normal text-muted">(opcional)</span>
            <input {...controls('amount')} inputMode="decimal" placeholder="18.500,00" />
          </label>
          <label className="min-w-0 text-sm font-semibold">
            Nombre de pila <span className="font-normal text-muted">(opcional)</span>
            <input {...controls('firstName')} maxLength={40} placeholder="Nombre del cliente" />
          </label>
          <label className="min-w-0 text-sm font-semibold">
            Tono
            <select id="payment-tone" className={field} value={input.tone}
              onChange={(event) => change({ ...input, tone: event.target.value as PaymentInput['tone'] })}>
              <option value="warm">Cercano</option>
              <option value="professional">Profesional</option>
            </select>
          </label>
        </div>
        {error && <p role="alert" id="payment-error" className="text-sm font-medium text-coral-strong">{error.error}</p>}
        {!result && (
          <div className="pt-1">
            <button type="submit" className={buttonClass('primary', 'lg') + ' w-full sm:w-auto'}>Preparar aviso de pago</button>
            <p className="mt-2 text-sm text-muted">Te sugerimos un texto según la fecha en Argentina. Vos decidís si lo enviás por WhatsApp.</p>
          </div>
        )}
      </form>
      {result && <PaymentDraft result={result} />}
    </>
  );
}
