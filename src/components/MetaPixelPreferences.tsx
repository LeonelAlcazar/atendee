'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { site } from '@/content/site';
import { updateClarityConsent } from '@/lib/clarity';
import { loadMetaPixel } from '@/lib/meta-pixel';
import type { Conversion } from '@/lib/conversions';
import {
  adsConsentKey as storageKey,
  previousConsentKey,
  isGoogleAdsLead,
  sendGoogleAdsLead,
  updateGoogleConsent,
} from '@/lib/google-ads';
import { setFunnelConsent, trackFunnelConversion } from '@/lib/funnel';
import { FunnelViews } from './FunnelViews';

// One card for Meta, Google Ads, GA4 and Microsoft Clarity.
type Choice = 'granted' | 'denied';

function readChoice(): Choice | null {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'granted' || saved === 'denied') return saved;
    if (localStorage.getItem(previousConsentKey) === 'denied') return 'denied';
  } catch {
    // Visitors can still choose for this page when storage is unavailable.
  }
  return null;
}

function shareRegistrationChoice(choice: Choice | null) {
  // The dashboard checks this first-party preference when WorkOS confirms a signup.
  try {
    document.cookie = `atende_meta_consent=${choice ?? ''}; Domain=${site.domain}; Path=/; Secure; SameSite=Lax; Max-Age=${choice === 'granted' ? 15552000 : 0}`;
  } catch {
    // With cookies blocked, the preference applies only on the marketing site.
  }
}

export function MetaPixelPreferences() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice | null>();
  const [editing, setEditing] = useState(false);
  const [inlineSlot, setInlineSlot] = useState<HTMLElement | null>(null);
  const initialized = useRef(false);
  const lastPage = useRef<string | null>(null);
  const asking = choice === null && !editing;

  useLayoutEffect(() => {
    // Forms and message pickers put the first notice after their controls.
    // Reopening it from the footer must always keep the choices in view.
    setInlineSlot(asking ? document.querySelector<HTMLElement>('main [data-consent-slot]') : null);
  }, [asking, pathname]);

  useEffect(() => {
    if (window.location.origin !== site.url) return;
    setChoice(readChoice());
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setChoice(readChoice());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  useEffect(() => {
    if (choice === undefined) return;
    if (choice !== 'granted') {
      if (initialized.current) window.fbq?.('consent', 'revoke');
      lastPage.current = null;
      return;
    }
    if (!pathname || lastPage.current === pathname) return;

    const fbq = loadMetaPixel();
    if (!lastPage.current) fbq('consent', 'grant');
    if (!initialized.current) {
      fbq('set', 'autoConfig', false, site.metaPixelId);
      fbq('init', site.metaPixelId);
      initialized.current = true;
    }
    fbq('trackSingle', site.metaPixelId, 'PageView');
    lastPage.current = pathname;
  }, [choice, pathname]);

  useLayoutEffect(() => {
    setFunnelConsent(choice === 'granted');
    return () => setFunnelConsent(false);
  }, [choice]);

  useEffect(() => {
    if (choice !== undefined) {
      updateClarityConsent(choice === 'granted');
      shareRegistrationChoice(choice);
      updateGoogleConsent(choice === 'granted');
    }
    if (choice !== 'granted') return;
    const onConversion = (event: Event) => {
      const { detail } = event as CustomEvent<Conversion>;
      if (detail?.event === 'atende_cta_click' && detail.destination === 'whatsapp') {
        window.fbq?.('trackSingle', site.metaPixelId, 'Contact');
        window.fbq?.('trackSingle', site.metaPixelId, 'Lead');
      }
      if (detail) trackFunnelConversion(detail);
      if (isGoogleAdsLead(detail)) sendGoogleAdsLead();
    };
    window.addEventListener('atende:conversion', onConversion);
    return () => window.removeEventListener('atende:conversion', onConversion);
  }, [choice]);

  function choose(value: Choice) {
    if (value === 'denied') setFunnelConsent(false);
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // The in-memory choice still applies to this visit.
    }
    setChoice(value);
    setEditing(false);
  }

  if (choice === undefined) return null;
  const notice = (
    <>
      {choice === 'granted' && pathname && <FunnelViews pathname={pathname} />}
      {(choice === null || editing) && (
        <section
          aria-label="Preferencias de cookies publicitarias"
          className={`mx-auto max-w-lg rounded-2xl bg-surface p-3 text-left text-sm text-ink ${
            inlineSlot ? 'mt-4 shadow-card' : 'fixed inset-x-3 bottom-3 z-50 shadow-float'
          }`}
        >
          <p>
            ¿Aceptás cookies de Meta y Google para medir anuncios y de Microsoft Clarity para grabar tu navegación?{' '}
            <Link href="/politica-de-privacidad#cookies" prefetch={false} className="underline">
              Privacidad
            </Link>
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <button
              type="button"
              className="min-h-11 rounded-full px-5 font-semibold ring-1 ring-line-strong"
              onClick={() => choose('denied')}
            >
              Rechazar
            </button>
            <button
              type="button"
              className="min-h-11 rounded-full bg-ink px-5 font-semibold text-white"
              onClick={() => choose('granted')}
            >
              Aceptar
            </button>
          </div>
        </section>
      )}
    </>
  );
  return (
    <>
      <button type="button" className="inline-flex min-h-11 items-center hover:text-ink" onClick={() => setEditing(true)}>
        Cookies publicitarias
      </button>
      {inlineSlot ? createPortal(notice, inlineSlot) : notice}
    </>
  );
}
