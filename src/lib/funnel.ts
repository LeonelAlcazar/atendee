import type { ToolId } from '../content/tools';
import { googleAnalyticsId, sendGoogleEventBeforeNavigation } from './google-ads';
import { getDemoContext } from './leads';
import type { Conversion } from './conversions';

export type FunnelView = 'campaign_example' | 'signup_hero' | 'demo_page' | 'demo_form' | 'pricing_plans' | 'pricing_calculator';
export type DemoChannel = 'whatsapp' | 'email';
export type DemoField = 'company' | 'task' | 'system' | 'volume' | 'notes';

type FunnelEvents = {
  atende_funnel_view: { funnel_step: FunnelView; task_prefilled?: 'yes' | 'no' };
  atende_cta_click: { destination?: string; placement?: string };
  atende_signup_form_start: Record<string, never>;
  atende_signup_start: { placement?: string; description?: 'filled' | 'empty' };
  atende_demo_form_start: Record<string, never>;
  atende_demo_field: { field_name: DemoField };
  atende_demo_validation: { field_name: DemoField; validation_reason: 'required' | 'blank' | 'invalid' };
  atende_demo_context_open: Record<string, never>;
  atende_demo_attempt: { channel: DemoChannel };
  atende_demo_prepared: { channel: DemoChannel };
  atende_demo_channel: { channel: DemoChannel; contact_method: 'draft' | 'reopen' | 'direct' | 'assistant'; placement?: string };
  atende_tool_offer: { tool_name: ToolId; action: 'view' | 'free' | 'dismiss' };
  atende_tool_use: {
    tool_name: ToolId;
    action: 'result' | 'copy' | 'print' | 'download';
  };
  atende_link_copy: Record<string, never>;
  atende_qr_download: Record<string, never>;
  atende_message_copy: { template_number: number };
  atende_pricing_estimate: Record<string, never>;
};

let consent = false;

export function setFunnelConsent(granted: boolean) {
  consent = granted;
}

export function trackFunnel<K extends keyof FunnelEvents>(name: K, params: FunnelEvents[K]) {
  if (!consent || typeof window.gtag !== 'function') return false;
  try {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const url = canonical ? new URL(canonical.href) : null;
    const page = url?.origin === window.location.origin ? url.pathname : '/';
    const demo = window.location.pathname === '/demo'
      ? getDemoContext(new URLSearchParams(window.location.search))
      : undefined;

    const payload = {
      send_to: googleAnalyticsId,
      page_location: window.location.origin + page,
      ...(demo && { demo_source: demo.source }),
      ...params,
    };
    if (name === 'atende_signup_start') {
      sendGoogleEventBeforeNavigation((done) => {
        window.gtag?.('event', name, { ...payload, event_callback: done });
      });
    } else {
      window.gtag('event', name, payload);
    }
    return true;
  } catch {
    return false;
  }
}

export function trackFunnelConversion(detail: Conversion) {
  if (detail.event === 'atende_signup_start') {
    trackFunnel('atende_signup_start', {
      placement: detail.placement,
      description: detail.description,
    });
  } else if (detail.event === 'atende_cta_click') {
    trackFunnel('atende_cta_click', {
      placement: detail.placement,
      destination: detail.destination,
    });
    if (detail.page !== '/demo' || (detail.destination !== 'whatsapp' && detail.destination !== 'email')) return;

    const placement = detail.placement;
    const contactMethod = placement?.startsWith('demo-assistant-')
      ? 'assistant'
      : placement === `demo-direct-${detail.destination}`
        ? 'direct'
        : !detail.opensDraft && placement === `demo-${detail.destination}`
          ? 'reopen'
          : undefined;
    if (contactMethod) {
      trackFunnel('atende_demo_channel', {
        channel: detail.destination,
        contact_method: contactMethod,
        placement,
      });
    }
  }
}
