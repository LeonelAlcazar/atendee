'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Trophy } from 'lucide-react';
import { ToolActions } from '@/components/tools/ToolActions';
import { useToolOffer } from '@/components/tools/ToolOffer';
import { buttonClass } from '@/components/ui/Button';
import { prepareDraw, readParticipants, runDraw } from '@/lib/list-draw';

const example = '@flor.c\nMartín Ponce\n@paz_22\nJulieta Díaz\nFlor.c\n@elias_8\nMartin Ponce';
const inputClass = 'mt-2 min-h-12 w-full rounded-xl px-3 py-2 text-base font-normal ring-1 ring-inset ring-line-strong aria-invalid:ring-coral-strong';
type Issue = { field: 'list' | 'winners' | 'alternates' | 'browser'; error: string };

function Results({ draw, restart }: { draw: ReturnType<typeof runDraw>; restart: () => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <div data-tool-result>
      <section className="rounded-2xl bg-forest p-5 text-white sm:p-6">
        <div className="flex items-center gap-2.5">
          <Trophy size={22} className="text-coral" aria-hidden />
          <h2 ref={title} tabIndex={-1} className="font-semibold focus:outline-none">
            {draw.winners.length === 1 ? 'Ganador del sorteo' : 'Ganadores del sorteo'}
          </h2>
        </div>
        <ol className="mt-3 max-h-[40vh] divide-y divide-white/15 overflow-y-auto">
          {draw.winners.map((name, index) => (
            <li key={name} className="flex items-center gap-3 py-2.5">
              <span className="inline-flex min-h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-coral-fill px-2 text-sm font-semibold tabular-nums">
                {index + 1}
              </span>
              <span className="min-w-0 text-title [overflow-wrap:anywhere]">{name}</span>
            </li>
          ))}
        </ol>
      </section>
      {draw.alternates.length > 0 && (
        <section className="mt-4 rounded-2xl bg-forest-tint p-5 text-forest sm:p-6">
          <h2 className="font-semibold">{draw.alternates.length === 1 ? 'Suplente' : 'Suplentes en orden'}</h2>
          <ol className="mt-2 max-h-[25vh] list-inside list-decimal space-y-1 overflow-y-auto [overflow-wrap:anywhere]">
            {draw.alternates.map((name) => <li key={name}>{name}</li>)}
          </ol>
        </section>
      )}
      <ToolActions tool="draw" text={draw.text} />
      <button type="button" onClick={restart}
        className="mt-3 min-h-11 text-sm font-semibold text-coral-strong underline-offset-4 hover:underline">
        Volver a la lista
      </button>
    </div>
  );
}

export function ListDraw() {
  const offer = useToolOffer('draw');
  const [list, setList] = useState('');
  const [winners, setWinners] = useState('1');
  const [alternates, setAlternates] = useState('0');
  const [issue, setIssue] = useState<Issue | null>(null);
  const [draw, setDraw] = useState<ReturnType<typeof runDraw> | null>(null);
  const participants = useMemo(() => readParticipants(list), [list]);
  const { duplicates, names } = participants;

  if (draw) return <Results draw={draw} restart={() => setDraw(null)} />;

  return (
    <form
      onChange={() => setIssue(null)}
      onSubmit={(event) => {
        event.preventDefault();
        const plan = prepareDraw(participants, winners, alternates);
        if (!plan.ok) {
          setIssue(plan);
          return;
        }
        setIssue(null);
        offer(() => {
          try {
            setDraw(runDraw(plan));
          } catch {
            setIssue({ field: 'browser', error: 'Este navegador no pudo hacer el sorteo. Probá con otro navegador actualizado.' });
          }
        }, 'Hacer mi sorteo gratis');
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <label htmlFor="draw-list" className="font-semibold">Participantes</label>
        <button type="button" disabled={!!list.trim() && list !== example}
          className="min-h-11 text-sm font-semibold text-coral-strong underline-offset-4 enabled:hover:underline disabled:text-muted"
          onClick={() => {
            setIssue(null);
            setList(list === example ? '' : example);
          }}>
          {list === example ? 'Quitar ejemplo' : 'Usar ejemplo'}
        </button>
      </div>
      <p id="draw-format" className="text-pretty text-sm leading-relaxed text-muted">
        Pegá un nombre o @usuario por línea. Si dos personas se llaman igual, agregá un dato que las distinga.
      </p>
      <textarea
        id="draw-list"
        autoCapitalize="none"
        spellCheck={false}
        className={inputClass + ' block resize-y leading-relaxed placeholder:text-muted'}
        placeholder={'@flor.c\nMartín Ponce\n@paz_22'}
        rows={5}
        value={list}
        onChange={(event) => setList(event.target.value)}
        aria-invalid={issue?.field === 'list'}
        aria-describedby={issue?.field === 'list' ? 'draw-format draw-rules draw-error' : 'draw-format draw-rules'}
      />
      <div className="mt-3 text-sm">
        <p role="status" className="font-semibold text-forest">
          {names.length === 1 ? '1 participante único' : `${names.length} participantes únicos`}
          {duplicates > 0 && (duplicates === 1 ? ' · 1 duplicado eliminado' : ` · ${duplicates} duplicados eliminados`)}
        </p>
        <p id="draw-rules" className="mt-1 text-pretty text-muted">
          Contamos una sola vez cada nombre, aunque cambien las mayúsculas, las tildes o el @ inicial.
        </p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5">
        <label className="min-w-0 font-semibold">
          Ganadores
          <input inputMode="numeric" autoComplete="off" className={inputClass}
            value={winners} onChange={(event) => setWinners(event.target.value)}
            aria-invalid={issue?.field === 'winners'}
            aria-describedby={issue?.field === 'winners' ? 'draw-error' : undefined} />
        </label>
        <label className="min-w-0 font-semibold">
          Suplentes
          <input inputMode="numeric" autoComplete="off" className={inputClass} placeholder="0"
            value={alternates} onChange={(event) => setAlternates(event.target.value)}
            aria-invalid={issue?.field === 'alternates'}
            aria-describedby={issue?.field === 'alternates' ? 'draw-error' : undefined} />
        </label>
      </div>
      {issue && <p id="draw-error" role="alert" className="mt-3 text-sm font-medium text-coral-strong">{issue.error}</p>}
      <button type="submit" className={buttonClass('primary', 'lg') + ' mt-5 w-full sm:w-auto'}>
        Sortear
      </button>
    </form>
  );
}
