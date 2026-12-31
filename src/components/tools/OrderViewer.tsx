'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, Minus, Plus, ShoppingBag, Store } from 'lucide-react';
import { buttonClass } from '@/components/ui/Button';
import { Wordmark } from '@/components/ui/Wordmark';
import { catalogFromHash, deliveryOptions, maxUnits, orderSummary, type Catalog } from '@/lib/order-catalog';
import { money } from '@/lib/tool-numbers';

function Creator() {
  return (
    <a href="/formulario-de-pedidos-whatsapp" target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 font-semibold underline underline-offset-4">
      Creá tu catálogo gratis <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

function Basket({ catalog }: { catalog: Catalog }) {
  const [counts, setCounts] = useState(() => catalog.items.map(() => 0));
  const [shipping, setShipping] = useState(false);
  const [note, setNote] = useState('');
  const summary = orderSummary(catalog, counts, shipping, note);
  const phone = '+' + catalog.phone;

  function adjust(i: number, delta: number) {
    setCounts(current => current.map((count, index) => index === i ? Math.min(maxUnits, Math.max(0, count + delta)) : count));
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-xl flex-col bg-surface shadow-card sm:my-8 sm:min-h-0 sm:rounded-3xl">
      <header className="relative isolate overflow-hidden bg-forest px-5 pb-7 pt-9 text-white sm:rounded-t-3xl sm:p-9">
        <div aria-hidden className="absolute -right-14 -top-24 -z-10 size-72 rounded-full border border-white/15 ring-[32px] ring-white/5" />
        <Store className="mb-5" size={28} strokeWidth={1.6} aria-hidden />
        <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-4xl"><bdi>{catalog.business}</bdi></h1>
        <p className="mt-2 text-sm font-medium text-white/85">WhatsApp {phone} · {catalog.delivery}</p>
      </header>
      <div className="flex-1 px-4 py-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-title">Armá tu pedido</h2>
          <span className="text-sm text-muted">Pesos argentinos</span>
        </div>
        <ul className="mt-3 divide-y border-b">
          {catalog.items.map(({ name, cents }, index) => {
            const qty = counts[index];
            const control = 'grid size-11 shrink-0 place-items-center rounded-full disabled:opacity-40';
            return (
              <li key={index} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="min-w-0 flex-[1_1_8rem] [overflow-wrap:anywhere]">
                  <h3 className="text-pretty text-base font-semibold leading-snug"><bdi>{name}</bdi></h3>
                  <p className="mt-1 text-sm text-muted tabular-nums">{money(cents / 100)}</p>
                </div>
                <div className="flex items-center gap-0.5 rounded-full bg-bg">
                  <button type="button" className={control} aria-label={'Quitar una unidad de ' + name} disabled={!qty} onClick={() => adjust(index, -1)}>
                    <Minus size={17} aria-hidden />
                  </button>
                  <span className="w-6 text-center font-semibold tabular-nums">{qty}</span>
                  <button type="button" className={control + ' bg-forest text-white hover:bg-forest-deep'} aria-label={'Agregar una unidad de ' + name}
                    disabled={qty >= maxUnits} onClick={() => adjust(index, 1)}>
                    <Plus size={18} aria-hidden />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        {catalog.delivery === deliveryOptions[2] && (
          <fieldset className="mt-6">
            <legend className="mb-2 font-semibold">¿Cómo lo querés recibir?</legend>
            <div className="grid grid-cols-2 gap-2">
              {['Retiro', 'Envío'].map((label, index) => {
                const selected = shipping === Boolean(index);
                return (
                  <label key={label} className={`relative flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold ring-1 ring-inset focus-within:outline-2 ${selected ? 'bg-forest-tint text-forest ring-forest' : 'ring-line-strong'}`}>
                    <input className="sr-only" type="radio" name="entrega" checked={selected} onChange={() => setShipping(Boolean(index))} />
                    {selected && <Check size={16} aria-hidden />}{label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
        <label className="mt-5 block font-semibold">Aclaración <span className="text-sm font-normal text-muted">(opcional)</span>
          <textarea value={note} onChange={event => setNote(event.target.value)} rows={2} maxLength={160}
            placeholder="Por ejemplo, para retirar a la tarde"
            className="mt-2 block w-full resize-y rounded-xl p-3 font-normal ring-1 ring-inset ring-line-strong" />
        </label>
        <p className="mt-3 text-pretty text-sm text-muted">El comercio confirma el stock y los gastos de envío, si corresponden. Verificá el número antes de mandar el mensaje.</p>
        {summary.needsCopy && (
          <label className="mt-4 block text-sm font-medium">El pedido es largo. Copialo y pegalo en el chat que se abre abajo.
            <textarea readOnly rows={6} value={summary.text} onFocus={e => e.target.select()}
              className="mt-2 w-full rounded-xl p-3 text-base font-normal ring-1 ring-inset ring-line-strong" />
          </label>
        )}
        <div className="mt-7 text-center text-sm text-muted">
          <p>Catálogo de terceros creado con <Wordmark className="text-xl text-ink" /></p>
          <Creator />
        </div>
      </div>
      <div className="sticky bottom-0 border-t bg-white/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:rounded-b-3xl sm:px-8 sm:pb-6">
        <div aria-live="polite" className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-sm"><ShoppingBag size={17} aria-hidden />{summary.units === 1 ? '1 unidad' : `${summary.units} unidades`}</span>
          <strong className="text-lg font-semibold tabular-nums">{summary.total}</strong>
        </div>
        {summary.units ? (
          <a href={summary.needsCopy ? 'https://wa.me/' + catalog.phone : summary.url!}
            target="_blank" rel="ugc nofollow noopener noreferrer" referrerPolicy="no-referrer" className={buttonClass('primary', 'lg') + ' w-full'}>
            <MessageCircle size={19} aria-hidden />{summary.needsCopy ? 'Abrir chat para pegar' : 'Revisar en WhatsApp'}
          </a>
        ) : (
          <button type="button" disabled className={buttonClass('dark', 'lg') + ' w-full opacity-60'}>Elegí un producto</button>
        )}
      </div>
    </div>
  );
}

export function OrderViewer() {
  const [state, setState] = useState<{ hash: string; catalog: Catalog | null }>();
  useEffect(() => {
    const refresh = () => {
      const hash = window.location.hash;
      setState({ hash, catalog: catalogFromHash(hash) });
    };
    refresh();
    window.addEventListener('hashchange', refresh);
    return () => window.removeEventListener('hashchange', refresh);
  }, []);

  if (!state) return <p role="status" className="py-20 text-center text-muted">Abriendo catálogo…</p>;
  if (state.catalog) return <Basket key={state.hash} catalog={state.catalog} />;
  return (
    <div className="grid min-h-svh place-items-center px-6 text-center">
      <div className="max-w-sm">
        <Wordmark className="text-2xl" />
        <h1 className="mt-6 text-title">El enlace del catálogo está incompleto o es inválido</h1>
        <p className="my-3 text-pretty text-muted">Pedile al comercio que te lo pase completo, incluida la parte después del signo #.</p>
        <Creator />
      </div>
    </div>
  );
}
