'use client';

import { useEffect, useState } from 'react';
import { CircleCheck, Pencil } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { cashExample, cashFields, cashGroups, cashReport, validateCash, type CashInput } from '@/lib/cash-count';
import { argentinaToday } from '@/lib/dates';
import { money } from '@/lib/tool-numbers';

const field = 'mt-1.5 block min-h-12 w-full min-w-0 rounded-xl bg-surface px-3 py-2 text-base font-normal tabular-nums ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
const label = 'flex min-w-0 flex-col justify-end text-sm font-semibold';

function focus(id: string) {
  requestAnimationFrame(() => document.getElementById(id)?.focus());
}

function CashSheet({ report }: { report: ReturnType<typeof cashReport> }) {
  const { expected, counted, difference, status, sections, date } = report;
  return (
    <section data-tool-result data-print-sheet aria-labelledby="cash-title" className="tabular-nums [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="cash-title" tabIndex={-1} className="text-title">Cierre de caja</h2>
        <p className="text-muted">{date}</p>
      </div>
      <div className={`mt-4 break-inside-avoid rounded-2xl p-4 sm:p-5 print:p-0 ${difference ? 'bg-coral-tint' : 'bg-forest-tint text-forest'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-semibold">
            {!difference && <CircleCheck size={19} aria-hidden />}{status}
          </p>
          <p className="text-title">{difference ? money(Math.abs(difference) / 100) : 'Sin diferencia'}</p>
        </div>
        <dl className="mt-3 grid gap-2 border-t pt-3 sm:grid-cols-2">
          {([['Efectivo esperado', expected], ['Efectivo contado', counted]] as const).map(([title, value]) => (
            <div key={title} className="flex flex-wrap justify-between gap-x-2 sm:block">
              <dt className="text-sm">{title}</dt>
              <dd className="font-semibold">{money(value / 100)}</dd>
            </div>
          ))}
        </dl>
      </div>
      {sections.map(({ title, rows }) => (
        <div key={title} className="mt-5 break-inside-avoid print:mt-3">
          <h3 className="font-semibold text-forest">{title}</h3>
          <dl className="mt-1 divide-y text-[0.9375rem] print:text-sm">
            {rows.map((row) => (
              <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-x-2 py-2 print:py-0.5">
                <dt className="text-muted">{row.label}</dt>
                <dd className="ml-auto font-semibold">{money(row.cents / 100)}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  );
}

export function CashCount() {
  const offer = useToolOffer('cash');
  const [input, setInput] = useState<CashInput>({ mode: 'total' });
  const [issue, setIssue] = useState<{ field: string; message: string }>();
  const [report, setReport] = useState<ReturnType<typeof cashReport>>();
  const [example, setExample] = useState(false);
  // The static HTML can be older than today's shift.
  useEffect(() => setInput((value) => ({ ...value, date: value.date ?? argentinaToday() })), []);

  if (report) return (
    <>
      <CashSheet report={report} />
      <ToolActions tool="cash" text={report.text} print>
        <button type="button" className={buttonClass('outline')} onClick={() => {
          setReport(undefined);
          focus('cash-opening');
        }}>
          <Pencil size={16} aria-hidden /> Editar cierre
        </button>
      </ToolActions>
    </>
  );

  function change(patch: Partial<CashInput>) {
    setIssue(undefined);
    if (!patch.mode && patch.date === undefined) setExample(false);
    setInput({ ...input, ...patch });
  }

  function binding(id: string) {
    const invalid = issue?.field === id;
    return { id: 'cash-' + id, 'aria-invalid': invalid, 'aria-describedby': invalid ? 'cash-error' : undefined };
  }

  function movement(key: keyof typeof cashFields) {
    return (
      <label key={key} className={label}>
        {cashFields[key]}
        <input {...binding(key)} className={field} inputMode="decimal" placeholder="0"
          value={input[key] ?? ''} onChange={(event) => change({ [key]: event.target.value })} />
      </label>
    );
  }

  const hasData = Object.entries(input).some(([key, value]) =>
    key === 'pieces' ? Object.values(value).some(Boolean) : key !== 'mode' && key !== 'date' && !!value,
  );

  return (
    <form data-no-print noValidate autoComplete="off" className="space-y-5" onSubmit={(event) => {
      event.preventDefault();
      const result = validateCash(input);
      if ('issue' in result) {
        setIssue(result.issue);
        focus('cash-' + result.issue.field);
        return;
      }
      offer(() => {
        setReport(cashReport(result.data));
        focus('cash-title');
      }, 'Ver mi cierre gratis');
    }}>
      <div className="flex flex-wrap items-end justify-between gap-x-3">
        <label className={label}>
          Fecha del cierre
          <input {...binding('date')} type="date" className={field} value={input.date ?? ''}
            onChange={(event) => change({ date: event.target.value })} />
        </label>
        <button type="button" disabled={hasData && !example}
          className="min-h-11 text-sm font-semibold text-coral-strong underline-offset-4 enabled:hover:underline disabled:text-muted"
          onClick={() => {
            setIssue(undefined);
            setInput({ ...(!example ? cashExample : {}), mode: input.mode, date: input.date });
            setExample(!example);
          }}>
          {example ? 'Quitar ejemplo' : 'Usar ejemplo'}
        </button>
      </div>

      <fieldset className="min-w-0">
        <legend className="font-semibold">Movimientos en efectivo</legend>
        <p className="mt-1 text-sm text-muted">Cargá importes en pesos. Los campos vacíos cuentan como cero.</p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4">
          {(['opening', 'sales', 'other', 'expenses'] as const).map(movement)}
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className="font-semibold">Efectivo contado</legend>
        <div className="mt-2 grid grid-cols-[2fr_3fr] rounded-2xl bg-bg p-1 sm:grid-cols-2">
          {(['total', 'pieces'] as const).map((mode) => (
            <button key={mode} type="button" aria-pressed={input.mode === mode} onClick={() => change({ mode })}
              className="min-h-11 rounded-xl px-1 py-2 text-sm font-semibold text-muted aria-pressed:bg-forest aria-pressed:text-white sm:text-base">
              {mode === 'total' ? 'Total' : 'Billetes y monedas'}
            </button>
          ))}
        </div>
        {input.mode === 'total' ? (
          <input {...binding('counted')} aria-label="Total de efectivo contado" inputMode="decimal" required
            placeholder="Total en la caja ($)" className={field + ' mt-3'} value={input.counted ?? ''}
            onChange={(event) => change({ counted: event.target.value })} />
        ) : (
          <>
            <p className="mt-3 text-sm text-muted">Indicá cuántos tenés de cada valor.</p>
            {cashGroups.map(({ title, pieces }) => (
              <fieldset key={title} className="mt-3 min-w-0">
                <legend className="text-sm font-semibold text-forest">{title}</legend>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {pieces.map(({ id, label: face }) => (
                    <label key={id} className={label}>
                      <span><span className="sr-only">{title} de </span>{face}</span>
                      <input {...binding(id)} className={field} inputMode="numeric" placeholder="0"
                        value={input.pieces?.[id] ?? ''}
                        onChange={(event) => change({ pieces: { ...input.pieces, [id]: event.target.value } })} />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </>
        )}
      </fieldset>

      <fieldset className="min-w-0">
        <legend className="font-semibold">Ventas por otros medios</legend>
        <p className="mt-1 text-sm text-muted">Opcional. Anotá cada venta una sola vez. Estos importes quedan fuera del efectivo.</p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {(['cards', 'transfers', 'wallets'] as const).map(movement)}
        </div>
      </fieldset>
      {issue && <p role="alert" id="cash-error" className="text-sm font-medium text-coral-strong">{issue.message}</p>}
      <button type="submit" className={buttonClass('primary', 'lg') + ' w-full sm:w-auto'}>
        Calcular cierre
      </button>
    </form>
  );
}
