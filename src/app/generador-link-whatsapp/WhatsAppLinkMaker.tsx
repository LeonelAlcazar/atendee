'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { qrPng } from '@/lib/qr-png';
import { Button, buttonClass } from '@/components/ui/Button';
import { buildSignupLink, pageRef, signupRef } from '@/lib/signup';
import { buildWaLink, waRef } from '@/lib/wa';
import { pages } from '@/content/pages';
import { trackFunnel } from '@/lib/funnel';
import { makeWhatsAppLink } from '@/lib/whatsapp-link';

const field = 'min-h-12 w-full rounded-lg border border-line-strong bg-surface px-2.5 py-3 text-base placeholder:text-muted';

function LinkResult({ link }: { link: string | null }) {
  const offer = useToolOffer('linkGenerator');
  const [downloaded, setDownloaded] = useState(false);
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');
  const invitation = useRef<HTMLElement>(null);
  const output = useRef<HTMLInputElement>(null);
  const copied = status === 'copied';
  const [tested, setTested] = useState(false);
  const used = copied || downloaded || tested;
  const placement = copied ? 'copiado' : downloaded ? 'descarga' : 'prueba';
  const path = pages.linkGenerator.path;
  const signup = buildSignupLink(signupRef(pageRef(path), placement));
  const ask = buildWaLink('Hola, ya creé mi link. Quiero automatizar la atención al cliente por WhatsApp con Atende.', waRef(path, placement));

  useEffect(() => {
    if (used) invitation.current?.scrollIntoView({ block: 'nearest' });
  }, [used]);

  useEffect(() => {
    if (status === 'manual') {
      output.current?.focus();
      output.current?.select();
    }
  }, [status]);

  function confirmCopy() {
    setStatus('copied');
    trackFunnel('atende_link_copy', {});
  }

  async function copy() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      confirmCopy();
    } catch {
      setStatus('manual');
    }
  }

  function download() {
    if (!link) return;
    const png = new Blob([qrPng(link).slice()], { type: 'image/png' });
    const url = URL.createObjectURL(png);
    const a = document.createElement('a');
    a.download = 'whatsapp-qr.png';
    a.href = url;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    setDownloaded(true);
    trackFunnel('atende_qr_download', {});
  }

  return (
    <>
      {link && (
        <div className="mt-4 flex min-w-0 items-center gap-2 border-t border-line pt-3">
          {used || status === 'manual' ? (
            <input
              readOnly
              aria-label="Tu link de WhatsApp"
              className="min-w-0 flex-1 truncate rounded-lg py-2 text-[0.9375rem] font-medium text-forest"
              value={link}
              ref={output}
              onFocus={(e) => e.currentTarget.select()}
              onCopy={(e) => {
                const input = e.currentTarget;
                if (input.selectionStart === 0 && input.selectionEnd === link.length) confirmCopy();
              }}
            />
          ) : (
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-forest">
              Chat con +{new URL(link).pathname.slice(1)}
            </span>
          )}
          <button
            type="button"
            onClick={() => offer(() => {
              setTested(true);
              window.open(link, '_blank', 'noopener,noreferrer');
            }, 'Probar mi link gratis')}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:underline"
          >
            Probar <ExternalLink aria-hidden size={14} />
          </button>
        </div>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
        <button
          type="button"
          disabled={!link}
          onClick={() => offer(() => { void copy(); }, 'Copiar link gratis')}
          className={buttonClass(copied ? 'dark' : 'primary') + ' min-w-0 whitespace-nowrap !px-1 max-sm:!text-sm disabled:cursor-not-allowed disabled:opacity-50'}
        >
          {copied ? <Check size={17} className="max-[375px]:hidden" aria-hidden /> : <Copy size={17} className="max-[375px]:hidden" aria-hidden />}
          <span aria-live="polite">{copied ? 'Link copiado' : 'Copiar link'}</span>
        </button>
        <button
          type="button"
          disabled={!link}
          onClick={() => offer(download, 'Descargar QR gratis')}
          className={buttonClass('outline') + ' min-w-0 whitespace-nowrap !px-1 max-sm:!text-sm disabled:cursor-not-allowed disabled:opacity-50'}
        >
          <Download size={17} className="max-[375px]:hidden" aria-hidden /> Descargar QR
        </button>
      </div>
      {status === 'manual' && (
        <p role="status" className="mt-3 text-sm text-muted">
          Tu navegador bloqueó el copiado automático. Elegí «Copiar» sobre el link seleccionado.
        </p>
      )}
      {used && (
        <aside ref={invitation} data-tool-offer aria-label="Automatizar la atención" data-nosnippet="" className="mt-5 scroll-mb-7 border-t border-line pt-5">
          <h2 className="text-balance text-title">¿Querés automatizar tu atención al cliente?</h2>
          <p className="mt-2 text-pretty leading-snug text-muted">
            Atende conversa por WhatsApp y trabaja en tus sistemas conectados. Vos supervisás.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button href={signup} className="!px-3 max-sm:!text-sm" data-cta={`generador-${placement}-app`}>Crear mi espacio</Button>
            <Button href={ask} className="!px-3 max-sm:!text-sm" variant="outline" data-cta={`generador-${placement}-whatsapp`} aria-label="Preguntar por WhatsApp">Preguntar</Button>
          </div>
        </aside>
      )}
    </>
  );
}

export function WhatsAppLinkMaker() {
  const [number, setNumber] = useState('');
  const [message, setMessage] = useState('');
  const [mode, setMode] = useState<'ar' | 'international'>('ar');
  const [touched, setTouched] = useState(false);
  const link = makeWhatsAppLink(number, message, mode);
  const invalid = touched && !!number.trim() && !link;

  return (
    <section aria-label="Crear un link de WhatsApp" id="generador" data-clarity-mask="true"
      className="mt-6 rounded-3xl bg-surface p-4 shadow-card sm:mt-8 sm:p-8">
      <label htmlFor="telefono" className="block font-semibold">Número de WhatsApp</label>
      <div className="mt-2 flex gap-2 max-[340px]:flex-col">
        <select
          aria-label="Formato del número"
          value={mode}
          onChange={(event) => {
            setMode(event.target.value === 'ar' ? 'ar' : 'international');
            setTouched(false);
          }}
          className="min-h-12 min-[341px]:max-w-[46%] rounded-lg border border-line-strong bg-surface px-2 text-base"
        >
          <option value="ar">Argentina</option>
          <option value="international">Otro país</option>
        </select>
        <input
          id="telefono"
          type="tel"
          inputMode="tel"
          autoComplete="off"
          maxLength={36}
          aria-describedby="formato"
          aria-invalid={invalid}
          className={field + ' min-w-0 flex-1'}
          placeholder={mode === 'ar' ? '351 000 0000' : '+598 99 000 000'}
          value={number}
          onBlur={() => setTouched(true)}
          onChange={(event) => setNumber(event.target.value)}
        />
      </div>
      <p id="formato" aria-live="polite" className={'mt-2 text-sm ' + (invalid ? 'text-coral-strong' : 'text-muted')}>
        {mode === 'ar'
          ? invalid ? 'Revisá el celular. Usá 10 dígitos con código de área, sin 0 ni 15.' : 'Usá código de área. Sumamos el +54\u00a09.'
          : invalid ? 'Revisá el número y el código de país. Usá entre 7 y 15 dígitos.' : 'Incluí el código de país y el número completo.'}
      </p>
      <label htmlFor="mensaje" className="mt-5 block font-semibold">
        Mensaje <span className="font-normal text-muted">(opcional)</span>
      </label>
      <textarea
        id="mensaje"
        value={message}
        rows={2}
        autoComplete="off"
        maxLength={180}
        placeholder="Hola, vi tu perfil y quería hacer una consulta."
        className={field + ' mt-2 block resize-y'}
        onChange={(event) => setMessage(event.target.value)}
      />
      {/* Reset the copy receipt as soon as the destination changes. */}
      <LinkResult key={link} link={link} />
      <noscript>Para copiar el enlace y descargar el QR, activá JavaScript. Más abajo tenés el formato para armarlo a mano.</noscript>
    </section>
  );
}
