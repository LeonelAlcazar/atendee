'use client';

import { useState } from 'react';
import { useToolOffer } from './ToolOffer';
import { ToolActions } from '@/components/tools/ToolActions';
import { buttonClass } from '@/components/ui/Button';
import { buildPriceList, productLimit, type Adjustment } from '@/lib/price-list-maker';
import { money } from '@/lib/tool-numbers';

const example = [
  `Café molido 250 g ${money(4500)}`,
  `Té en hebras 100 g ${money(2800.5)}`,
  `Yerba 1 kg ${money(3600)}`,
].join('\n');
const field = 'mt-2 block w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal ring-1 ring-inset ring-line-strong placeholder:text-muted';

export function PriceListMaker() {
  const offer = useToolOffer('list');
  const [products, setProducts] = useState('');
  const [business, setBusiness] = useState('');
  const [adjustment, setAdjustment] = useState<Adjustment>('none');
  const [percentage, setPercentage] = useState('');
  const [result, setResult] = useState<ReturnType<typeof buildPriceList> | null>(null);
  const invalid = result?.ok === false ? result : null;
  const usingExample = products === example;

  return (
    <>
      <form
        data-no-print
        className="space-y-5"
        onChange={() => setResult(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const next = buildPriceList({ products, business, adjustment, percentage });
          if (!next.ok) setResult(next);
          else offer(() => setResult(next), 'Crear mi lista gratis');
        }}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <label htmlFor="list-products" className="font-semibold">Productos y precios</label>
            <button
              type="button"
              disabled={!usingExample && !!products.trim()}
              className="min-h-11 text-sm font-semibold text-coral-strong underline-offset-4 enabled:hover:underline disabled:text-muted"
              onClick={() => {
                setProducts(usingExample ? '' : example);
                setResult(null);
              }}
            >
              {usingExample ? 'Quitar ejemplo' : 'Usar ejemplo'}
            </button>
          </div>
          <p className="text-sm text-muted" id="list-format">
            Escribí un producto por línea y al final el precio en pesos, como «Café 250 g {money(4500)}».
            También podés pegar dos columnas de una planilla. Hasta {productLimit} productos.
          </p>
          <textarea
            id="list-products"
            className={field + ' resize-y py-3'}
            rows={5}
            value={products}
            onChange={(event) => setProducts(event.target.value)}
            placeholder={example}
            aria-invalid={!!invalid?.errors.length}
            aria-describedby={invalid?.errors.length ? 'list-format list-errors' : 'list-format'}
            spellCheck={false}
          />
          {!!invalid?.errors.length && (
            <ul id="list-errors" role="alert" className="mt-2 max-h-40 space-y-1 overflow-y-auto text-sm font-medium text-coral-strong">
              {invalid.errors.map((error) => <li key={error}>{error}</li>)}
            </ul>
          )}
        </div>

        <label className="block text-sm font-semibold">
          Nombre del negocio <span className="font-normal text-muted">(opcional)</span>
          <input
            className={field + ' h-12'}
            autoComplete="organization"
            maxLength={100}
            value={business}
            onChange={(event) => setBusiness(event.target.value)}
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className={'min-w-0 text-sm font-semibold' + (adjustment === 'none' ? ' col-span-2' : '')}>
            Ajuste
            <select
              className={field + ' h-12'}
              value={adjustment}
              onChange={(event) => setAdjustment(event.target.value as Adjustment)}
            >
              <option value="none">Sin cambios</option>
              <option value="increase">Aumento</option>
              <option value="discount">Descuento</option>
            </select>
          </label>
          {adjustment !== 'none' && (
            <label className="min-w-0 text-sm font-semibold">
              Porcentaje (%)
              <input
                className={field + ' h-12'}
                inputMode="decimal"
                placeholder="10"
                value={percentage}
                onChange={(event) => setPercentage(event.target.value)}
                aria-invalid={!!invalid?.percentageError}
                aria-describedby={invalid?.percentageError ? 'list-percentage-error' : undefined}
              />
            </label>
          )}
          {invalid?.percentageError && (
            <p role="alert" id="list-percentage-error" className="col-span-2 text-sm font-medium text-coral-strong">
              {invalid.percentageError}
            </p>
          )}
        </div>
        <button type="submit" className={buttonClass('primary', 'lg') + ' w-full sm:w-auto'}>
          Crear lista
        </button>
      </form>

      {result?.ok && (
        <>
          <p role="status" data-tool-result data-no-print className="mt-6 text-sm font-semibold text-forest">
            {result.items.length === 1 ? '1 producto' : `${result.items.length} productos`}
            {result.adjustmentLabel && ` · ${result.adjustmentLabel}`}
          </p>
          <section data-print-sheet className="mt-3 max-h-[60vh] overflow-y-auto rounded-2xl p-4 ring-1 ring-inset ring-line sm:p-6 print:mt-0 print:max-h-none print:overflow-visible print:p-0 print:ring-0">
            {result.business && <p className="mb-1 font-semibold text-forest [overflow-wrap:anywhere]">{result.business}</p>}
            <h2 className="text-title">Lista de precios</h2>
            <table className="mt-4 w-full text-left text-[0.9375rem] [overflow-wrap:anywhere]">
              <thead className="text-sm text-muted">
                <tr>
                  <th scope="col" className="pb-2 font-semibold">Producto</th>
                  <th scope="col" className="pb-2 text-right font-semibold">Precio (ARS)</th>
                </tr>
              </thead>
              <tbody>
                {result.items.map(({ name, price }, index) => (
                  <tr key={index} className="break-inside-avoid border-t">
                    <td className="py-2.5 pr-3">{name}</td>
                    <td className="py-2.5 text-right font-semibold tabular-nums">{money(price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <ToolActions tool="list" text={result.text} print />
        </>
      )}
    </>
  );
}
