'use client';

import { useState, type ReactNode } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { guideMatches } from '@/lib/guide-search';

// Pass only what the directory uses. All the links render in the initial HTML,
// even without JS. A normal anchor avoids preloading dozens of article routes.
type Topic = {
  slug: string;
  name: string;
  guides: { slug: string; title: string; tags: string[] }[];
};

type Props = { topics: Topic[]; intro: ReactNode; questions: ReactNode; children: ReactNode };

export function GuideDirectory({ topics, intro, questions, children }: Props) {
  const [query, setQuery] = useState('');
  const matches = topics.map(({ name, slug, guides }) => ({
    name,
    slug,
    guides: guides.filter((guide) => guideMatches(query, name, guide)),
  })).filter(({ guides }) => guides.length);
  const count = matches.reduce((sum, topic) => sum + topic.guides.length, 0);

  return (
    <div>
      <div className="grid gap-7 pt-8 md:pt-14 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-start lg:gap-16">
        <div className="min-w-0">
          {intro}
          <noscript><style>{'[data-guide-search] { display: none }'}</style></noscript>
          <label className="mt-6 block max-w-2xl" data-guide-search>
            <span className="sr-only">Buscá una guía</span>
            <span className="flex items-center gap-3 rounded-2xl bg-surface px-5 ring-1 ring-line-strong focus-within:ring-2 focus-within:ring-forest">
              <Search aria-hidden size={20} className="shrink-0 text-muted" />
              <input
                type="search"
                autoComplete="off"
                data-clarity-mask="true"
                className="min-h-14 w-full min-w-0 bg-transparent text-base placeholder:text-muted focus-visible:shadow-none! focus-visible:outline-none!"
                placeholder="Buscá por tema o rubro"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </span>
          </label>
          <div className="mt-2 flex min-h-11 items-center gap-4 text-sm" data-guide-search>
            <span role="status" className="text-muted">
              {!count ? 'No encontramos guías. Probá con otra palabra.' :
                count === 1 ? '1 guía' : `${count} guías`}
            </span>
            {query && (
              <button type="button" className="min-h-11 shrink-0 font-semibold text-coral-strong hover:underline" onClick={() => setQuery('')}>
                Borrar búsqueda
              </button>
            )}
          </div>
        </div>
        <div>
          {!query.trim() && questions}
          <div data-consent-slot />
        </div>
      </div>
      {!query.trim() && children}
      <div data-guide-directory>
        {matches.map(({ name, slug, guides }) => (
          <section key={slug} aria-labelledby={`tema-${slug}`} className="pt-10 md:pt-14">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6">
              <h2 id={`tema-${slug}`} className="blog-heading">{name}</h2>
              <a href={`/blog/tema/${slug}`} aria-label={`Ver tema: ${name}`} className="inline-flex min-h-11 items-center gap-1 font-semibold text-coral-strong hover:underline">
                Ver tema <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
            <ul className="grid gap-x-10 md:grid-cols-2">
              {guides.map((guide) => (
                <li key={guide.slug} className="border-t border-line-strong">
                  <a href={`/blog/${guide.slug}`} className="flex min-h-14 items-center py-4 font-medium text-forest underline-offset-4 hover:underline">
                    {guide.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
