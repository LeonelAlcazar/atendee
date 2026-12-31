'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { giftLimits, giftThemes, makeGift, type Gift, type GiftInput, type GiftIssue } from '@/lib/gift-maker';

const empty: GiftInput = {
  business: '', recipient: '', sender: '', kind: 'amount', amount: '', service: '', code: '', message: '', theme: 'Jardín',
};
const example: GiftInput = {
  ...empty, business: 'Casa Naranjo', recipient: 'Julia', sender: 'Martina', amount: '35.000',
  service: 'Una clase de cerámica para dos', code: 'REGALO-042', message: 'Un ratito para vos y para hacer algo que te gusta. ¡Feliz cumple!',
};
const colors = {
  Jardín: { base: '#103e31', ink: '#fffbea', accent: '#d6e6ab', detail: '#88b59a' },
  Sol: { base: '#ffefd9', ink: '#542211', accent: '#9e331b', detail: '#ea7841' },
  Luna: { base: '#1b1c39', ink: '#fffaf1', accent: '#ffe0a0', detail: '#b1a9dd' },
};
const field = 'mt-2 block w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
const label = 'block min-w-0 text-sm font-semibold';
const optional = <span className="font-normal text-muted">(opcional)</span>;

// Inline vectors stay sharp both in the small style picker and in a PDF.
function Ornament({ theme }: { theme: Gift['theme'] }) {
  const { detail, accent } = colors[theme];
  return (
    <svg viewBox="0 0 200 200" aria-hidden className="block size-full" fill="none">
      {theme === 'Jardín' ? (
        <g transform="rotate(28 100 100)">
          <path d="M102 190 Q70 105 108 16" stroke={accent} strokeWidth="2" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${i * 43})`}>
              <path d="M92 81 Q43 79 34 24 Q86 34 92 81" fill={detail} />
              <path d="M91 98 Q96 52 157 43 Q142 93 91 98" fill={accent} />
            </g>
          ))}
          <path d="M95 56 Q83 15 118 4 Q127 31 95 56" fill={accent} />
        </g>
      ) : theme === 'Sol' ? (
        <g>
          {Array.from({ length: 18 }, (_, i) => (
            <path key={i} d="M100 15 Q122 38 100 78 Q78 38 100 15" transform={`rotate(${i * 20} 100 100)`}
              fill={i % 2 ? detail : accent} />
          ))}
          <circle cx="100" cy="100" r="17" fill={accent} />
          <circle cx="100" cy="100" r="94" stroke={accent} />
        </g>
      ) : (
        <>
          <circle cx="100" cy="100" r="79" stroke={detail} />
          <circle cx="100" cy="100" r="91" stroke={detail} opacity=".6" />
          <path d="M112 43 A58 58 0 1 0 157 113 A52 52 0 0 1 112 43" fill={accent} />
          {[[133, 72, 1], [65, 20, .65], [163, 140, .55], [26, 116, .6]].map(([x, y, size]) => (
            <path key={x} d="M0 -21 Q2 -2 16 0 Q2 2 0 21 Q-2 2 -16 0 Q-2 -2 0 -21"
              transform={`translate(${x} ${y}) scale(${size})`} fill={accent} />
          ))}
        </>
      )}
    </svg>
  );
}

function GiftSheet({ gift }: { gift: Gift }) {
  const { base, ink, accent } = colors[gift.theme];
  const valueSize = gift.kind === 'service'
    ? 'text-[clamp(1.4rem,7cqw,2.625rem)]'
    : gift.value.length > 14 ? 'text-[min(7cqw,3.2rem)]' : 'text-[min(10cqw,4rem)]';
  return (
    <>
      <section data-print-sheet data-tool-result aria-label="Tu tarjeta de regalo"
        className="relative isolate mt-6 w-full min-w-0 scroll-mt-20 break-inside-avoid overflow-hidden rounded-2xl p-6 shadow-card [overflow-wrap:anywhere] sm:p-10 print:max-w-[170mm]"
        style={{ color: ink, background: base, containerType: 'inline-size', printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}>
        <div aria-hidden className="pointer-events-none absolute inset-2 rounded-[1.125rem] border border-current opacity-35 sm:inset-3" />
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-base font-semibold tracking-tight sm:text-xl">{gift.business}</p>
            <h2 className="mt-1 text-sm font-medium sm:text-base" style={{ color: accent }}>Tarjeta de regalo</h2>
          </div>
          <div className="-mb-3 aspect-square w-[30%] max-w-36 shrink-0"><Ornament theme={gift.theme} /></div>
        </div>
        <p className="mt-7 text-lg font-medium tracking-tight sm:text-2xl">Para {gift.recipient}</p>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
          <p className={`${valueSize} font-semibold leading-[1.08] tracking-tight`}>{gift.value}</p>
          {gift.kind === 'amount' && <span className="text-sm font-semibold" style={{ color: accent }}>ARS</span>}
        </div>
        {gift.message && <p className="mt-5 max-w-md whitespace-pre-line text-pretty text-[0.9375rem] leading-relaxed sm:text-lg">{gift.message}</p>}
        {gift.sender && <p className="mt-2 font-medium" style={{ color: accent }}>De parte de {gift.sender}</p>}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-current/30 pt-4">
          <span className="text-sm" style={{ color: accent }}>Código de control</span>
          <span className="font-semibold tabular-nums">{gift.code}</span>
        </div>
      </section>
      <ToolActions tool="gift" text={gift.text} print />
    </>
  );
}

export function GiftMaker() {
  const offer = useToolOffer('gift');
  const [input, setInput] = useState(empty);
  const [result, setResult] = useState<Gift>();
  const [issue, setIssue] = useState<GiftIssue>();
  const keys = ['business', 'recipient', 'sender', 'amount', 'service', 'code', 'message'] as const;
  const usingExample = keys.every((key) => input[key] === example[key]);
  const hasContent = keys.some((key) => input[key].trim());
  function change(patch: Partial<GiftInput>) {
    setInput({ ...input, ...patch });
    setResult(undefined);
    setIssue(undefined);
  }

  function bind(key: (typeof keys)[number]) {
    const invalid = issue?.field === key;
    return {
      id: 'gift-' + key,
      value: input[key],
      maxLength: key === 'amount' || key === 'code' ? undefined : giftLimits[key],
      'aria-invalid': invalid,
      'aria-describedby': invalid ? 'gift-error' : key === 'code' ? 'gift-code-help' : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change({ [key]: event.target.value }),
    };
  }

  return (
    <>
      <form autoComplete="off" noValidate data-no-print onSubmit={(event) => {
        event.preventDefault();
        if (result) return;
        const next = makeGift(input);
        if ('error' in next) {
          setIssue(next);
          document.getElementById('gift-' + next.field)?.focus();
          return;
        }
        offer(() => setResult(next), 'Crear mi tarjeta gratis');
      }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold">Elegí un diseño</span>
          <button type="button" disabled={!usingExample && hasContent} className="min-h-11 text-sm font-semibold text-coral-strong enabled:hover:underline disabled:text-muted"
            onClick={() => change({ ...(usingExample ? empty : example), kind: input.kind, theme: input.theme })}>
            {usingExample ? 'Quitar ejemplo' : 'Usar ejemplo'}
          </button>
        </div>
        <div role="group" aria-label="Diseño de la tarjeta" className="mt-1 grid grid-cols-3 gap-2.5">
          {giftThemes.map((theme) => (
            <button key={theme} type="button" aria-pressed={theme === input.theme} onClick={() => change({ theme })}
              className="relative flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-lg px-1 py-3 text-sm font-semibold aria-pressed:ring-1 aria-pressed:ring-ink aria-pressed:ring-offset-2 sm:flex-row sm:gap-3"
              style={{ backgroundColor: colors[theme].base, color: colors[theme].ink }}>
              <span className="size-9 sm:size-12"><Ornament theme={theme} /></span>
              {theme}
              {input.theme === theme && <Check size={14} className="absolute right-1.5 top-2" aria-hidden />}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className={label}>Nombre del negocio<input {...bind('business')} className={field + ' h-12'} required /></label>
          <label className={label}>Para quién es<input {...bind('recipient')} className={field + ' h-12'} required /></label>
        </div>
        <div role="group" aria-label="Tipo de regalo" className="mt-5 grid grid-cols-2 rounded-2xl bg-bg p-1">
          {(['amount', 'service'] as const).map((kind) => (
            <button type="button" key={kind} aria-pressed={input.kind === kind} onClick={() => change({ kind })}
              className="min-h-11 rounded-xl px-2 text-sm font-semibold text-muted aria-pressed:bg-forest aria-pressed:text-white">
              {kind === 'amount' ? 'Importe' : 'Servicio'}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {input.kind === 'amount'
            ? <label className={label}>Importe en pesos ($)<input {...bind('amount')} className={field + ' h-12 tabular-nums'} inputMode="decimal" placeholder="Ej. 35.000" required /></label>
            : <label className={label}>Servicio incluido<input {...bind('service')} className={field + ' h-12'} placeholder="Ej. Clase para dos" required /></label>}
          <label className={label}>Código de control<input {...bind('code')} className={field + ' h-12'} autoCapitalize="none" spellCheck={false} placeholder="Ej. REGALO-042" required /></label>
        </div>
        <p id="gift-code-help" className="mt-2 text-sm text-muted">Asigná un código distinto a cada tarjeta. Tu negocio registra la emisión y el canje.</p>
        <label className={label + ' mt-4'}>De parte de {optional}<input {...bind('sender')} className={field + ' h-12'} /></label>
        <label className={label + ' mt-4'}>Dedicatoria {optional}<textarea {...bind('message')} className={field + ' resize-y py-3'} rows={2} placeholder="Hasta 200 caracteres" /></label>
        {issue && <p id="gift-error" className="mt-4 text-sm font-medium text-coral-strong" role="alert">{issue.error}</p>}
        {!result && <button type="submit" className={buttonClass('primary', 'lg') + ' mt-6 w-full sm:w-auto'}>Crear tarjeta de regalo</button>}
      </form>
      {result && <GiftSheet gift={result} />}
    </>
  );
}
