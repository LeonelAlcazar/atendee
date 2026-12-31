'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUpRight, Facebook, Globe2, Instagram, MapPin, MessageCircle, Music2, UserRound, Youtube,
} from 'lucide-react';
import { Wordmark } from '@/components/ui/Wordmark';
import { bioDestination, readBioHash, type BioProfile, type BioTheme } from '@/lib/bio-links';

export const bioStyles = {
  Bosque: {
    canvas: 'bg-forest-deep bg-[radial-gradient(ellipse_at_15%_0%,#347657,transparent_65%)] text-white',
    accent: 'bg-forest-tint text-forest',
    swatch: 'bg-forest text-white',
  },
  Coral: {
    canvas: 'bg-[#fff6ed] bg-[radial-gradient(ellipse_at_15%_0%,#ffab8c,transparent_70%)] text-ink',
    accent: 'bg-coral-tint text-coral-strong',
    swatch: 'bg-coral-fill text-white',
  },
  Noche: {
    canvas: 'bg-[#121623] bg-[radial-gradient(ellipse_at_15%_0%,#414e78,transparent_65%)] text-white',
    accent: 'bg-[#e8edfc] text-[#25375f]',
    swatch: 'bg-[#212942] text-white',
  },
  Lavanda: {
    canvas: 'bg-[#f8f5ff] bg-[radial-gradient(ellipse_at_15%_0%,#d2b8ff,transparent_70%)] text-ink',
    accent: 'bg-[#f0eaff] text-[#583493]',
    swatch: 'bg-[#c8adf6] text-ink',
  },
} satisfies Record<BioTheme, { canvas: string; accent: string; swatch: string }>;

function iconFor(host: string) {
  switch (host.replace(/^www\./, '')) {
    case 'wa.me':
    case 'whatsapp.com':
    case 'api.whatsapp.com': return MessageCircle;
    case 'instagram.com': return Instagram;
    case 'facebook.com': return Facebook;
    case 'youtube.com':
    case 'youtu.be': return Youtube;
    case 'tiktok.com':
    case 'open.spotify.com': return Music2;
    case 'maps.app.goo.gl':
    case 'maps.google.com': return MapPin;
    default: return Globe2;
  }
}

function CreatorLink() {
  return (
    <a href="/crear-link-en-bio" target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4">
      Creá tu página de enlaces <ArrowUpRight size={15} aria-hidden />
    </a>
  );
}

// The editor renders the same design without clickable destinations or
// remote avatars, favicons or previews. Only the viewer can open a link.
export function BioCard({ profile, preview = false }: { profile: BioProfile; preview?: boolean }) {
  const style = bioStyles[profile.theme];
  const name = profile.name.trim();
  const initials = name.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('').toLocaleUpperCase('es-AR');
  const Heading = preview ? 'h3' : 'h1';

  return (
    <div className={`relative isolate overflow-hidden ${style.canvas} ${preview ? 'rounded-2xl px-3 py-6' : 'min-h-svh px-5 pb-7 pt-12 sm:pt-20'}`}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center">
        <div className="aspect-square w-[135%] max-w-3xl shrink-0 -translate-y-2/3 rounded-full border border-current opacity-10 ring-[30px] ring-current/40" />
      </div>
      <div className="mx-auto max-w-md text-center [overflow-wrap:anywhere]">
        <div aria-hidden className={`mx-auto grid place-items-center rounded-full bg-surface font-semibold tracking-tight shadow-float ${preview ? 'size-14 text-xl' : 'size-20 text-3xl'}`}>
          <span className={`grid size-[89%] place-items-center rounded-full ${style.accent}`}>
            {initials || <UserRound size={26} />}
          </span>
        </div>
        <Heading className={`mt-4 text-balance font-semibold leading-tight tracking-tight ${preview ? 'text-xl' : 'text-3xl'}`}>
          <bdi>{name || 'Tu nombre'}</bdi>
        </Heading>
        {profile.tagline.trim() && (
          <p className={`mt-2 text-pretty leading-snug ${preview ? 'text-sm' : 'text-base'}`}><bdi>{profile.tagline.trim()}</bdi></p>
        )}
        <ul className={preview ? 'mt-5 space-y-2' : 'mt-8 space-y-3'}>
          {profile.links.map((link, index) => {
            const destination = bioDestination(link.url);
            const domain = destination?.hostname ?? '';
            const Icon = iconFor(domain);
            const card = `flex items-center rounded-xl bg-surface text-left text-ink shadow-card ${preview ? 'gap-2 px-2.5 py-3' : 'gap-3 p-4'}`;
            const content = (
              <>
                <span aria-hidden className={`grid shrink-0 place-items-center rounded-full ${style.accent} ${preview ? 'size-8' : 'size-11'}`}>
                  <Icon size={preview ? 17 : 21} strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <bdi className={`block font-semibold leading-snug ${preview ? 'text-sm' : 'text-lg'}`}>
                    {link.label.trim() || `Enlace ${index + 1}`}
                  </bdi>
                  <span dir="ltr" className={`mt-0.5 block text-muted ${preview ? 'text-xs' : 'text-sm'}`}>
                    {domain || 'Dirección del enlace'}
                  </span>
                </span>
                <ArrowUpRight aria-hidden className="shrink-0" size={preview ? 16 : 20} />
              </>
            );
            return (
              <li key={index}>
                {!preview && destination ? (
                  <a href={destination.href} target="_blank" rel="ugc nofollow noopener noreferrer" referrerPolicy="no-referrer"
                    className={card + ' transition-transform duration-200 ease-smooth hover:-translate-y-0.5 active:scale-[0.98]'}>
                    {content}
                  </a>
                ) : <div className={card}>{content}</div>}
              </li>
            );
          })}
        </ul>
        {!preview && (
          <div className="mt-8">
            <p className="text-sm">Contenido de terceros. Página creada con <Wordmark className="text-xl" /></p>
            <CreatorLink />
          </div>
        )}
      </div>
    </div>
  );
}

export function BioViewer() {
  const [profile, setProfile] = useState<BioProfile | null>();
  useEffect(() => {
    const refresh = () => setProfile(readBioHash(window.location.hash));
    refresh();
    window.addEventListener('hashchange', refresh);
    return () => window.removeEventListener('hashchange', refresh);
  }, []);

  if (profile === undefined) return <p className="py-20 text-center text-muted" role="status">Abriendo enlaces…</p>;
  if (profile === null) {
    return (
      <div className="grid min-h-svh place-items-center px-5 py-12 text-center">
        <div className="max-w-md">
          <Wordmark className="text-2xl" />
          <h1 className="mt-6 text-balance text-title">El enlace está incompleto o es inválido</h1>
          <p className="my-3 text-pretty text-muted">Pedí que te lo vuelvan a compartir con todo lo que sigue al signo #.</p>
          <CreatorLink />
        </div>
      </div>
    );
  }
  return <BioCard profile={profile} />;
}
