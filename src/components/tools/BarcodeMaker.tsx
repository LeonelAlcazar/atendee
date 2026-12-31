'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Download } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { barcodeLabel, barcodePng, maxCopies, type BarcodeInput, type BarcodeLabel } from '@/lib/barcode';
import { trackFunnel } from '@/lib/funnel';
import { money } from '@/lib/tool-numbers';

const field = 'mt-2 block h-12 w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
type Label = BarcodeLabel & { src: string };

function LabelSheet({ label }: { label: Label }) {
  const { code, name, price, copies, src } = label;
  return (
    <>
      <p role="status" data-tool-result data-no-print className="mt-6 scroll-mt-6 text-sm font-semibold text-forest">
        {copies === 1 ? 'Una etiqueta lista para imprimir' : `Vista previa de una de las ${copies} etiquetas`}
      </p>
      <div data-print-sheet className="mt-2 rounded-2xl bg-bg p-3 sm:p-5 print:grid print:grid-cols-2 print:gap-2 print:bg-white print:p-0">
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} className={(i ? 'hidden print:block ' : '') +
            'mx-auto w-full max-w-sm break-inside-avoid rounded-lg bg-white px-3 py-4 text-center text-black [overflow-wrap:anywhere] print:max-w-none print:rounded-none print:border print:border-dashed print:border-black/40 print:px-2 print:py-3'}>
            {name && <p className="mb-2 font-semibold leading-tight">{name}</p>}
            <img src={src} alt={'Código de barras de ' + code} className="mx-auto block h-auto w-full" />
            <p className="mt-1 text-sm font-medium leading-tight">{code}</p>
            {price !== null && <p className="mt-2 text-xl font-semibold leading-tight tabular-nums">{money(price)}</p>}
          </div>
        ))}
      </div>
      <p data-no-print className="mt-3 text-sm text-muted">
        El PNG incluye solo las barras y sus márgenes. Imprimí una prueba y escaneala con tu lector antes de hacer más copias.
      </p>
      <ToolActions tool="barcode" print>
        <a href={src} download="codigo-de-barras.png" className={buttonClass('dark')}
          onClick={() => trackFunnel('atende_tool_use', { tool_name: 'barcode', action: 'download' })}>
          <Download size={17} aria-hidden /> Descargar PNG
        </a>
      </ToolActions>
    </>
  );
}

export function BarcodeMaker() {
  const offer = useToolOffer('barcode');
  const [input, setInput] = useState<BarcodeInput>({ code: '', name: '', price: '', copies: '1' });
  const [error, setError] = useState<{ field: keyof BarcodeInput; error: string }>();
  const [label, setLabel] = useState<Label>();

  useEffect(() => {
    if (label) return () => URL.revokeObjectURL(label.src);
  }, [label]);

  function controls(key: keyof BarcodeInput) {
    const invalid = error?.field === key;
    const hint = key === 'code' ? 'barcode-format' : key === 'copies' ? 'barcode-limit' : '';
    return {
      id: 'barcode-' + key,
      value: input[key],
      className: field,
      'aria-invalid': invalid,
      'aria-describedby': (invalid ? 'barcode-error' : hint) || undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        setInput({ ...input, [key]: event.target.value });
        setLabel(undefined);
        setError(undefined);
      },
    };
  }

  function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (label) return;
    const parsed = barcodeLabel(input);
    if (!parsed.ok) {
      setError(parsed);
      document.getElementById('barcode-' + parsed.field)?.focus();
      return;
    }
    offer(() => {
      const blob = new Blob([barcodePng(parsed.label.code).slice()], { type: 'image/png' });
      setLabel({ ...parsed.label, src: URL.createObjectURL(blob) });
    }, 'Crear mi código de barras gratis');
  }

  return (
    <>
      <form data-no-print onSubmit={create} autoComplete="off" noValidate className="space-y-5">
        <div>
          <label className="block font-semibold">
            Código interno
            <input {...controls('code')} required autoCapitalize="none" autoCorrect="off" spellCheck={false}
              placeholder="REM-001-A" />
          </label>
          <p id="barcode-format" className="mt-2 text-sm text-muted">
            Hasta 24 caracteres sin espacios. Usá letras de la A a la Z, números, punto, guion o guion bajo.
          </p>
        </div>
        <label className="block font-semibold">
          Nombre del producto <span className="font-normal text-muted">(opcional)</span>
          <input {...controls('name')} maxLength={64} placeholder="Remera azul talle M" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="min-w-0 font-semibold">
            Precio en pesos <span className="font-normal text-muted">(opcional)</span>
            <input {...controls('price')} inputMode="decimal" placeholder="12.500,50" />
          </label>
          <label className="min-w-0 font-semibold">
            Copias para imprimir
            <input {...controls('copies')} inputMode="numeric" required />
            <span id="barcode-limit" className="mt-2 block text-sm font-normal text-muted">De 1 a {maxCopies} por producto.</span>
          </label>
        </div>
        {error && <p id="barcode-error" role="alert" className="text-sm font-medium text-coral-strong">{error.error}</p>}
        {!label && (
          <button type="submit" className={buttonClass('primary', 'lg') + ' w-full sm:w-auto'}>
            Generar código de barras
          </button>
        )}
      </form>
      {label && <LabelSheet label={label} />}
    </>
  );
}
