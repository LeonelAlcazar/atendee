'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Wordmark } from '@/components/ui/Wordmark';
import { Button, buttonClass } from '@/components/ui/Button';
import { pages } from '@/content/pages';
import { buildSignupLink, pageRef, signupRef } from '@/lib/signup';
import { trackFunnel } from '@/lib/funnel';

const pitch = {
  orders: 'Conectá tu catálogo y una planilla de pedidos a Atende para consultar stock y registrar compras por WhatsApp.',
  card: 'Cuando alguien escanea tu tarjeta y te escribe, Atende puede registrar la consulta en tu planilla conectada.',
  cash: 'Atende puede pasar los comprobantes que llegan por WhatsApp a tu equipo para que revise cada pago.',
  welcome: 'Atende pide los datos que necesitás por WhatsApp y guarda la consulta en tu planilla conectada.',
  gift: 'Atende puede consultar tu lista de servicios conectada y anotar solicitudes de regalo que llegan por WhatsApp.',
  flow: 'Atende permite programar avisos de pago por WhatsApp con los saldos pendientes de tu planilla conectada.',
  collection: 'Conectá tu planilla de saldos y programá con Atende los recordatorios de pago por WhatsApp.',
  price: 'Con tu lista de precios conectada, Atende cotiza por WhatsApp mientras vos trabajás.',
  quote: 'Atende pide los datos, consulta tu sistema conectado y prepara la cotización por WhatsApp.',
  list: 'Atende consulta la lista que conectás y responde con el precio que corresponde a cada cliente.',
  qr: 'Cuando te escriben por WhatsApp, Atende consulta tu catálogo conectado y registra el interés en tu planilla.',
  linkGenerator: 'Cuando un cliente abre tu link y te escribe, Atende puede resolver la consulta con los sistemas que conectás.',
  reminder: 'Con Turnos configurado, Atende envía recordatorios por WhatsApp y tu equipo puede seguir las respuestas.',
  bio: 'Cuando un cliente llega desde tu perfil, Atende puede cotizar por WhatsApp con tu catálogo conectado.',
  stock: 'Atende consulta tu planilla conectada y responde por WhatsApp qué productos quedan disponibles.',
  draw: 'Atende responde las consultas de tu comunidad por WhatsApp y anota interesados en tu planilla conectada.',
  balance: 'Atende consulta precios y registra solicitudes de presupuesto en tus herramientas conectadas.',
  barcode: 'Atende busca productos por código en tu catálogo conectado y responde por WhatsApp si hay stock.',
};
type Key = keyof typeof pitch;
type Request = { tool: Key; run: () => void; label: string; signup?: string };
const OfferContext = createContext<((request: Request) => void) | null>(null);

export function useToolOffer(tool: Key) {
  const open = useContext(OfferContext);
  if (!open) throw new Error('Missing ToolOfferProvider');
  return (run: () => void, label: string, signup?: string) => open({ tool, run, label, signup });
}

// The provider lives outside the form. A valid submission supplies a
// continuation, so clipboard writes and downloads stay in the click handler.
export function ToolOfferProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<Request | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const acceptedFree = useRef(new Set<Key>());

  function open(next: Request) {
    if (acceptedFree.current.has(next.tool)) {
      next.run();
      return;
    }
    setRequest(next);
    trackFunnel('atende_tool_offer', { tool_name: next.tool, action: 'view' });
  }

  useEffect(() => {
    if (!request) return;
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element.showModal();
    return () => {
      document.body.style.overflow = overflow;
      element.close();
    };
  }, [request]);

  function close(proceed: boolean) {
    if (!request) return;
    dialog.current?.close();
    setRequest(null);
    trackFunnel('atende_tool_offer', { tool_name: request.tool, action: proceed ? 'free' : 'dismiss' });
    if (proceed) {
      acceptedFree.current.add(request.tool);
      request.run();
    }
  }

  return (
    <OfferContext.Provider value={open}>
      {children}
      {request && (
        <dialog ref={dialog} data-no-print data-nosnippet="" aria-labelledby="offer-title"
          aria-describedby="offer-copy" onCancel={event => { event.preventDefault(); close(false); }}
          className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[27rem] overflow-y-auto rounded-3xl bg-surface text-ink shadow-float backdrop:bg-ink/55 backdrop:backdrop-blur-sm">
          <div className="bg-forest p-6 text-white sm:p-8">
            <div className="flex items-center justify-between">
              <Wordmark className="text-2xl !text-white" />
              <button type="button" className="-mr-2 grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Cerrar oferta" onClick={() => close(false)}><X size={18} aria-hidden /></button>
            </div>
            <h2 id="offer-title" className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-tight">
              Automatizá tu atención al cliente por WhatsApp.
            </h2>
            <p id="offer-copy" className="mt-3 leading-snug text-white/85">{pitch[request.tool]} Vos supervisás.</p>
          </div>
          <div className="p-5 sm:p-6">
            <Button href="/precios" target="_blank" rel="noopener noreferrer" className="w-full"
              data-cta={`tool-${request.tool}-plans`}>
              Ver planes y suscribirme <ArrowUpRight size={17} aria-hidden />
            </Button>
            <Button href={request.signup ?? buildSignupLink(signupRef(pageRef(pages[request.tool].path), 'oferta'))}
              target="_blank" rel="noopener noreferrer" variant="outline" className="mt-2 w-full"
              data-cta={`tool-${request.tool}-offer-app`}>
              {request.signup ? 'Configurar en Atende' : 'Crear mi espacio'}
            </Button>
            <div className="mt-4 border-t border-line pt-3">
              <button type="button" className={buttonClass('dark') + ' w-full'} onClick={() => close(true)}>
                {request.label}
              </button>
              <p className="mt-2 text-center text-sm text-muted">Podés seguir sin suscribirte.</p>
            </div>
          </div>
        </dialog>
      )}
    </OfferContext.Provider>
  );
}
