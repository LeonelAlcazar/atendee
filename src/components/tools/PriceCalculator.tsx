'use client';

import { useId, useState } from 'react';
import { useToolOffer } from './ToolOffer';
import { ToolActions } from '@/components/tools/ToolActions';
import { buttonClass } from '@/components/ui/Button';
import { calculatePrice, type PriceInputs, type PriceResult } from '@/lib/price-calculator';
import { decimal, money } from '@/lib/tool-numbers';

const modes = { price: 'Precio de venta', margin: 'Margen actual' } as const;
const fields = {
  cost: { label: 'Costo por unidad ($)', placeholder: 'Ej. 7.000' },
  margin: { label: 'Margen deseado (%)', placeholder: 'Ej. 25' },
  price: { label: 'Precio de venta ($)', placeholder: 'Ej. 10.000' },
  commission: { label: 'Comisión sobre venta (%)', placeholder: 'Opcional' },
};

function Breakdown({ result, mode }: { result: PriceResult; mode: PriceInputs['mode'] }) {
  const { price, cost, commission, fee, profit, margin, markup } = result;
  const priceRow = [mode === 'price' ? 'Precio sugerido' : 'Precio de venta', money(price)];
  const marginRow = ['Margen sobre la venta', `${decimal(margin)} %`];
  const [title, value] = mode === 'price' ? priceRow : marginRow;
  const rows = [
    [profit < 0 ? 'Pérdida por unidad' : 'Ganancia por unidad', money(Math.abs(profit))],
    mode === 'price' ? marginRow : priceRow,
    ['Costo por unidad', money(cost)],
    [`Comisión (${decimal(commission)} %)`, money(fee)],
    ['Recargo sobre el costo', `${decimal(markup)} %`],
  ];
  const summary = [[title, value], ...rows].map((row) => row.join(' · ')).join('\n');

  return (
    <>
      <div data-tool-result className="mt-6 tabular-nums [overflow-wrap:anywhere]">
        <div className={`rounded-2xl p-4 sm:p-5 ${profit < 0 ? 'bg-coral-tint' : 'bg-forest-tint text-forest'}`}>
          <p className="text-sm font-medium">{title}</p>
          <p className="mt-1 text-title sm:text-3xl">{value}</p>
        </div>
        <dl className="mt-2 divide-y divide-line">
          {rows.map(([label, amount]) => (
            <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5">
              <dt className="text-[0.9375rem] text-muted">{label}</dt>
              <dd className="font-semibold">{amount}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
          El margen mide cuánto te queda de la venta después del costo y la comisión.
          El recargo compara el precio con el costo antes de descontar la comisión.
        </p>
      </div>
      <ToolActions tool="price" text={summary} />
    </>
  );
}

export function PriceCalculator() {
  const offer = useToolOffer('price');
  const id = useId();
  const [input, setInput] = useState<PriceInputs>({
    mode: 'price', cost: '', margin: '', price: '', commission: '',
  });
  const [result, setResult] = useState<ReturnType<typeof calculatePrice> | null>(null);
  const active = ['cost', input.mode === 'price' ? 'margin' : 'price', 'commission'] as const;
  const issue = result && 'error' in result ? result : null;

  function change(patch: Partial<PriceInputs>) {
    setInput({ ...input, ...patch });
    setResult(null);
  }

  return (
    <>
      <form onSubmit={(event) => {
        event.preventDefault();
        const next = calculatePrice(input);
        if ('error' in next) setResult(next);
        else offer(() => setResult(next), 'Ver mi cálculo gratis');
      }}>
        <div role="group" aria-label="Qué querés calcular" className="grid grid-cols-2 rounded-2xl bg-bg p-1">
          {(['price', 'margin'] as const).map((mode) => (
            <button
              type="button"
              key={mode}
              aria-pressed={input.mode === mode}
              onClick={() => input.mode !== mode && change({ mode })}
              className="min-h-11 cursor-pointer rounded-xl px-2 py-2 text-sm font-semibold text-muted aria-pressed:bg-forest aria-pressed:text-white sm:text-base"
            >
              {modes[mode]}
            </button>
          ))}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {active.map((key) => (
            <label key={key} className="flex min-w-0 flex-col justify-end gap-2">
              <span className="text-[0.9375rem] font-semibold">{fields[key].label}</span>
              <input
                inputMode="decimal"
                autoComplete="off"
                placeholder={fields[key].placeholder}
                value={input[key]}
                aria-invalid={issue?.field === key}
                aria-describedby={issue?.field === key ? id : undefined}
                onChange={(event) => change({ [key]: event.target.value })}
                className="min-h-12 w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-base tabular-nums placeholder:text-muted aria-invalid:border-coral-strong"
              />
            </label>
          ))}
        </div>
        {issue && <p id={id} role="alert" className="mt-3 text-sm text-coral-strong">{issue.error}</p>}
        <button type="submit" className={buttonClass('primary', 'lg') + ' mt-5 w-full cursor-pointer'}>
          Calcular
        </button>
      </form>
      <div aria-live="polite">
        {result && 'price' in result && <Breakdown mode={input.mode} result={result} />}
      </div>
    </>
  );
}
