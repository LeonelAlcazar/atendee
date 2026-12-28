'use client';

import { useEffect, useRef, useState } from 'react';
import { landing } from '@/content/landing';
import { HeroScene } from './HeroScene';
import { HeroStart } from './HeroStart';

const { hero } = landing;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false);
  const [motion, setMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const section = root.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const query = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => setMotion(query.matches);
    update();
    query.addEventListener('change', update);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.5),
      { threshold: 0.5 },
    );
    observer.observe(section);
    return () => {
      query.removeEventListener('change', update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!motion || !visible || paused || editing) return;
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % hero.scenes.length),
      hero.actionDurationMs,
    );
    return () => window.clearInterval(timer);
  }, [motion, visible, paused, editing]);

  return (
    <section
      ref={root}
      id="empezar"
      className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-20 pt-8 md:px-8 md:pb-28 md:pt-12 lg:grid-cols-2 lg:gap-12 lg:pt-16 xl:gap-16"
    >
      <div
        className="mx-auto w-full max-w-xl text-center lg:text-left @container"
        onFocus={() => setEditing(true)}
        onBlur={() => setEditing(false)}
      >
        <h1 className="text-display [font-size:min(13cqw,5.25rem)]">
          <span className="block">{hero.titleLead}</span>{' '}
          <span className="sr-only">{hero.scenes[chosen ? active : 0].action}</span>{' '}
          <span aria-hidden="true" data-advanced={active !== 0} className="grid text-forest">
            {hero.scenes.map(({ action }, index) => (
              <span
                key={action}
                data-action={action}
                className={`col-start-1 row-start-1 before:content-[attr(data-action)] ${index === active ? 'hero-action' : 'invisible'}`}
              />
            ))}
          </span>{' '}
          <span className="mt-2 block text-[0.76em] text-faint">{hero.titleRest}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-pretty text-lead text-muted lg:ml-0 lg:mt-6">
          {hero.description}
        </p>
        {/* An automatically displayed example never sets the visitor's task. */}
        <HeroStart source={chosen ? hero.scenes[active].source : undefined} />
        <div data-consent-slot />
      </div>
      <HeroScene
        active={active}
        select={(index) => {
          setActive(index);
          setChosen(true);
          setPaused(true);
        }}
        motion={motion}
        paused={paused}
        toggle={() => {
          setChosen(false);
          setPaused(!paused);
        }}
      />
    </section>
  );
}
