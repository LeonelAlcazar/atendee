'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Check, ContactRound, Globe2, Mail, Phone } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { cardLimits, cardThemes, makeBusinessCard, type BusinessCard, type CardInput, type CardIssue } from '@/lib/business-card';
import { trackFunnel } from '@/lib/funnel';
import { qrPng } from '@/lib/qr-png';

const empty: CardInput = {
  name: '', company: '', role: '', phone: '', mode: 'ar', email: '', website: '', theme: 'Bosque', showQr: true,
};
const example: CardInput = {
  ...empty, name: 'Emilia Luna', company: 'Rama Estudio', role: 'Diseño de interiores',
  phone: '351 000 0000', email: 'hola@rama.example', website: 'rama.example',
};
const themes = {
  Bosque: { paper: '#0f3d2e', ink: '#fffdf3', accent: '#cbeaa7', decor: '#3c7056', swatch: 'bg-forest text-white' },
  Coral: { paper: '#fff1e6', ink: '#3a211b', accent: '#a23018', decor: '#fa987c', swatch: 'bg-coral-tint text-coral-strong' },
  Tinta: { paper: '#ffffff', ink: '#202020', accent: '#202020', decor: '#202020', swatch: 'bg-ink text-white' },
};
const field = 'mt-2 block h-12 w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
type Finished = { card: BusinessCard; contact: string; image?: string };

// Fit the actual Instrument Sans glyphs once. All printed copies reference
// this same drawing, so a long address can never be cut off on a hidden copy.
function Artwork({ result, id }: { result: Finished; id: string }) {
  const { card, image } = result;
  const { ink, paper, accent, decor } = themes[card.theme];
  const group = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    const fit = () => {
      for (const text of group.current?.querySelectorAll<SVGTextElement>('text[data-width]') ?? []) {
        const width = Number(text.dataset.width);
        const size = Number(text.getAttribute('font-size'));
        text.style.removeProperty('font-size');
        text.removeAttribute('textLength');
        const length = text.getComputedTextLength();
        if (length <= width) continue;
        text.style.fontSize = Math.max(26, size * width / length) + 'px';
        if (text.getComputedTextLength() > width) text.setAttribute('textLength', String(width));
      }
    };
    fit();
    void document.fonts?.ready.then(fit);
  }, [result]);
  const rows = [
    { Icon: Phone, value: card.phone }, { Icon: Mail, value: card.email }, { Icon: Globe2, value: card.website },
  ].filter(({ value }) => value);

  return (
    <g id={id} ref={group} fill={ink}>
      <rect width="900" height="500" fill={paper} />
      {card.theme === 'Bosque' ? (
        <g fill="none" stroke={decor} strokeWidth="5">
          {[74, 104, 134, 164, 194, 224].map((r) => <circle key={r} cx="882" cy="-51" r={r} />)}
          <circle cx="830" cy="61" r="16" fill={accent} stroke="none" />
        </g>
      ) : card.theme === 'Coral' ? (
        <>
          <path d="M700 0 H900 V165 Q800 165 800 82 Q700 82 700 0" fill={decor} />
          <circle cx="819" cy="53" r="30" fill={accent} />
          <path d="M0 0 V500" fill="none" stroke={decor} strokeWidth="26" />
        </>
      ) : (
        <g fill={decor}>
          {[0, 1, 2, 3, 4, 5].map((n) => <rect key={n} x={775 + n * 15} y={42 + n * 5} width="8" height={66 - n * 5} />)}
        </g>
      )}
      {card.company && (
        <text x="52" y="78" data-width="625" fontSize="33" fontWeight="600" lengthAdjust="spacingAndGlyphs" fill={accent}>{card.company}</text>
      )}
      <text x="50" y={card.company ? 170 : 151} fontSize="66" fontWeight="600" letterSpacing="-1.6"
        lengthAdjust="spacingAndGlyphs" data-width="723">{card.title}</text>
      <text x="53" y="230" fontSize="36" fontWeight="500" data-width={image ? 546 : 784} lengthAdjust="spacingAndGlyphs">{card.role}</text>
      <line x1="54" y1="271" x2={image ? 582 : 845} y2="271" stroke={ink} strokeOpacity=".36" strokeWidth="2" />
      {rows.map(({ Icon, value }, index) => (
        <g key={index} transform={`translate(53 ${389 + (index - (rows.length - 1) / 2) * 57})`}>
          <Icon x="0" y="-25" size="30" strokeWidth="1.8" color={accent} />
          <text x="49" data-width={image ? 503 : 742} fontSize="31" fontWeight="500" lengthAdjust="spacingAndGlyphs">{value}</text>
        </g>
      ))}
      {image && (
        <>
          <rect x="620" y="189" width="232" height="232" rx="15" fill="#fff" />
          <image x="624" y="193" width="224" height="224" href={image} />
          <text x="736" y="458" textAnchor="middle" fontSize="27" fontWeight="600">WhatsApp</text>
        </>
      )}
    </g>
  );
}

function CardSheet({ result }: { result: Finished }) {
  const id = 'design-' + useId().replace(/[^a-z0-9]/gi, '');
  return (
    <>
      <p data-tool-result data-no-print role="status" className="mt-6 scroll-mt-20 font-semibold">Tu tarjeta de 90 × 50 mm</p>
      <style>{`
        @page { size: A4 portrait; margin: 10mm; }
        @media print {
          [data-card-sheet] {
            display: grid;
            grid-template-columns: repeat(2, 90mm);
            grid-auto-rows: 50mm;
            gap: 4mm;
            padding-top: 20mm;
            justify-content: center;
            break-inside: avoid;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          [data-card-sheet] > svg {
            display: block;
            width: 90mm;
            height: 50mm;
            outline: 0.2mm dashed #949494;
            outline-offset: 0.3mm;
          }
        }
      `}</style>
      <div data-print-sheet data-card-sheet className="mt-3">
        {Array.from({ length: 8 }, (_, index) => (
          <svg key={index} viewBox="0 0 900 500" role="img" aria-hidden={index !== 0}
            aria-label={`Tarjeta de ${result.card.title}`}
            className={index ? 'hidden print:block' : 'mx-auto block w-full max-w-lg rounded-xl shadow-card ring-1 ring-line print:rounded-none print:shadow-none print:ring-0'}>
            {index ? <use href={`#${id}`} /> : <Artwork id={id} result={result} />}
          </svg>
        ))}
      </div>
      <p data-no-print className="mt-4 text-sm leading-relaxed text-muted">
        Imprimí las ocho tarjetas en A4 vertical al 100 %, sin encabezados ni pies.
        {result.image && ' Probá el QR con tu celular antes de imprimir varias hojas.'}
      </p>
      <ToolActions tool="card" print>
        <a href={result.contact} download="contacto.vcf" className={buttonClass('dark')}
          onClick={() => trackFunnel('atende_tool_use', { tool_name: 'card', action: 'download' })}>
          <ContactRound aria-hidden size={17} /> Descargar contacto (.vcf)
        </a>
      </ToolActions>
    </>
  );
}

export function BusinessCardMaker() {
  const offer = useToolOffer('card');
  const [input, setInput] = useState(empty);
  const [issue, setIssue] = useState<CardIssue>();
  const [result, setResult] = useState<Finished>();
  const usingExample = (['name', 'company', 'role', 'phone', 'email', 'website'] as const)
    .every((key) => input[key] === example[key]);
  const hasContent = [input.name, input.company, input.role, input.phone, input.email, input.website].some((v) => v.trim());

  useEffect(() => {
    if (!result) return;
    return () => {
      URL.revokeObjectURL(result.contact);
      if (result.image) URL.revokeObjectURL(result.image);
    };
  }, [result]);

  function change(next: CardInput) {
    setInput(next);
    setIssue(undefined);
    setResult(undefined);
  }

  function bind(key: 'name' | 'company' | 'role' | 'phone' | 'email' | 'website') {
    return {
      id: 'card-' + key,
      value: input[key],
      className: field,
      'aria-invalid': issue?.field === key,
      'aria-describedby': issue?.field === key ? 'card-error' : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => change({ ...input, [key]: event.target.value }),
    };
  }

  return (
    <>
      <form autoComplete="off" noValidate data-no-print onSubmit={(event) => {
        event.preventDefault();
        if (result) return;
        const card = makeBusinessCard(input);
        if ('error' in card) {
          setIssue(card);
          document.getElementById('card-' + card.field)?.focus();
          return;
        }
        offer(() => {
          const image = card.qr ? URL.createObjectURL(new Blob([qrPng(card.qr).slice()], { type: 'image/png' })) : undefined;
          const contact = URL.createObjectURL(new Blob([card.vcard], { type: 'text/vcard;charset=utf-8' }));
          setResult({ card, contact, image });
        }, 'Crear mi tarjeta gratis');
      }}>
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <p className="font-semibold">Nombre o empresa</p>
          <button type="button" className="min-h-11 text-sm font-semibold text-coral-strong enabled:hover:underline disabled:text-muted"
            disabled={hasContent && !usingExample} onClick={() => change({ ...(usingExample ? empty : example), theme: input.theme })}>
            {usingExample ? 'Quitar ejemplo' : 'Usar ejemplo'}
          </button>
        </div>
        <div className="mt-2 grid gap-4 text-sm font-semibold sm:grid-cols-2">
          <label>Nombre y apellido<input {...bind('name')} maxLength={cardLimits.name} /></label>
          <label>Empresa<input {...bind('company')} maxLength={cardLimits.company} /></label>
          <label>Rubro o cargo <span className="font-normal text-muted">(opcional)</span>
            <input {...bind('role')} maxLength={cardLimits.role} placeholder="Ej. Diseño de interiores" />
          </label>
          <label>Sitio web <span className="font-normal text-muted">(opcional)</span>
            <input {...bind('website')} inputMode="url" autoCapitalize="none" spellCheck={false} placeholder="ejemplo.com.ar" />
          </label>
        </div>
        <p className="mt-5 font-semibold">WhatsApp o correo electrónico</p>
        <div className="mt-3 grid gap-4 text-sm font-semibold sm:grid-cols-2">
          <label>WhatsApp
            <input {...bind('phone')} type="tel" placeholder={input.mode === 'ar' ? '351 000 0000' : '+598 00 000 000'} />
          </label>
          <label>Correo electrónico
            <input {...bind('email')} type="email" autoCapitalize="none" spellCheck={false} placeholder="hola@ejemplo.com.ar" />
          </label>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-6 text-sm">
          <label className="inline-flex min-h-11 items-center gap-2">
            <input type="checkbox" className="size-5 accent-forest" checked={input.mode === 'international'}
              onChange={(event) => change({ ...input, mode: event.target.checked ? 'international' : 'ar' })} />
            Número de otro país
          </label>
          <label className="inline-flex min-h-11 items-center gap-2">
            <input type="checkbox" className="size-5 accent-forest" disabled={!input.phone.trim()}
              checked={input.showQr && !!input.phone.trim()} onChange={(event) => change({ ...input, showQr: event.target.checked })} />
            Incluir QR de WhatsApp
          </label>
        </div>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Diseño</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {cardThemes.map((theme) => (
              <button key={theme} type="button" aria-pressed={input.theme === theme} onClick={() => change({ ...input, theme })}
                className={`flex min-h-12 items-center justify-center gap-1 rounded-lg px-1 text-sm font-semibold aria-pressed:ring-1 aria-pressed:ring-ink aria-pressed:ring-offset-2 ${themes[theme].swatch}`}>
                {input.theme === theme && <Check size={15} aria-hidden />}{theme}
              </button>
            ))}
          </div>
        </fieldset>
        {issue && <p className="mt-4 text-sm font-medium text-coral-strong" id="card-error" role="alert">{issue.error}</p>}
        {!result && <button type="submit" className={buttonClass('primary', 'lg') + ' mt-6 w-full sm:w-auto'}>Crear mi tarjeta</button>}
      </form>
      {result && <CardSheet result={result} />}
    </>
  );
}
