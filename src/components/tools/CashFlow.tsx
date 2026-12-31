'use client';

import { useEffect, useState } from 'react';
import { Download, Pencil, Plus } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { argentinaToday } from '@/lib/dates';
import { trackFunnel } from '@/lib/funnel';
import { decimal, money } from '@/lib/tool-numbers';
import {
  cashFlowCsv, cashFlowReport, flowExample, flowLimit, monthLabel, validateFlow,
  type FlowInput, type FlowIssue, type FlowReport,
} from '@/lib/cash-flow';

const emptyRow = () => ({ income: '', expense: '' });
const initialRows = () => Array.from({ length: 3 }, emptyRow);
const field = 'block min-h-12 w-full min-w-0 rounded-xl bg-surface px-2.5 py-2 text-base font-normal tabular-nums ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';

function focus(id: string) {
  requestAnimationFrame(() => document.getElementById('flow-' + id)?.focus());
}

function FlowDownload({ report }: { report: FlowReport }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    const file = new Blob([cashFlowCsv(report)], { type: 'text/csv;charset=utf-8' });
    const link = URL.createObjectURL(file);
    setUrl(link);
    return () => URL.revokeObjectURL(link);
  }, [report]);
  if (!url) return null;
  return (
    <a href={url} download="flujo-de-caja-mensual.csv" className={buttonClass('outline')}
      onClick={() => trackFunnel('atende_tool_use', { tool_name: 'flow', action: 'download' })}>
      <Download size={16} aria-hidden /> Descargar CSV para Excel
    </a>
  );
}

function BalanceChart({ rows }: Pick<FlowReport, 'rows'>) {
  const balances = rows.map((row) => row.closing);
  const high = Math.max(...balances, 0);
  const low = Math.min(...balances, 0);
  const range = high - low || 1;
  const zero = high === low ? 50 : high / range * 100;
  return (
    <div aria-hidden="true" className="mt-5">
      <p className="text-sm font-semibold">Saldo al cierre de cada mes</p>
      <div className="relative mt-3 flex h-28">
        <div className="absolute inset-x-0 border-t border-ink/30" style={{ top: `${zero}%` }} />
        {rows.map(({ month, closing }) => (
          <div key={month} className="relative flex min-w-0 flex-1 justify-center" title={`${month} · ${money(closing / 100)}`}>
            <div
              className={`absolute w-2/3 max-w-12 ${closing < 0 ? 'rounded-b-xs bg-coral' : 'rounded-t-xs bg-forest'}`}
              style={{
                top: `${zero - Math.max(0, closing) / range * 100}%`,
                height: `${Math.abs(closing) / range * 100}%`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex text-center text-xs font-medium text-muted">
        {rows.map(({ month }) => <span key={month} className="min-w-0 flex-1">{month.slice(0, 3)}</span>)}
      </div>
    </div>
  );
}

function FlowSheet({ report }: { report: FlowReport }) {
  const { rows, initial, incomeTotal, expenseTotal, closing, negativeCount, note } = report;
  return (
    <section data-tool-result aria-labelledby="flow-title" className="tabular-nums [overflow-wrap:anywhere]">
      <div className={`rounded-2xl p-4 sm:p-5 ${closing < 0 ? 'bg-coral-tint' : 'bg-forest-tint text-forest'}`}>
        <h2 id="flow-title" tabIndex={-1} className="font-semibold">Saldo al cierre de {rows[rows.length - 1].month}</h2>
        <p className="mt-1 text-title sm:text-3xl">{money(closing / 100)}</p>
      </div>
      <dl className="mt-4 grid gap-2 sm:grid-cols-3">
        {([['Saldo inicial', initial], ['Ingresos', incomeTotal], ['Egresos', expenseTotal]] as const).map(([title, cents]) => (
          <div key={title} className="flex flex-wrap items-baseline justify-between gap-x-2 sm:block">
            <dt className="text-sm text-muted">{title}</dt>
            <dd className="font-semibold">{money(cents / 100)}</dd>
          </div>
        ))}
      </dl>
      <BalanceChart rows={rows} />
      <p className={`mt-4 text-pretty text-sm font-medium ${negativeCount ? 'text-coral-strong' : 'text-forest'}`}>{note}</p>
      <table className="mt-5 w-full table-fixed text-right text-xs sm:text-[0.9375rem]">
        <caption className="mb-2 text-left text-sm font-semibold">Movimientos y saldos en pesos</caption>
        <thead className="text-muted">
          <tr>
            <th scope="col" className="w-[18%] py-2 text-left">Mes</th>
            <th scope="col">Ingresos</th>
            <th scope="col">Egresos</th>
            <th scope="col">Saldo</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ month, income, expense, closing }) => (
            <tr key={month} className="border-t">
              <th scope="row" className="py-2.5 text-left font-medium">{month}</th>
              <td className="pl-1">{decimal(income / 100)}</td>
              <td className="pl-1">{decimal(expense / 100)}</td>
              <td className={`pl-1 font-semibold ${closing < 0 ? 'text-coral-strong' : 'text-forest'}`}>{decimal(closing / 100)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function CashFlow() {
  const offer = useToolOffer('flow');
  const [input, setInput] = useState<FlowInput>(() => ({ initial: '', month: '', rows: initialRows() }));
  const [issue, setIssue] = useState<FlowIssue>();
  const [report, setReport] = useState<FlowReport>();
  useEffect(() => setInput((data) => ({ ...data, month: data.month || argentinaToday().slice(0, 7) })), []);

  if (report) return (
    <>
      <FlowSheet report={report} />
      <ToolActions tool="flow" text={report.text} copyLabel="Copiar resumen">
        <FlowDownload report={report} />
        <button type="button" className={buttonClass('outline')} onClick={() => {
          setReport(undefined);
          focus('initial');
        }}>
          <Pencil size={16} aria-hidden /> Editar
        </button>
      </ToolActions>
    </>
  );

  const { month, initial, rows } = input;
  const example = rows === flowExample.rows && initial === flowExample.initial;
  const hasData = initial.trim() || rows.some(row => row.income.trim() || row.expense.trim());
  function change(patch: Partial<FlowInput>) {
    setInput({ ...input, ...patch });
    setIssue(undefined);
  }
  function binding(key: string) {
    const invalid = issue?.field === key;
    return { id: 'flow-' + key, 'aria-invalid': invalid, 'aria-describedby': invalid ? 'flow-error' : undefined };
  }

  return (
    <form autoComplete="off" noValidate onSubmit={(event) => {
      event.preventDefault();
      const result = validateFlow(input);
      if ('issue' in result) {
        setIssue(result.issue);
        focus(result.issue.field);
        return;
      }
      offer(() => {
        setReport(cashFlowReport(result.data));
        focus('title');
      }, 'Ver mi flujo de caja gratis');
    }}>
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <p className="font-semibold">Punto de partida</p>
        <button type="button" disabled={!!hasData && !example}
          className="min-h-11 text-sm font-semibold text-coral-strong underline-offset-4 enabled:hover:underline disabled:text-muted"
          onClick={() => change(example ? { initial: '', rows: initialRows() } : flowExample)}>
          {example ? 'Quitar ejemplo' : 'Usar ejemplo'}
        </button>
      </div>
      <div className="mt-1 grid gap-3 sm:grid-cols-2">
        <label className="min-w-0 text-sm font-semibold">
          Mes inicial
          <input {...binding('month')} className={field + ' mt-1.5'} type="month" value={month}
            placeholder="AAAA-MM" onChange={event => change({ month: event.target.value })} />
        </label>
        <label className="min-w-0 text-sm font-semibold">
          Saldo inicial ($)
          <input {...binding('initial')} className={field + ' mt-1.5'} value={initial}
            placeholder="Puede ser negativo" onChange={event => change({ initial: event.target.value })} />
        </label>
      </div>
      <fieldset className="mt-5 min-w-0">
        <legend className="font-semibold">Movimientos mensuales</legend>
        <p className="mt-1 text-pretty text-sm text-muted">
          Cargá los importes en pesos sin signo. El cálculo termina en el último mes que completes.
          Para incluir un mes sin movimientos, escribí 0.
        </p>
        <div className="mt-4 grid grid-cols-[minmax(3.5rem,0.65fr)_1fr_1fr] items-center gap-2 sm:gap-3">
          <span className="text-sm font-semibold">Mes</span>
          <span className="text-sm font-semibold">Ingresos</span>
          <span className="text-sm font-semibold">Egresos</span>
          {rows.map((row, index) => {
            const title = monthLabel(month, index);
            return (
              <div className="contents" key={index}>
                <span className="text-sm font-medium">{title}</span>
                {(['income', 'expense'] as const).map((key) => (
                  <input key={key} {...binding(`${key}-${index}`)} inputMode="decimal" value={row[key]}
                    className={field} placeholder="0" aria-label={`${key === 'income' ? 'Ingresos' : 'Egresos'} de ${title}`}
                    onChange={event => change({ rows: rows.map((item, i) => i === index ? { ...item, [key]: event.target.value } : item) })} />
                ))}
              </div>
            );
          })}
        </div>
        {rows.length < flowLimit && (
          <button type="button" className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
            onClick={() => {
              change({ rows: [...rows, emptyRow()] });
              focus('income-' + rows.length);
            }}>
            <Plus size={16} aria-hidden /> Agregar mes
          </button>
        )}
      </fieldset>
      {issue && <p role="alert" id="flow-error" className="mt-2 text-sm font-medium text-coral-strong">{issue.message}</p>}
      <button type="submit" className={buttonClass('primary', 'lg') + ' mt-4 w-full sm:w-auto'}>
        Calcular flujo de caja
      </button>
    </form>
  );
}
