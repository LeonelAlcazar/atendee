import { afterEach, expect, it, vi } from 'vitest';
import { setFunnelConsent, trackFunnel, trackFunnelConversion } from './funnel';
import { waitForGoogleEvents } from './google-ads';

function browser(pathname = '/demo', search = '') {
  const gtag = vi.fn();
  const origin = 'https://www.atende.com.ar';
  vi.stubGlobal('window', { gtag, location: { origin, pathname, search } });
  vi.stubGlobal('document', {
    querySelector: () => ({ href: origin + pathname }),
  });
  return gtag;
}

afterEach(() => {
  setFunnelConsent(false);
  vi.unstubAllGlobals();
});

it('sends detailed events only with consent and omits unrecognized query values', () => {
  const gtag = browser('/demo', '?desde=unrecognized&negocio=private');
  const params = { field_name: 'company', validation_reason: 'blank' } as const;
  expect(trackFunnel('atende_demo_validation', params)).toBe(false);
  setFunnelConsent(true);
  expect(trackFunnel('atende_demo_validation', params)).toBe(true);
  setFunnelConsent(false);
  trackFunnel('atende_demo_validation', params);
  expect(gtag.mock.calls).toEqual([
    ['event', 'atende_demo_validation', {
      send_to: 'G-6WRH41HYEP',
      page_location: 'https://www.atende.com.ar/demo',
      ...params,
    }],
  ]);
});

it('distinguishes a channel reopen from the form’s compatibility CTA event', () => {
  const gtag = browser('/demo', '?desde=precios');
  setFunnelConsent(true);
  const cta = {
    event: 'atende_cta_click', page: '/demo', destination: 'whatsapp', placement: 'demo-whatsapp',
  } as const;
  trackFunnelConversion({ ...cta, opensDraft: true });
  trackFunnelConversion(cta);
  expect(gtag.mock.calls.map((call) => call[1])).toEqual([
    'atende_cta_click', 'atende_cta_click', 'atende_demo_channel',
  ]);
  expect(gtag.mock.calls[2][2]).toMatchObject({
    contact_method: 'reopen', channel: 'whatsapp', demo_source: 'precios',
  });
});

it('lets signup navigation wait for GA4 to process its event', async () => {
  const gtag = browser('/');
  Object.assign(window, { google_tag_manager: {} });
  setFunnelConsent(true);
  trackFunnelConversion({ event: 'atende_signup_start', page: '/', placement: 'home-hero' });
  const navigate = vi.fn();
  expect(waitForGoogleEvents(navigate)).toBe(true);
  expect(navigate).not.toHaveBeenCalled();
  const { event_callback: done } = gtag.mock.calls[0][2];
  done();
  await Promise.resolve();
  expect(navigate).toHaveBeenCalledOnce();
});

it('measures successful template copies without the message or query parameters', () => {
  const path = '/blog/como-dar-turnos-por-whatsapp';
  const gtag = browser(path, '?utm_content=private');
  expect(trackFunnel('atende_message_copy', { template_number: 2 })).toBe(false);
  setFunnelConsent(true);
  trackFunnel('atende_message_copy', { template_number: 2 });
  expect(gtag.mock.calls).toEqual([['event', 'atende_message_copy', {
    send_to: 'G-6WRH41HYEP',
    page_location: 'https://www.atende.com.ar' + path,
    template_number: 2,
  }]]);
});

it.each(['atende_link_copy', 'atende_qr_download'] as const)(
  'records %s with consent and only the canonical generator URL',
  (event) => {
    const path = '/generador-link-whatsapp';
    const gtag = browser(path, '?text=private');
    expect(trackFunnel(event, {})).toBe(false);
    setFunnelConsent(true);
    trackFunnel(event, {});
    expect(gtag.mock.calls).toEqual([['event', event, {
      send_to: 'G-6WRH41HYEP',
      page_location: 'https://www.atende.com.ar' + path,
    }]]);
  },
);

it('limits tool analytics to the canonical path, tool and action with consent', () => {
  const path = '/crear-lista-de-precios';
  const gtag = browser(path, '?q=private');
  const event = { tool_name: 'list', action: 'result' } as const;
  expect(trackFunnel('atende_tool_use', event)).toBe(false);
  setFunnelConsent(true);
  trackFunnel('atende_tool_use', event);
  expect(gtag.mock.calls).toEqual([['event', 'atende_tool_use', {
    send_to: 'G-6WRH41HYEP', page_location: 'https://www.atende.com.ar' + path,
    tool_name: 'list', action: 'result',
  }]]);
});
