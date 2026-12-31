'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { buildStockPlan, stockCsv, stockExample, stockLimit, type StockPlan } from '@/lib/stock-planner';
import { trackFunnel } from '@/lib/funnel';
import { decimal } from '@/lib/tool-numbers';

function Inventory({ plan }: { plan: Extract<StockPlan, { ok: true }> }) {
  const [onlyMissing, setOnlyMissing] = useState(false);
  const { items, missing, message } = plan;
  const [csvUrl, setCsvUrl] = useState('');
  useEffect(() => {
    const url = URL.createObjectURL(new Blob([stockCsv(items)], { type: 'text/csv;charset=utf-8' }));
    setCsvUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [items]);
  const visible = onlyMissing ? items.filter((item) => item.restock > 0) : items;
  return (
    <div data-tool-result className="mt-6">
      <div role="status" className="rounded-2xl bg-forest-tint p-4 text-forest sm:p-5">
        <h2 className="text-balance text-title">
          {missing === 0 ? 'Stock completo' : missing === 1 ? '1 producto para reponer' : `${missing} productos para reponer`}
        </h2>
        <p className="mt-1 text-sm">
          {items.length === 1 ? 'Revisaste 1 producto.' : `Revisaste ${items.length} productos.`}
          {' '}La planilla incluye el inventario completo.
        </p>
      </div>
      {missing > 0 && missing < items.length && (
        <label className="mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-2 text-sm font-semibold">
          <input
            className="size-5 accent-forest"
            type="checkbox"
            checked={onlyMissing}
            onChange={(event) => setOnlyMissing(event.target.checked)}
          />
          Ver solo los que faltan
        </label>
      )}
      <div className="mt-2 max-h-[48vh] overflow-y-auto rounded-xl ring-1 ring-inset ring-line">
        <table className="w-full table-fixed text-right text-sm tabular-nums [overflow-wrap:anywhere] sm:text-base">
          <caption className="sr-only">Inventario y cantidades a reponer</caption>
          <thead className="sticky top-0 bg-bg text-xs text-muted sm:text-sm">
            <tr>
              <th scope="col" className="w-[32%] py-3 pl-2 text-left font-semibold sm:w-[40%] sm:pl-4">Producto</th>
              <th scope="col" className="font-semibold">Actual</th>
              <th scope="col" className="font-semibold">Objetivo</th>
              <th scope="col" className="w-[24%] pr-2 font-semibold sm:w-[20%] sm:pr-4">Reponer</th>
            </tr>
          </thead>
          <tbody>
            {visible.map(({ name, current, target, restock }, index) => (
              <tr key={index} className="border-t">
                <th scope="row" className="py-3 pr-1 pl-2 text-left font-medium sm:pl-4">{name}</th>
                <td className="pl-1">{decimal(current)}</td>
                <td className="pl-1">{decimal(target)}</td>
                <td className={`pr-2 pl-1 sm:pr-4 ${restock ? 'font-semibold text-forest' : 'text-muted'}`}>
                  {decimal(restock)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ToolActions tool="stock" text={message}>
        {csvUrl && (
          <a href={csvUrl} download="inventario-y-reposicion.csv" className={buttonClass('outline')}
            onClick={() => trackFunnel('atende_tool_use', { tool_name: 'stock', action: 'download' })}>
            <Download size={17} aria-hidden /> Descargar CSV para Excel
          </a>
        )}
      </ToolActions>
    </div>
  );
}

export function StockPlanner() {
  const offer = useToolOffer('stock');
  const [products, setProducts] = useState('');
  const [result, setResult] = useState<StockPlan | null>(null);
  const invalid = result?.ok === false;
  const example = products === stockExample;

  function edit(value: string) {
    setProducts(value);
    setResult(null);
  }

  return (
    <>
      <form onSubmit={(event) => {
        event.preventDefault();
        const plan = buildStockPlan(products);
        if (plan.ok) offer(() => setResult(plan), 'Ver mi inventario gratis');
        else setResult(plan);
      }}>
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <label htmlFor="stock-products" className="font-semibold">Tu inventario</label>
          <button
            className="min-h-11 text-sm font-semibold text-coral-strong underline-offset-4 enabled:hover:underline disabled:text-muted"
            type="button"
            onClick={() => edit(example ? '' : stockExample)}
            disabled={!example && !!products.trim()}
          >
            {example ? 'Quitar ejemplo' : 'Usar ejemplo'}
          </button>
        </div>
        <p id="stock-format" className="text-pretty text-sm leading-relaxed text-muted">
          Pegá tres columnas de Excel o Google Sheets en este orden. Primero el producto, después cuánto
          tenés y al final cuánto querés tener. También podés escribir una fila por producto, como «Café 250 g; 4; 12».
        </p>
        <textarea
          id="stock-products"
          rows={5}
          value={products}
          placeholder={stockExample}
          onChange={(event) => edit(event.target.value)}
          spellCheck={false}
          aria-invalid={invalid}
          aria-describedby={invalid ? 'stock-format stock-limit stock-errors' : 'stock-format stock-limit'}
          className="mt-3 block w-full resize-y rounded-xl px-3 py-3 text-base leading-relaxed ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong"
        />
        <p id="stock-limit" className="mt-2 text-sm text-muted">Hasta {stockLimit} productos. Cantidades con hasta dos decimales.</p>
        {invalid && (
          <ul id="stock-errors" role="alert" className="mt-3 max-h-40 space-y-1 overflow-y-auto text-sm font-medium text-coral-strong">
            {result.errors.map((error) => <li key={error}>{error}</li>)}
          </ul>
        )}
        <button type="submit" className={buttonClass('primary', 'lg') + ' mt-5 w-full sm:w-auto'}>
          Calcular reposición
        </button>
      </form>
      {result?.ok && <Inventory plan={result} />}
    </>
  );
}
