import type { CSSProperties } from 'react';
import { CheckCheck, ChevronLeft, Link2, Pause, Play, Video, Phone } from 'lucide-react';
import { TaskTicket } from '@/components/ui/TaskTicket';
import { landing } from '@/content/landing';

type Props = {
  active: number;
  select: (index: number) => void;
  motion: boolean;
  paused: boolean;
  toggle: () => void;
};

const { hero } = landing;
const at = (ms: number) => ({ '--at': ms }) as CSSProperties;

export function HeroScene({ active, select, motion, paused, toggle }: Props) {
  const scene = hero.scenes[active];
  return (
    <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-4xl bg-forest px-3 pb-5 pt-4 text-white sm:px-8 sm:pb-7 sm:pt-6">
      <div
        className="absolute inset-0 bg-[radial-gradient(100%_85%_at_5%_100%,rgb(230_72_44/0.32),transparent_70%),radial-gradient(100%_80%_at_85%_20%,rgb(255_255_255/0.14),transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="relative flex items-center justify-center gap-1 sm:gap-3"
        role="group"
        aria-label="Ejemplos de WhatsApp"
      >
        {hero.scenes.map(({ tab }, index) => (
          <button
            key={tab}
            type="button"
            aria-pressed={active === index}
            onClick={() => select(index)}
            className="min-h-11 rounded-full px-2 text-[0.8125rem] font-semibold hover:bg-white/10 aria-pressed:bg-surface aria-pressed:text-forest sm:px-4 sm:text-[0.9375rem]"
          >
            {tab}
          </button>
        ))}
        <button
          type="button"
          aria-label={paused ? hero.play : hero.pause}
          onClick={toggle}
          className={`grid size-11 shrink-0 place-items-center rounded-full text-white/80 hover:bg-white/10 ${motion ? '' : 'motion-reduce:hidden invisible'}`}
        >
          {paused ? (
            <Play size={15} fill="currentColor" />
          ) : (
            <Pause size={15} fill="currentColor" />
          )}
        </button>
      </div>

      <figure key={scene.tab} className="relative mx-auto mt-5 max-w-[22rem] sm:mt-7">
        <div className="rounded-[2.5rem] bg-ink p-[7px] shadow-[0_30px_60px_-16px_rgb(0_0_0/0.55),inset_0_0_0_1.5px_rgb(255_255_255/0.25)]">
          <div className="overflow-hidden rounded-[2.1rem] bg-bg text-ink">
            <div
              className="relative flex h-9 items-center justify-between bg-surface px-6 text-xs font-semibold"
              aria-hidden="true"
            >
              {scene.time}
              <span className="absolute left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
              <span className="flex items-end gap-0.5">
                {[4, 6, 8, 10].map((height) => (
                  <span key={height} className="w-[3px] rounded-full bg-ink" style={{ height }} />
                ))}
                <span className="ml-1 h-2.5 w-5 rounded-[3px] border border-muted p-px">
                  <span className="block h-full w-4/5 rounded-[1px] bg-ink" />
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2 border-b bg-surface px-3 pb-3 pt-1">
              <ChevronLeft size={19} className="-ml-1" aria-hidden="true" />
              <span
                className="grid size-9 place-items-center rounded-full bg-forest-tint text-sm font-semibold text-forest"
                aria-hidden="true"
              >
                {scene.contact[0]}
              </span>
              <p className="mr-auto leading-tight">
                <span className="block font-semibold">{scene.contact}</span>
                <span className="text-xs text-muted">Responde Atende</span>
              </p>
              <Video size={18} aria-hidden="true" />
              <Phone size={16} className="mx-1" aria-hidden="true" />
            </div>
            {/* Size the phone for the longest conversation at this width. */}
            <div className="grid min-h-[21rem] px-3 pb-16 pt-4 text-[0.9375rem] leading-snug sm:min-h-[22rem] sm:px-4 sm:text-base">
              {hero.scenes.map((example, sceneIndex) => (
                <div
                  key={example.tab}
                  aria-hidden={sceneIndex !== active}
                  className={`col-start-1 row-start-1 flex flex-col gap-2 sm:gap-2.5 ${sceneIndex === active ? '' : 'invisible'}`}
                >
                  {example.messages.map((message, index) => {
                    const sent = index % 2 === 1;
                    return (
                      <p
                        key={message}
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2 shadow-sm ${
                          sent
                            ? 'self-end rounded-br-md bg-forest text-white'
                            : 'self-start rounded-bl-md bg-surface'
                        } ${paused || sceneIndex !== active || !index ? '' : 'seq'}`}
                        style={at(index * 780)}
                      >
                        <span className="sr-only">{sent ? 'Atende' : example.contact}: </span>
                        {message}
                        {sent && (
                          <CheckCheck
                            className="ml-1 inline text-white/70"
                            size={14}
                            aria-hidden="true"
                          />
                        )}
                      </p>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        <TaskTicket
          {...scene.done}
          size="lg"
          className={`absolute -bottom-1 right-0 max-w-full shadow-float sm:-right-10 lg:-right-6 xl:-right-14 ${paused ? '' : 'seq-pop'}`}
          style={at(2850)}
        />
        <figcaption className="absolute inset-x-0 top-full mt-6 flex items-center justify-center gap-2 text-center text-sm font-medium text-white/85">
          <Link2 size={16} aria-hidden="true" />
          {scene.connection}
        </figcaption>
      </figure>
      <div className="h-11" aria-hidden="true" />
    </div>
  );
}
