'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type * as React from 'react';
import { usePathname } from 'next/navigation';
import { buildDemoLink } from '@/lib/leads';
import { landing } from '@/content/landing';
import { browserFirstTouch } from '@/lib/attribution';
import { trackConversion } from '@/lib/conversions';
import { trackFunnel } from '@/lib/funnel';
import { afterGoogleEvents } from '@/lib/google-ads';
import { recordSignupStart } from '@/lib/metrics';
import { buildSignupStartUrl, negocioMaxLength, signupUrl, utmKeys, type Utm } from '@/lib/signup';

const ref = 'home-hero';

// The first step of the funnel: one field and one button. Without JavaScript
// it is a plain GET form to the app's sign-up door; with it, the field grows
// with the text, Enter submits, and the visit's first utm_* travel along.
// No Meta event: the app records the Lead when the account exists. Google Ads
// counts the start as a lead, after the visitor accepted advertising cookies.
export function HeroStart({ source }: { source?: string }) {
  const copy = landing.hero.start;
  const pathname = usePathname();
  const field = useRef<HTMLTextAreaElement>(null);
  const started = useRef(false);
  const [utm, setUtm] = useState<Utm | null>(null);
  const [sending, setSending] = useState(false);

  // Grows with the text, and fits the placeholder while the field is empty.
  const resize = useCallback(() => {
    const element = field.current;
    if (!element) return;
    element.style.height = 'auto';
    let height = element.scrollHeight;
    if (!element.value) {
      element.value = element.placeholder;
      height = element.scrollHeight;
      element.value = '';
    }
    element.style.height = `${height}px`;
  }, []);

  useEffect(() => {
    setUtm(browserFirstTouch());
    resize();
    const onPageShow = () => setSending(false);
    window.addEventListener('resize', resize);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [resize]);

  function onKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const negocio = String(data.get('negocio') ?? '').trim();
    const href = buildSignupStartUrl({
      negocio,
      ref,
      utm: browserFirstTouch(),
    });
    // The typed text stays out of analytics: only the placement is sent.
    trackConversion({
      event: 'atende_signup_start',
      page: pathname ?? '/',
      destination: 'app',
      placement: ref,
      description: negocio ? 'filled' : 'empty',
    });
    recordSignupStart(pathname);
    setSending(true);
    afterGoogleEvents(() => window.location.assign(href));
  }

  return (
    <form
      action={signupUrl}
      method="get"
      onSubmit={onSubmit}
      data-consent-avoid
      data-funnel-view="signup_hero"
      className="mx-auto mt-6 w-full max-w-xl lg:mt-8"
    >
      <input type="hidden" name="ref" value={ref} />
      {utm &&
        utmKeys.map((key) =>
          utm[key] ? <input key={key} type="hidden" name={key} value={utm[key]} /> : null,
        )}
      <label className="block rounded-3xl bg-surface px-5 py-4 text-left shadow-card ring-1 ring-line transition-shadow focus-within:ring-2 focus-within:ring-forest">
        <span className="flex items-center justify-between gap-1 text-sm font-semibold">
          {copy.label}
          <span className="font-normal text-muted">Opcional</span>
        </span>
        <textarea
          ref={field}
          name="negocio"
          rows={1}
          maxLength={negocioMaxLength}
          placeholder={copy.placeholder}
          autoComplete="off"
          enterKeyHint="go"
          onInput={() => {
            resize();
            if (!started.current) started.current = trackFunnel('atende_signup_form_start', {});
          }}
          onKeyDown={onKeyDown}
          className="mt-1.5 block max-h-48 w-full resize-none overflow-y-auto bg-transparent text-base leading-6 text-ink placeholder:text-muted focus:outline-none focus-visible:shadow-none! focus-visible:outline-none!"
        />
      </label>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:justify-start">
        <button
          type="submit"
          aria-busy={sending}
          disabled={sending}
          className="min-h-13 w-full rounded-full bg-coral-fill px-6 text-[1.0625rem] font-semibold text-white shadow-cta transition-colors hover:bg-coral-strong sm:w-auto"
        >
          {sending ? 'Abriendo tu espacio…' : copy.submit}
        </button>
        <a
          href={buildDemoLink(source)}
          data-cta="hero-demo"
          className="inline-flex min-h-11 items-center font-semibold hover:underline"
        >
          {copy.demoLink}
        </a>
        <a
          href="/precios"
          data-cta="hero-pricing"
          className="inline-flex min-h-11 items-center font-medium text-muted hover:underline"
        >
          {copy.pricingLink}
        </a>
      </div>
      <p className="mt-1 text-sm text-muted sm:mt-4">{copy.note}</p>
    </form>
  );
}
