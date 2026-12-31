'use client';

import { useRef, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useToolOffer } from './ToolOffer';
import { ToolActions } from '@/components/tools/ToolActions';
import { buttonClass } from '@/components/ui/Button';
import { createQuote, type Quote, type QuoteDetails, type QuoteIssue, type QuoteLine } from '@/lib/quote-maker';
import { money } from '@/lib/tool-numbers';

const field = 'mt-2 block w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal text-ink ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
const input = `${field} h-12`;
const label = 'block min-w-0 text-sm font-semibold';
const emptyRow = (id: number) => ({ id, description: '', quantity: '1', price: '' });
const fieldId = (id: number, name: keyof QuoteLine) => `quote-${id}-${name}`;

function QuoteSheet({ quote }: { quote: Quote }) {
  return (
    <section data-tool-result data-print-sheet aria-labelledby="quote-title" className="[overflow-wrap:anywhere]">
      <div className="break-inside-avoid flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="quote-title" tabIndex={-1} className="text-title text-forest">{quote.title}</h2>
        <p className="tabular-nums text-muted">{quote.date}</p>
      </div>
      {quote.business && <p className="mt-3 font-semibold">{quote.business}</p>}
      {quote.customer && <p className="mt-1">Para {quote.customer}</p>}
      <ul className="mt-6 divide-y border-y">
        {quote.lines.map((line, index) => (
          <li key={index} className="flex break-inside-avoid flex-wrap items-end justify-between gap-x-4 gap-y-1 py-4 print:py-3">
            <div className="min-w-0">
              <p className="font-semibold">{line.description}</p>
              <p className="mt-1 text-sm tabular-nums text-muted">{line.calculation}</p>
            </div>
            <p className="ml-auto font-semibold tabular-nums">{money(line.cents / 100)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex break-before-avoid break-inside-avoid flex-wrap items-baseline justify-between gap-2 text-forest">
        <p className="font-semibold">Total (ARS)</p>
        <p className="ml-auto text-title tabular-nums">{money(quote.totalCents / 100)}</p>
      </div>
      {quote.terms && (
        <div className="mt-6 break-inside-avoid">
          <h3 className="font-semibold">Condiciones</h3>
          <p className="mt-1 whitespace-pre-wrap text-[0.9375rem] leading-relaxed">{quote.terms}</p>
        </div>
      )}
    </section>
  );
}

export function QuoteMaker() {
  const offer = useToolOffer('quote');
  const [rows, setRows] = useState([emptyRow(0)]);
  const [details, setDetails] = useState<QuoteDetails>({});
  const [quote, setQuote] = useState<Quote>();
  const [issue, setIssue] = useState<QuoteIssue>();
  const nextId = useRef(1);

  function focus(id: string) {
    requestAnimationFrame(() => document.getElementById(id)?.focus());
  }

  if (quote) {
    return (
      <>
        <QuoteSheet quote={quote} />
        <div data-no-print className="mt-6">
          <ToolActions key={quote.text} tool="quote" text={quote.text} print />
          <button
            type="button"
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            onClick={() => {
              setQuote(undefined);
              focus(fieldId(rows[0].id, 'description'));
            }}
          >
            <Pencil aria-hidden size={16} />
            Editar presupuesto
          </button>
        </div>
      </>
    );
  }

  function addRow() {
    const row = emptyRow(nextId.current++);
    setRows([...rows, row]);
    focus(fieldId(row.id, 'description'));
  }

  function removeRow(index: number) {
    const remaining = rows.filter((_, i) => i !== index);
    setRows(remaining);
    setIssue(undefined);
    focus(fieldId(remaining[Math.min(index, remaining.length - 1)].id, 'description'));
  }

  return (
    <form
      data-no-print
      autoComplete="off"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const result = createQuote(rows, details);
        setIssue(result.issue);
        if (result.issue) {
          focus(fieldId(rows[result.issue.index].id, result.issue.field));
        } else {
          offer(() => {
            setQuote(result.quote);
            focus('quote-title');
          }, 'Ver mi presupuesto gratis');
        }
      }}
    >
      <div className="space-y-5">
        {rows.map((row, index) => {
          function binding(name: keyof QuoteLine) {
            const invalid = issue?.index === index && issue.field === name;
            return {
              id: fieldId(row.id, name),
              value: row[name],
              required: true,
              'aria-invalid': invalid,
              'aria-describedby': invalid ? 'quote-error' : undefined,
              onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
                const value = event.target.value;
                setRows(rows.map((item) => item === row ? { ...item, [name]: value } : item));
                if (invalid) setIssue(undefined);
              },
            };
          }
          return (
            <fieldset key={row.id} className="min-w-0">
              <legend className="sr-only">Renglón {index + 1}</legend>
              <div className="flex flex-wrap items-end gap-3 sm:flex-nowrap">
                <label className={`${label} w-full sm:flex-[4]`}>
                  Producto o servicio
                  <input {...binding('description')} className={input} maxLength={140} placeholder="Ej. Instalación" />
                </label>
                <label className={`${label} flex-[2]`}>
                  Cantidad
                  <input {...binding('quantity')} className={`${input} tabular-nums`} inputMode="decimal" />
                </label>
                <label className={`${label} flex-[3]`}>
                  Precio unitario ($)
                  <input {...binding('price')} className={`${input} tabular-nums`} inputMode="decimal" placeholder="12.500,50" />
                </label>
                {rows.length > 1 && (
                  <button
                    type="button"
                    className="grid size-12 shrink-0 place-items-center rounded-full text-muted hover:bg-coral-tint hover:text-coral-strong"
                    aria-label={`Eliminar renglón ${index + 1}`}
                    onClick={() => removeRow(index)}
                  >
                    <Trash2 aria-hidden size={18} />
                  </button>
                )}
              </div>
              {issue?.index === index && (
                <p id="quote-error" role="alert" className="mt-2 text-sm font-medium text-coral-strong">{issue.message}</p>
              )}
            </fieldset>
          );
        })}
      </div>
      <button
        type="button"
        className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
        onClick={addRow}
      >
        <Plus aria-hidden size={18} />
        Agregar renglón
      </button>

      <fieldset className="mt-5 min-w-0">
        <legend className="text-sm text-muted">Datos opcionales</legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {([
            ['business', 'Tu negocio', 90],
            ['customer', 'Cliente', 90],
            ['reference', 'N.º de presupuesto', 32],
          ] as const).map(([key, title, limit]) => (
            <label key={key} className={label}>
              {title}
              <input
                className={input}
                value={details[key] ?? ''}
                maxLength={limit}
                onChange={(event) => setDetails({ ...details, [key]: event.target.value })}
              />
            </label>
          ))}
        </div>
        <label className={`${label} mt-4`}>
          Condiciones
          <textarea
            className={`${field} py-3`}
            rows={2}
            placeholder="Vigencia, forma de pago y entrega"
            maxLength={500}
            value={details.terms ?? ''}
            onChange={(event) => setDetails({ ...details, terms: event.target.value })}
          />
        </label>
      </fieldset>
      <button type="submit" className={`${buttonClass('primary', 'lg')} mt-6 w-full sm:w-auto`}>
        Crear presupuesto
      </button>
    </form>
  );
}
