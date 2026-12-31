'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Plus, Trash2 } from 'lucide-react';
import { BioCard, bioStyles } from '@/components/tools/BioCard';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { bioLimits, bioThemes, createBioLink, importBioLink, type BioProfile } from '@/lib/bio-links';
import { trackFunnel } from '@/lib/funnel';

const initial: BioProfile = {
  name: '', tagline: '', theme: 'Bosque', links: [{ label: '', url: '' }],
};
const field = 'mt-1.5 block h-12 w-full min-w-0 rounded-xl bg-surface px-3 text-base font-normal text-ink ring-1 ring-inset ring-line-strong placeholder:text-muted aria-invalid:ring-coral-strong';
const labelStyle = 'block text-sm font-semibold';
const iconButton = 'grid size-11 place-items-center rounded-full text-muted enabled:hover:bg-bg disabled:opacity-30';
const fieldId = (field: string, index?: number) => `bio-${field}-${index ?? 'profile'}`;
const focusLabel = (index: number) => requestAnimationFrame(() => document.getElementById(fieldId('label', index))?.focus());

export function BioMaker() {
  const offer = useToolOffer('bio');
  const [profile, setProfile] = useState(initial);
  const [previous, setPrevious] = useState<string | null>(null);
  const [importError, setImportError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shared, setShared] = useState<{ url: string; copied: boolean }>();
  const manual = useRef<HTMLTextAreaElement>(null);
  const revision = useRef(0);
  const result = createBioLink(profile);
  const issue = submitted && !result.ok ? result : null;

  useEffect(() => {
    if (shared && !shared.copied) manual.current?.select();
  }, [shared]);

  function update(changes: Partial<BioProfile>) {
    revision.current++;
    setShared(undefined);
    setSubmitted(false);
    setProfile({ ...profile, ...changes });
  }

  function move(index: number, target: number) {
    const links = [...profile.links];
    [links[index], links[target]] = [links[target], links[index]];
    update({ links });
    focusLabel(target);
  }

  function binding(field: 'name' | 'tagline' | 'label' | 'url', index?: number) {
    const invalid = issue?.field === field && issue.index === index;
    return {
      id: fieldId(field, index),
      'aria-invalid': invalid,
      'aria-describedby': invalid ? 'bio-error' : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (index === undefined) update({ [field]: value });
        else update({ links: profile.links.map((link, i) => i === index ? { ...link, [field]: value } : link) });
      },
    };
  }

  async function copy(url: string) {
    const current = revision.current;
    let copied = false;
    try {
      await navigator.clipboard.writeText(url);
      copied = true;
    } catch {
      // Browsers without clipboard access get a selected, read-only link.
    }
    if (current !== revision.current) return;
    setShared({ url, copied });
    if (copied) trackFunnel('atende_tool_use', { tool_name: 'bio', action: 'copy' });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!result.ok) {
      setSubmitted(true);
      document.getElementById(fieldId(result.field, result.index))?.focus();
      return;
    }
    offer(() => { void copy(result.url); }, 'Copiar mi link gratis');
  }

  return (
    <div className="grid min-w-0 items-start gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
      <div className="min-w-0">
        <div className="mb-3">
          <button type="button" className="inline-flex min-h-11 items-center text-sm font-semibold text-forest underline underline-offset-4"
            aria-expanded={previous !== null} onClick={() => {
              setPrevious(previous === null ? '' : null);
              setImportError(false);
            }}>
            {previous === null ? 'Editar un link anterior' : 'Cerrar'}
          </button>
          {previous !== null && (
            <div className="mb-5 rounded-xl bg-bg p-4">
              <label className={labelStyle}>
                Pegá tu link de Atende completo
                <input className={field} type="url" autoComplete="off" spellCheck={false} value={previous}
                  placeholder="https://www.atende.com.ar/mis-enlaces#…"
                  onChange={event => { setPrevious(event.target.value); setImportError(false); }} />
              </label>
              {importError && <p role="alert" className="mt-2 text-sm text-coral-strong">Copiá el link completo de tu página, incluida la parte que sigue al signo #.</p>}
              <button type="button" className={buttonClass('dark') + ' mt-3'} onClick={() => {
                const stored = importBioLink(previous);
                if (!stored) return setImportError(true);
                setPrevious(null);
                update(stored);
                document.getElementById(fieldId('name'))?.focus();
              }}>Cargar en el editor</button>
            </div>
          )}
        </div>
        <form className="min-w-0" autoComplete="off" onSubmit={submit} noValidate>
          <label className={labelStyle}>
            Tu nombre o el del negocio
            <input {...binding('name')} className={field} value={profile.name} maxLength={bioLimits.name}
              placeholder="Ej. Taller de cerámica" required />
          </label>
          <label className={labelStyle + ' mt-4'}>
            Presentación <span className="font-normal text-muted">(opcional)</span>
            <input {...binding('tagline')} className={field} value={profile.tagline} maxLength={bioLimits.tagline}
              placeholder="Ej. Piezas a mano y talleres" />
          </label>
          <fieldset className="mt-5 min-w-0">
            <legend className={labelStyle}>Color de tu página</legend>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {bioThemes.map((theme) => (
                <label key={theme} className="flex cursor-pointer flex-col items-center gap-1.5 rounded-lg py-1.5 text-xs font-medium">
                  <input type="radio" className="peer sr-only" name="bio-theme" value={theme}
                    checked={theme === profile.theme} onChange={() => update({ theme })} />
                  <span className={`grid size-9 place-items-center rounded-full peer-checked:ring-1 peer-checked:ring-ink peer-checked:ring-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 ${bioStyles[theme].swatch}`}>
                    {theme === profile.theme && <Check size={18} strokeWidth={2.5} aria-hidden />}
                  </span>
                  {theme}
                </label>
              ))}
            </div>
          </fieldset>
          {profile.links.map((link, index) => (
            <fieldset key={index} className="mt-4 min-w-0 border-t pt-2">
              <legend className="sr-only">Enlace {index + 1}</legend>
              <div className="flex min-h-11 items-center justify-between">
                <p aria-hidden className="font-semibold">Enlace {index + 1}</p>
                {profile.links.length > 1 && (
                  <div className="-mr-2 flex">
                    <button type="button" className={iconButton} aria-label={`Subir enlace ${index + 1}`}
                      disabled={index === 0} onClick={() => move(index, index - 1)}>
                      <ArrowUp size={17} aria-hidden />
                    </button>
                    <button type="button" className={iconButton} aria-label={`Bajar enlace ${index + 1}`}
                      disabled={index === profile.links.length - 1} onClick={() => move(index, index + 1)}>
                      <ArrowDown size={17} aria-hidden />
                    </button>
                    <button type="button" className={iconButton} aria-label={`Quitar enlace ${index + 1}`}
                      onClick={() => {
                        const links = profile.links.filter((_, i) => i !== index);
                        update({ links });
                        focusLabel(Math.min(index, links.length - 1));
                      }}>
                      <Trash2 size={17} aria-hidden />
                    </button>
                  </div>
                )}
              </div>
              <label className={labelStyle + ' mt-1'}>
                Título del botón
                <input {...binding('label', index)} className={field} value={link.label}
                  placeholder="Ej. Ver catálogo" maxLength={bioLimits.label} required />
              </label>
              <label className={labelStyle + ' mt-3'}>
                Dirección del enlace
                <input {...binding('url', index)} className={field} value={link.url} placeholder="https://ejemplo.com.ar"
                  type="url" autoCapitalize="none" spellCheck={false} inputMode="url" required />
              </label>
            </fieldset>
          ))}
          <div id={fieldId('links')} tabIndex={-1} className="mt-2">
            {profile.links.length < bioLimits.links && (
              <button type="button" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
                onClick={() => {
                  update({ links: [...profile.links, { label: '', url: '' }] });
                  focusLabel(profile.links.length);
                }}>
                <Plus size={17} aria-hidden /> Agregar enlace
              </button>
            )}
          </div>
          {issue && (
            <p role="alert" id="bio-error" className="mt-2 text-sm font-medium text-coral-strong">
              {issue.index !== undefined && `Enlace ${issue.index + 1}. `}{issue.message}
            </p>
          )}
          <button type="submit" className={buttonClass('primary', 'lg') + ' mt-3 w-full'}>
            <Copy size={18} aria-hidden /> Copiar mi link
          </button>
          <p className="mt-3 text-sm leading-snug text-muted">
            Cualquiera con el link puede ver tu página. Si la editás, compartí el nuevo link.
          </p>
          {shared && (
            <div data-tool-result className="mt-4 rounded-lg bg-forest-tint p-4 text-forest">
              <p role="status" className="text-sm font-semibold">
                {shared.copied ? 'Link copiado. Pegalo en tu bio.' : 'Seleccioná el link y elegí «Copiar».'}
              </p>
              {!shared.copied && (
                <textarea ref={manual} aria-label="Link de tu página" className="mt-2 w-full resize-none rounded-md bg-surface p-3 text-base text-ink"
                  readOnly rows={3} value={shared.url} onFocus={(event) => event.currentTarget.select()}
                  onCopy={(event) => {
                    const { selectionStart, selectionEnd } = event.currentTarget;
                    if (selectionStart === 0 && selectionEnd === shared.url.length) {
                      setShared({ ...shared, copied: true });
                      trackFunnel('atende_tool_use', { tool_name: 'bio', action: 'copy' });
                    }
                  }} />
              )}
              <p className="mt-1 text-sm">Tu link tiene {shared.url.length} caracteres. Pegalo completo, incluida la parte que sigue al signo #.</p>
              <a href={shared.url} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer"
                className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline underline-offset-4">
                Probar mi link <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
          )}
        </form>
      </div>
      {shared && <div className="-mt-7 min-w-0 md:col-span-2 md:row-start-2"><ToolActions tool="bio" /></div>}
      <aside className="min-w-0 md:sticky md:top-20" data-nosnippet="">
        <h2 className="mb-3 text-sm font-semibold">Vista previa</h2>
        <BioCard profile={profile} preview />
      </aside>
    </div>
  );
}
