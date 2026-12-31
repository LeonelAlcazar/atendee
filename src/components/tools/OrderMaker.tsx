'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Download, Pencil, ShoppingBag } from 'lucide-react';
import { buttonClass } from '@/components/ui/Button';
import { ToolActions } from './ToolActions';
import { useToolOffer } from './ToolOffer';
import {
  catalogLimit, createCatalog, deliveryOptions, editCatalog, parseCatalog, type CatalogDraft,
} from '@/lib/order-catalog';
import { buildSignupStartUrl } from '@/lib/signup';
import { trackFunnel } from '@/lib/funnel';
import { qrPng } from '@/lib/qr-png';

const signup = buildSignupStartUrl({
  ref: 'catalogo-whatsapp-activar',
  negocio: 'Quiero consultar el catálogo de mi negocio y registrar los pedidos confirmados por WhatsApp en una planilla de Google Sheets. Mi equipo revisa el pago y la entrega.',
});
const empty: CatalogDraft = { business: '', phone: '', delivery: deliveryOptions[2], products: '' };
const example = {
  ...empty, business: 'Almacén del Río', phone: '351 000 0000',
  products: 'Café de especialidad 250 g\t12.500\nMedialunas por docena\t9.600\nPan de masa madre\t4.200',
};
const field = 'mt-2 block min-h-12 w-full min-w-0 rounded-xl bg-white px-3 py-2 text-base font-normal text-ink ring-1 ring-inset ring-line-strong aria-invalid:ring-coral-strong';
type Result = Extract<ReturnType<typeof createCatalog>, { ok: true }> & { src: string };

export function OrderMaker() {
  const offer = useToolOffer('orders');
  const [draft, setDraft] = useState<CatalogDraft>(empty);
  const [error, setError] = useState<{ field: string; error: string }>();
  const [result, setResult] = useState<Result>();
  const [previous, setPrevious] = useState<string | null>(null);
  const isExample = draft === example;

  useEffect(() => {
    if (result) return () => URL.revokeObjectURL(result.src);
  }, [result]);

  function create(event: FormEvent) {
    event.preventDefault();
    const prepared = createCatalog(draft);
    if (!prepared.ok) {
      setError(prepared);
      document.getElementById('orders-' + prepared.field)?.focus();
      return;
    }
    setError(undefined);
    offer(() => {
      const image = new Blob([qrPng(prepared.url).slice()], { type: 'image/png' });
      setResult({ ...prepared, src: URL.createObjectURL(image) });
    }, 'Crear mi catálogo gratis', signup);
  }

  function binding(key: keyof CatalogDraft) {
    const invalid = error?.field === key;
    return {
      id: 'orders-' + key, className: field, value: draft[key],
      'aria-invalid': invalid, 'aria-describedby': invalid ? 'orders-error' : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setDraft({ ...draft, [key]: event.target.value });
        setError(undefined);
      },
    };
  }

  if (result) {
    const { catalog, url, src } = result;
    return (
      <div data-tool-result>
        <div data-no-print className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-title">Tu catálogo está listo</h2>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest" onClick={() => setResult(undefined)}>
            <Pencil size={15} aria-hidden /> Editar catálogo
          </button>
        </div>
        <div data-print-sheet className="flex flex-col items-center gap-4 rounded-2xl bg-forest p-5 text-center text-white sm:flex-row sm:gap-6 sm:p-7 sm:text-left print:flex-col print:bg-white print:pt-20 print:text-center print:text-black">
          <img src={src} alt="QR de tu catálogo de pedidos" width={180} height={180}
            className="size-44 shrink-0 rounded-lg sm:size-48 print:size-[135mm]" />
          <div className="min-w-0 [overflow-wrap:anywhere]">
            <ShoppingBag aria-hidden size={22} className="mx-auto mb-3 sm:ml-0 print:hidden" />
            <p className="text-title print:text-4xl">{catalog.business}</p>
            <p className="mt-2 text-pretty print:text-2xl">Escaneá, elegí tus productos y pedí por WhatsApp.</p>
            <p className="mt-2 text-sm font-semibold print:text-xl">+{catalog.phone}</p>
          </div>
        </div>
        <div data-no-print>
          <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-forest underline underline-offset-4">
            Probar el pedido como cliente <ArrowUpRight size={17} aria-hidden />
          </a>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Guardá el link completo para editarlo más adelante. Si cambiás un precio, compartí el link y el QR nuevos.
          </p>
          <ToolActions tool="orders" signup={signup} text={url} copyLabel="Copiar link" print>
            <a href={src} download="catalogo-pedidos.png" className={buttonClass('outline')}
              onClick={() => trackFunnel('atende_tool_use', { tool_name: 'orders', action: 'download' })}>
              <Download aria-hidden size={17} /> Descargar QR
            </a>
          </ToolActions>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 text-sm font-semibold">
        <button type="button" className="min-h-11 text-forest hover:underline" aria-expanded={previous !== null}
          onClick={() => { setPrevious(previous !== null ? null : ''); setError(undefined); }}>
          {previous !== null ? 'Cerrar' : 'Editar un catálogo anterior'}
        </button>
        <button type="button" className="min-h-11 text-coral-strong enabled:hover:underline disabled:text-muted"
          disabled={!isExample && !!(draft.business || draft.products || draft.phone)}
          onClick={() => { setDraft(isExample ? empty : example); setError(undefined); setPrevious(null); }}>
          {isExample ? 'Quitar ejemplo' : 'Usar ejemplo'}
        </button>
      </div>
      {previous !== null && (
        <div className="mb-5 rounded-2xl bg-bg p-4">
          <label className="text-sm font-semibold">
            Link de tu catálogo de Atende
            <input className={field} autoComplete="off" spellCheck={false} value={previous}
              onChange={event => { setPrevious(event.target.value); setError(undefined); }} />
          </label>
          {error?.field === 'previous' && <p role="alert" className="mt-2 text-sm text-coral-strong">{error.error}</p>}
          <button type="button" className={buttonClass('dark') + ' mt-3'} onClick={() => {
            const saved = parseCatalog(previous.trim());
            if (!saved) return setError({ field: 'previous', error: 'Pegá el link completo, incluida la parte que sigue al signo #.' });
            setDraft(editCatalog(saved)); setPrevious(null); setError(undefined);
          }}>Cargar en el editor</button>
        </div>
      )}
      <form noValidate onSubmit={create} autoComplete="off" className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
          <label className="min-w-0 font-semibold">Nombre del negocio
            <input {...binding('business')} required maxLength={55} placeholder="Almacén del Río" />
          </label>
          <label className="min-w-0 font-semibold">WhatsApp de pedidos
            <input {...binding('phone')} required inputMode="tel" type="tel" maxLength={36} placeholder="351 000 0000" />
            <span className="mt-1.5 block text-sm font-normal text-muted">Celular argentino con código de área.</span>
          </label>
        </div>
        <div>
          <label className="font-semibold" htmlFor="orders-products">Productos y precios en pesos</label>
          <p className="mt-1 text-sm text-muted">Pegá dos columnas de Excel o escribí un producto y su precio por línea. Hasta {catalogLimit} productos.</p>
          <textarea {...binding('products')} rows={4} required placeholder={example.products} spellCheck={false} />
        </div>
        <label className="block font-semibold">Entrega
          <select {...binding('delivery')}>{deliveryOptions.map(value => <option key={value}>{value}</option>)}</select>
        </label>
        {error && error.field !== 'previous' && <p role="alert" className="text-sm font-medium text-coral-strong" id="orders-error">{error.error}</p>}
        <button type="submit" className={buttonClass('primary','lg') + ' w-full sm:w-auto'}>Crear catálogo y QR</button>
        <p className="text-pretty text-sm text-muted">Cualquier persona con el link puede ver tu catálogo y tu número. Usá solo datos públicos.</p>
      </form>
    </>
  );
}
