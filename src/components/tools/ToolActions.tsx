'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { Button, buttonClass } from '@/components/ui/Button';
import { pages } from '@/content/pages';
import { trackFunnel } from '@/lib/funnel';
import { buildSignupLink, pageRef, signupRef } from '@/lib/signup';
import { buildWaLink, waRef } from '@/lib/wa';

// These strings are the only context sent to the sales chat. Keep the
// visitor's work (customer, prices, text and URL) out of links and analytics.
const invitations = {
  reminder: {
    line: 'Con Turnos configurado, Atende envía los recordatorios por WhatsApp. Tu equipo sigue las respuestas.',
    question: 'Hola, quiero activar recordatorios de turnos por WhatsApp para mi negocio.',
  },
  stock: {
    line: 'Atende consulta tu planilla de stock conectada y responde desde WhatsApp. Tu equipo mantiene el inventario.',
    question: 'Hola, quiero conectar mi planilla de stock para responder consultas por WhatsApp.',
  },
  bio: {
    line: 'Atende registra contactos en tu planilla conectada cuando te escriben por WhatsApp. Vos supervisás.',
    question: 'Hola, quiero automatizar la atención de los clientes que llegan desde mi perfil.',
  },
  draw: {
    line: 'Atende responde las consultas que llegan por WhatsApp y registra interesados en tu planilla conectada.',
    question: 'Hola, quiero automatizar las consultas de clientes que llegan por redes sociales.',
  },
  barcode: {
    line: 'Atende consulta tu catálogo conectado por código de producto y responde precios por WhatsApp.',
    question: 'Hola, quiero que Atende consulte mi catálogo de productos por WhatsApp.',
  },
  balance: {
    line: 'Atende conversa con tus clientes por WhatsApp y cotiza con tu sistema conectado. Vos supervisás.',
    question: 'Hola, quiero automatizar la atención de ventas por WhatsApp.',
  },
  price: {
    line: 'Atende consulta la lista que conectás y responde precios por WhatsApp. Vos elegís qué puede cotizar.',
    question: 'Hola, quiero automatizar las consultas de precios por WhatsApp con mi catálogo.',
  },
  quote: {
    line: 'Atende pide los datos por WhatsApp y cotiza con tu sistema conectado. Tu equipo supervisa.',
    question: 'Hola, quiero automatizar presupuestos por WhatsApp. ¿Cómo conecto mi sistema de precios?',
  },
  list: {
    line: 'Atende consulta tu planilla conectada y responde por WhatsApp. Tu equipo mantiene los precios al día.',
    question: 'Hola, quiero que Atende consulte mi lista de precios para atender a mis clientes por WhatsApp.',
  },
  qr: {
    line: 'Atende responde por WhatsApp y registra consultas en tu planilla conectada. Tu equipo puede intervenir.',
    question: 'Hola, quiero automatizar la atención por WhatsApp de los clientes que llegan a mi negocio.',
  },
};

type Tool = keyof typeof invitations;

function Invitation({ tool, signup }: { tool: Tool; signup?: string }) {
  const { path } = pages[tool];
  const { line, question } = invitations[tool];
  return (
    <aside data-nosnippet="" data-tool-offer aria-label="Automatizar la atención"
      className="mt-6 border-t border-line pt-5">
      <h2 className="text-balance text-title">¿Querés automatizar tu atención al cliente?</h2>
      <p className="mt-2 max-w-xl text-pretty leading-snug text-muted">{line}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          href={signup ?? buildSignupLink(signupRef(pageRef(path), 'resultado'))}
          className="!px-3 max-sm:!text-sm"
          data-cta={`tool-${tool}-app`}
        >
          {tool === 'reminder' ? 'Configurar en Atende' : 'Crear mi espacio'}
        </Button>
        <Button
          href={buildWaLink(question, waRef(path, 'resultado'))}
          variant="outline"
          aria-label="Preguntar por WhatsApp"
          className="!px-3 max-sm:!text-sm"
          data-cta={`tool-${tool}-whatsapp`}
        >
          Preguntar
        </Button>
      </div>
    </aside>
  );
}

type Actions = {
  tool: Tool;
  text?: string;
  signup?: string;
  print?: boolean;
  children?: ReactNode;
};

export function ToolActions({ tool, text, print, signup, children }: Actions) {
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState(false);
  const actions = useRef<HTMLDivElement>(null);
  const reported = useRef(false);
  const manualCopy = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    setCopied(false);
    setManual(false);
  }, [text]);
  useEffect(() => {
    if (!reported.current) {
      reported.current = true;
      trackFunnel('atende_tool_use', { tool_name: tool, action: 'result' });
    }
    // On a small screen show the start of the finished work first.
    // QuoteMaker already focuses its document heading after creation.
    const el = actions.current;
    if (tool !== 'quote' && el && el.getBoundingClientRect().bottom > window.innerHeight) {
      el.closest('[data-tool]')?.querySelector('[data-tool-result]')?.scrollIntoView({ block: 'start' });
    }
  }, [tool]);

  useEffect(() => {
    if (manual) manualCopy.current?.select();
  }, [manual]);

  function confirmCopy() {
    setCopied(true);
    setManual(false);
    trackFunnel('atende_tool_use', { tool_name: tool, action: 'copy' });
  }

  async function copy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      confirmCopy();
    } catch {
      setManual(true);
      manualCopy.current?.select();
    }
  }

  return (
    <div ref={actions} data-no-print className="mt-5">
      <div className="flex flex-wrap gap-2.5 max-sm:flex-col">
        {children}
        {text && (
          <button type="button" className={buttonClass('dark')} onClick={copy}>
            {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
            <span aria-live="polite">
              {copied ? 'Copiado' : tool === 'price' || tool === 'balance' ? 'Copiar cálculo' : 'Copiar para WhatsApp'}
            </span>
          </button>
        )}
        {print && (
          <button
            type="button"
            className={buttonClass('outline')}
            onClick={() => {
              trackFunnel('atende_tool_use', { tool_name: tool, action: 'print' });
              window.print();
            }}
          >
            <Printer size={17} aria-hidden /> Imprimir / PDF
          </button>
        )}
      </div>
      {manual && (
        <label className="mt-3 block text-sm">
          Elegí «Copiar» sobre el texto seleccionado.
          <textarea
            className="mt-2 block w-full rounded-lg border p-3 text-base"
            readOnly rows={4} ref={manualCopy} value={text}
            onFocus={(e) => e.currentTarget.select()}
            onCopy={(e) => {
              const field = e.currentTarget;
              if (!field.selectionStart && field.selectionEnd === text?.length) confirmCopy();
            }}
          />
        </label>
      )}
      <Invitation tool={tool} signup={signup} />
    </div>
  );
}
