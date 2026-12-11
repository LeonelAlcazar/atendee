'use client';

import { useEffect } from 'react';
import { trackFunnel, type FunnelView } from '@/lib/funnel';
import { getDemoContext } from '@/lib/leads';

export function FunnelViews({ pathname }: { pathname: string }) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const targets = document.querySelectorAll<HTMLElement>('[data-funnel-view]');
    // Keep impressions per visit across tab switches.
    const observed = new WeakSet<Element>();
    let sawDemoPage = false;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (!isIntersecting || intersectionRatio < 0.2 || document.hidden) continue;
        const step = (target as HTMLElement).dataset.funnelView as FunnelView;
        const context = step === 'demo_form'
          ? getDemoContext(new URLSearchParams(window.location.search))
          : undefined;
        trackFunnel('atende_funnel_view', {
          funnel_step: step,
          ...(step === 'demo_form' && { task_prefilled: context?.task ? 'yes' : 'no' }),
        });
        observed.add(target);
        observer.unobserve(target);
      }
    }, { threshold: 0.2 });

    function observeVisible() {
      if (document.hidden) {
        observer.disconnect();
        return;
      }
      if (pathname === '/demo' && !sawDemoPage) {
        sawDemoPage = trackFunnel('atende_funnel_view', { funnel_step: 'demo_page' });
      }
      for (const target of targets) {
        if (!observed.has(target)) observer.observe(target);
      }
    }
    observeVisible();
    document.addEventListener('visibilitychange', observeVisible);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', observeVisible);
    };
  }, [pathname]);
  return null;
}
