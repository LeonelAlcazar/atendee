import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  adsConsentKey,
  afterGoogleAds,
  googleAdsLead,
  googleConsent,
  googleConsentDefaultScript,
  isGoogleAdsLead,
  maxLeadWait,
  sendGoogleAdsLead,
  sendGoogleAnalyticsLead,
  updateGoogleConsent,
} from './google-ads';

const flush = () => new Promise<void>((resolve) => queueMicrotask(resolve));

describe('isGoogleAdsLead', () => {
  it('counts a prepared demo and every sign-up start', () => {
    expect(isGoogleAdsLead({ event: 'atende_demo_prepared', page: '/demo' })).toBe(true);
    expect(
      isGoogleAdsLead({ event: 'atende_signup_start', page: '/', destination: 'app' }),
    ).toBe(true);
  });

  it('ignores link clicks, WhatsApp included', () => {
    for (const destination of ['whatsapp', 'app', 'demo', 'email', 'pricing'] as const) {
      expect(isGoogleAdsLead({ event: 'atende_cta_click', page: '/', destination })).toBe(false);
    }
    expect(isGoogleAdsLead(undefined)).toBe(false);
  });

  it('counts the demo page direct WhatsApp link as a demo request', () => {
    expect(
      isGoogleAdsLead({
        event: 'atende_cta_click',
        page: '/demo',
        destination: 'whatsapp',
        placement: 'demo-direct-whatsapp',
      }),
    ).toBe(true);
  });

  it('ignores the other WhatsApp clicks on the demo page', () => {
    // The form's own click and its reopen link count once, as the prepared demo.
    for (const placement of ['demo-whatsapp', 'footer-whatsapp', 'mobile-whatsapp', 'inline']) {
      expect(
        isGoogleAdsLead({ event: 'atende_cta_click', page: '/demo', destination: 'whatsapp', placement }),
      ).toBe(false);
    }
    expect(
      isGoogleAdsLead({
        event: 'atende_cta_click',
        page: '/demo',
        destination: 'email',
        placement: 'demo-direct-email',
      }),
    ).toBe(false);
  });
});

describe('Google consent', () => {
  it('grants measurement only and never personalization', () => {
    expect(googleConsent(true)).toEqual({
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'denied',
    });
    expect(googleConsent(false)).toEqual({
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  });

  function runDefaultScript(stored: string | null | Error) {
    const dataLayer: unknown[][] = [];
    const localStorage = {
      getItem: (key: string) => {
        if (stored instanceof Error) throw stored;
        return key === adsConsentKey ? stored : null;
      },
    };
    const window: { dataLayer?: unknown[] } = {};
    new Function('window', 'localStorage', 'dataLayer', googleConsentDefaultScript)(
      window,
      localStorage,
      (window.dataLayer = dataLayer),
    );
    return dataLayer.map((args) => Array.from(args as ArrayLike<unknown>));
  }

  it('starts from the saved choice before Google loads', () => {
    expect(runDefaultScript('granted')[0]).toEqual(['consent', 'default', googleConsent(true)]);
    expect(runDefaultScript('denied')[0]).toEqual(['consent', 'default', googleConsent(false)]);
    expect(runDefaultScript(null)[0]).toEqual(['consent', 'default', googleConsent(false)]);
    expect(runDefaultScript(new Error('blocked'))[0]).toEqual([
      'consent',
      'default',
      googleConsent(false),
    ]);
  });

  it('keeps the existing gtag start after consent', () => {
    const commands = runDefaultScript(null);
    expect(commands[1]).toEqual(['set', 'ads_data_redaction', true]);
    expect(commands[2]?.[0]).toBe('js');
  });

  it('updates consent when the visitor chooses', () => {
    const gtag = vi.fn();
    updateGoogleConsent(true, { gtag });
    updateGoogleConsent(false, { gtag });
    expect(gtag.mock.calls).toEqual([
      ['consent', 'update', googleConsent(true)],
      ['consent', 'update', googleConsent(false)],
    ]);
    expect(() => updateGoogleConsent(true, {})).not.toThrow();
  });
});

describe('sendGoogleAnalyticsLead', () => {
  it('sends every lead to Google Analytics as generate_lead, by source', () => {
    const gtag = vi.fn();
    sendGoogleAnalyticsLead({ event: 'atende_demo_prepared', page: '/demo' }, { gtag });
    sendGoogleAnalyticsLead(
      { event: 'atende_signup_start', page: '/', destination: 'app' },
      { gtag },
    );
    sendGoogleAnalyticsLead(
      {
        event: 'atende_cta_click',
        page: '/demo',
        destination: 'whatsapp',
        placement: 'demo-direct-whatsapp',
      },
      { gtag },
    );
    expect(gtag.mock.calls).toEqual([
      ['event', 'generate_lead', { send_to: 'G-6WRH41HYEP', lead_source: 'demo_form' }],
      ['event', 'generate_lead', { send_to: 'G-6WRH41HYEP', lead_source: 'signup_start' }],
      ['event', 'generate_lead', { send_to: 'G-6WRH41HYEP', lead_source: 'demo_whatsapp' }],
    ]);
  });

  it('never throws, so the Google Ads conversion still goes out', () => {
    const lead = { event: 'atende_demo_prepared', page: '/demo' } as const;
    expect(() => sendGoogleAnalyticsLead(lead, {})).not.toThrow();
    expect(() =>
      sendGoogleAnalyticsLead(lead, {
        gtag: () => {
          throw new Error('broken');
        },
      }),
    ).not.toThrow();
  });
});

describe('sendGoogleAdsLead and afterGoogleAds', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('sends the Submit lead form conversion', () => {
    const gtag = vi.fn();
    sendGoogleAdsLead({ gtag, google_tag_manager: {} });
    expect(gtag).toHaveBeenCalledWith('event', 'conversion', {
      send_to: 'AW-18594488483/ZQNjCLWu-L4dEKPBxaJF',
      value: 1,
      currency: 'ARS',
      event_callback: expect.any(Function),
    });
    expect(googleAdsLead.send_to).toBe('AW-18594488483/ZQNjCLWu-L4dEKPBxaJF');
    gtag.mock.calls[0][2].event_callback();
  });

  it('navigates at once when no lead is pending', () => {
    const navigate = vi.fn();
    afterGoogleAds(navigate);
    expect(navigate).toHaveBeenCalledOnce();
  });

  it('waits for Google to confirm, then navigates once', async () => {
    const gtag = vi.fn();
    sendGoogleAdsLead({ gtag, google_tag_manager: {} });
    const navigate = vi.fn();
    afterGoogleAds(navigate);
    await flush();
    expect(navigate).not.toHaveBeenCalled();

    gtag.mock.calls[0][2].event_callback();
    await vi.runAllTimersAsync();
    expect(navigate).toHaveBeenCalledOnce();
  });

  it('navigates after the time limit when Google never answers', async () => {
    const gtag = vi.fn();
    sendGoogleAdsLead({ gtag, google_tag_manager: {} });
    const navigate = vi.fn();
    afterGoogleAds(navigate);
    await vi.advanceTimersByTimeAsync(maxLeadWait - 1);
    expect(navigate).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(navigate).toHaveBeenCalledOnce();

    const later = vi.fn();
    afterGoogleAds(later);
    expect(later).toHaveBeenCalledOnce();
  });

  it('does not wait when a blocker stopped Google', async () => {
    const gtag = vi.fn();
    sendGoogleAdsLead({ gtag });
    expect(gtag).toHaveBeenCalledOnce();
    const navigate = vi.fn();
    afterGoogleAds(navigate);
    await flush();
    await flush();
    expect(navigate).toHaveBeenCalledOnce();
  });

  it('never breaks the flow when gtag is missing or throws', async () => {
    expect(() => sendGoogleAdsLead({})).not.toThrow();
    sendGoogleAdsLead({
      gtag: () => {
        throw new Error('broken');
      },
      google_tag_manager: {},
    });
    const navigate = vi.fn();
    afterGoogleAds(navigate);
    await flush();
    await flush();
    expect(navigate).toHaveBeenCalledOnce();
  });
});
