'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Download } from 'lucide-react';
import { buttonClass } from '@/components/ui/Button';
import { qrDestination } from '@/lib/qr-destination';
import { qrPng } from '@/lib/qr-png';
import { trackFunnel } from '@/lib/funnel';
import { useToolOffer } from './ToolOffer';
import { ToolActions } from './ToolActions';

const field = 'mt-2 block min-h-12 w-full rounded-lg border border-line-strong px-3 py-2.5 text-base font-normal placeholder:text-muted';
type Poster = { src: string; host: string };

export function BusinessQr() {
  const offer = useToolOffer('qr');
  const [link, setLink] = useState('');
  const [label, setLabel] = useState('');
  const [error, setError] = useState('');
  const [poster, setPoster] = useState<Poster>();

  useEffect(() => {
    if (!poster) return;
    return () => URL.revokeObjectURL(poster.src);
  }, [poster]);

  function create(event: FormEvent) {
    event.preventDefault();
    const destination = qrDestination(link);
    if (!destination) {
      setError('Usá un enlace web público y sin espacios. Si es muy largo, probá con el enlace directo de la página.');
      return;
    }
    offer(() => {
      const blob = new Blob([qrPng(destination.href).slice()], { type: 'image/png' });
      setPoster({ src: URL.createObjectURL(blob), host: destination.host });
      setError('');
    }, 'Crear mi QR gratis');
  }

  return (
    <>
      <form data-no-print onSubmit={create} noValidate>
        <label className="block font-semibold">
          Enlace al menú, catálogo o sitio
          <input
            type="url" inputMode="url" autoComplete="off" autoCapitalize="none" spellCheck={false}
            className={field} placeholder="https://tunegocio.com.ar/menu" value={link}
            aria-invalid={!!error} aria-describedby={error ? 'error-qr' : undefined}
            onChange={(event) => {
              setLink(event.target.value);
              setPoster(undefined);
              setError('');
            }}
          />
        </label>
        {error && <p id="error-qr" role="alert" className="mt-2 text-sm text-coral-strong">{error}</p>}
        <label className="mt-5 block font-semibold">
          Título del cartel <span className="font-normal text-muted">(opcional)</span>
          <input
            className={field} placeholder="Escaneá para ver la carta" maxLength={80}
            autoComplete="off" value={label}
            onChange={(event) => setLabel(event.target.value)}
          />
        </label>
        <p className="mt-2 text-sm text-muted">El título se imprime en el cartel. El PNG incluye solo el QR.</p>
        {!poster && (
          <button type="submit" className={buttonClass() + ' mt-5 w-full sm:w-auto'}>Crear código QR</button>
        )}
      </form>
      {poster && (
        <>
          <section data-tool-result aria-label="Tu cartel con código QR" data-print-sheet
            className="mt-6 scroll-mb-6 rounded-2xl border border-line p-5 text-center print:border-none print:pt-24">
            {label.trim() && (
              <h2 className="mb-2 text-balance text-title [overflow-wrap:anywhere] print:text-4xl">{label.trim()}</h2>
            )}
            {/* Generated locally, with a four-module white border included. */}
            <img src={poster.src} width={220} height={220} className="mx-auto h-auto max-w-full print:w-[115mm]"
              alt={'Código QR para ' + poster.host} />
            <p className="mt-1 text-sm font-medium text-muted [overflow-wrap:anywhere] print:text-lg">{poster.host}</p>
          </section>
          <ToolActions key={poster.src} tool="qr" print>
            <a
              href={poster.src}
              download="codigo-qr.png"
              className={buttonClass('dark')}
              onClick={() => trackFunnel('atende_tool_use', { tool_name: 'qr', action: 'download' })}
            >
              <Download aria-hidden size={17} /> Descargar PNG
            </a>
          </ToolActions>
        </>
      )}
    </>
  );
}
