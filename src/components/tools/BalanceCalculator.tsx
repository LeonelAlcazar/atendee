'use client';

import { useId, useState } from 'react';
import { ArrowUpRight, Equal } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { calculateBreakEven, type Balance, type BalanceInput } from '@/lib/break-even';
import { decimal, money } from '@/lib/tool-numbers';

const empty = { fixed: '', variable: '', price: '', goal: '', days: '' };
const example = { fixed: '300.000', variable: '2.500', price: '5.000', goal: '150.000', days: '24' };
const fields = [
  ['fixed', 'Costos fijos del mes ($)', 'Alquiler, sueldos y otros gastos mensuales.'],
  ['variable', 'Costo variable por unidad ($)', 'Insumos, envase y comisiones.'],
  ['price', 'Precio de venta por unidad ($)', 'Lo que cobrás por cada venta.'],
  ['goal', 'Ganancia deseada al mes ($)', 'Opcional'],
  ['days', 'Días de venta al mes', 'Opcional'],
] as const;

function units(value: number) {
  return `${decimal(value)} ${value === 1 ? 'unidad' : 'unidades'}`;
}

function Results({ balance }: { balance: Balance }) {
  const { fixed, variable, price, contribution, goal, breakEven, target, days } = balance;
  const cards = [{ label: 'Para cubrir los costos', sales: breakEven }];
  if (target) cards.push({ label: `Para ganar ${money(goal)}`, sales: target });
  const text = [
    '*Punto de equilibrio mensual*',
    `Costos fijos · ${money(fixed)}`,
    `Precio por unidad · ${money(price)}`,
    `Costo variable por unidad · ${money(variable)}`,
    `Aporte por unidad · ${money(contribution)}`,
    ...cards.map(({ label, sales }) => [
      `\n*${label}*`,
      `${units(sales.units)} al mes · ${money(sales.revenue)} en ventas`,
      `Ganancia con esas unidades · ${money(sales.profit)}`,
      sales.daily && `En ${days} ${days === 1 ? 'día' : 'días'} · ${units(sales.daily.units)} por día (${money(sales.daily.revenue)})`,
    ].filter(Boolean).join('\n')),
  ].join('\n');

  return (
    <>
      <section data-tool-result aria-label="Resultado mensual" className="mt-6 scroll-mt-20 tabular-nums [overflow-wrap:anywhere]">
        <div className={`grid gap-3 ${target ? 'sm:grid-cols-2' : ''}`}>
          {cards.map(({ label, sales }, index) => (
            <div key={label} className={`min-w-0 rounded-2xl p-5 ${index ? 'bg-coral-tint text-ink' : 'bg-forest text-white'}`}>
              <h2 className="flex items-center gap-2 text-sm font-semibold">
                {index ? <ArrowUpRight size={18} className="shrink-0 text-coral-strong" aria-hidden /> : <Equal size={18} aria-hidden />}
                {label}
              </h2>
              <p className="mt-4 text-title sm:text-3xl">{units(sales.units)} al mes</p>
              <p className="mt-1 font-medium">{money(sales.revenue)} en ventas</p>
              {sales.daily && (
                <p className={`mt-4 border-t pt-3 text-[0.9375rem] ${index ? 'border-line-strong' : 'border-white/25'}`}>
                  <strong className="font-semibold">{units(sales.daily.units)} por día</strong>
                  <span className="block">{money(sales.daily.revenue)} por día</span>
                </p>
              )}
            </div>
          ))}
        </div>
        <p className="mt-5 font-semibold">Cada unidad aporta {money(contribution)} para cubrir los costos fijos.</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Al precio de {money(price)} le restamos {money(variable)} de costo variable.
          {' '}Redondeamos hacia arriba a unidades enteras.
          {days && ' La meta diaria supone que vendés la misma cantidad cada día.'}
        </p>
        <dl className="mt-3 divide-y divide-line">
          {cards.filter(({ sales }, index) => !index || sales.units !== breakEven.units).map(({ sales }) => (
            <div key={sales.units} className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-2 text-sm">
              <dt>Ganancia mensual con {units(sales.units)}</dt>
              <dd className="font-semibold text-forest">{money(sales.profit)}</dd>
            </div>
          ))}
        </dl>
      </section>
      <ToolActions tool="balance" text={text} />
    </>
  );
}

export function BalanceCalculator() {
  const offer = useToolOffer('balance');
  const id = useId();
  const [input, setInput] = useState<BalanceInput>(empty);
  const [result, setResult] = useState<ReturnType<typeof calculateBreakEven>>();
  const issue = result && 'error' in result ? result : undefined;
  const usingExample = fields.every(([key]) => input[key] === example[key]);
  const canLoad = usingExample || !Object.values(input).some((value) => value.trim());

  function change(next: BalanceInput) {
    setInput(next);
    setResult(undefined);
  }

  return (
    <>
      <form autoComplete="off" noValidate onSubmit={(event) => {
        event.preventDefault();
        const next = calculateBreakEven(input);
        if ('error' in next) {
          setResult(next);
          document.getElementById(`${id}-${next.field}`)?.focus();
        } else {
          offer(() => setResult(next), 'Ver mi cálculo gratis');
        }
      }}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-2">
          <p className="text-sm text-muted">Importes en pesos argentinos</p>
          <button type="button" disabled={!canLoad} onClick={() => change(usingExample ? empty : example)}
            className="min-h-11 text-sm font-semibold text-coral-strong underline-offset-4 enabled:hover:underline disabled:text-muted">
            {usingExample ? 'Quitar ejemplo' : 'Usar ejemplo'}
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(([key, label, help]) => (
            <div key={key} className={`min-w-0 ${key === 'fixed' ? 'sm:col-span-2' : ''}`}>
              <label htmlFor={`${id}-${key}`} className="block text-[0.9375rem] font-semibold">{label}</label>
              <input
                id={`${id}-${key}`}
                className="mt-2 block h-12 w-full min-w-0 rounded-xl bg-surface px-3 text-base tabular-nums ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong"
                inputMode={key === 'days' ? 'numeric' : 'decimal'}
                placeholder={`Ej. ${example[key]}`}
                required={key !== 'goal' && key !== 'days'}
                value={input[key]}
                onChange={(event) => change({ ...input, [key]: event.target.value })}
                aria-invalid={issue?.field === key}
                aria-describedby={`${id}-${key}-hint`}
              />
              {issue?.field === key
                ? <p id={`${id}-${key}-hint`} role="alert" className="mt-1.5 text-sm font-medium text-coral-strong">{issue.error}</p>
                : <p id={`${id}-${key}-hint`} className="mt-1.5 text-sm text-muted">{help}</p>}
            </div>
          ))}
        </div>
        <button type="submit" className={buttonClass('primary', 'lg') + ' mt-5 w-full'}>Calcular punto de equilibrio</button>
      </form>
      <div aria-live="polite">
        {result && 'breakEven' in result && <Results balance={result} />}
      </div>
    </>
  );
}
