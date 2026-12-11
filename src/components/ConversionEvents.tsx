'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import { trackConversion, type ConversionDestination } from '@/lib/conversions';
import { observeMetricsPage, recordMetricLink } from '@/lib/metrics';
import { isSignupHref } from '@/lib/signup';
import { demoFormId } from '@/lib/leads';
import { waitForGoogleEvents } from '@/lib/google-ads';

export function ConversionEvents() {
  const pathname = usePathname();
  useEffect(() => {
    observeMetricsPage(pathname);
  }, [pathname]);
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.type === 'auxclick' && event.button !== 1) return;
      const anchor =
        event.target instanceof Element
          ? event.target.closest('a[href]')
          : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      recordMetricLink(pathname, anchor.href, anchor.dataset.cta);
      const url = new URL(anchor.href);
      let destination: ConversionDestination | undefined;
      if (url.origin === window.location.origin) {
        if (url.pathname === '/demo') {
          if (pathname !== '/demo') destination = 'demo';
          else if (url.hash === `#${demoFormId}`) destination = 'demo_form';
        }
        if (url.pathname === '/precios' && pathname !== '/precios') destination = 'pricing';
      } else if (url.origin === site.appUrl) {
        destination = url.pathname === '/planes' ? 'plans' : 'app';
      } else if (url.hostname === 'wa.me') {
        destination = 'whatsapp';
      } else if (url.protocol === 'mailto:') {
        destination = 'email';
      }
      if (!destination) return;
      trackConversion({
        event: 'atende_cta_click',
        page: window.location.pathname,
        destination,
        placement: anchor.dataset.cta ?? 'inline',
      });
      // One name for every sign-up start, link or home form. Meta ignores it.
      if (isSignupHref(anchor.href)) {
        trackConversion({
          event: 'atende_signup_start',
          page: window.location.pathname,
          destination: 'app',
          placement: anchor.dataset.cta ?? 'inline',
        });
        if (
          event.type === 'click' && event.button === 0 && !event.defaultPrevented &&
          !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
          (!anchor.target || anchor.target === '_self') &&
          waitForGoogleEvents(() => window.location.assign(url.href))
        ) event.preventDefault();
      }
    };
    const onVisibility = () => observeMetricsPage(pathname);
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) observeMetricsPage(pathname, true);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('auxclick', onClick);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('auxclick', onClick);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [pathname]);
  return null;
}
