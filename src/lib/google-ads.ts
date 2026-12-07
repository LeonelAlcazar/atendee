import type { Conversion } from './conversions';

// Google Ads and Google Analytics. The Google tag that carries AW-18594488483
// and G-6WRH41HYEP loads with the GTM-TR42C4SG container (src/app/layout.tsx),
// so this module only decides what counts as a lead and sends it, and only
// after the visitor accepts advertising cookies. Consent mode keeps Google's ad
// cookies off until then.

// The cookie card's saved choice. The name predates Google; keeping it keeps
// every answer already given.
export const adsConsentKey = 'atende:meta-pixel-consent';

// The "Submit lead form" conversion action.
export const googleAdsLead = {
  send_to: 'AW-18594488483/ZQNjCLWu-L4dEKPBxaJF',
  value: 1.0,
  currency: 'ARS',
} as const;

// A lead is a demo request, from the demo form or the demo page's direct
// WhatsApp link, or any sign-up start: the home form or a "Crear mi espacio"
// link. Other WhatsApp clicks are not leads here; they fire on every page's
// footer and would turn this action into a click counter. The form's own
// WhatsApp click and its "Volver a abrir WhatsApp" link already count as the
// prepared demo, so only the direct link's placement is matched.
export function isGoogleAdsLead(detail: Conversion | null | undefined) {
  return (
    detail?.event === 'atende_demo_prepared' ||
    detail?.event === 'atende_signup_start' ||
    (detail?.event === 'atende_cta_click' &&
      detail.page === '/demo' &&
      detail.destination === 'whatsapp' &&
      detail.placement === 'demo-direct-whatsapp')
  );
}

// The card asks to measure ads, not to personalize them, so remarketing stays
// off whatever the visitor chooses.
export function googleConsent(granted: boolean) {
  const value = granted ? 'granted' : 'denied';
  return { ad_storage: value, ad_user_data: value, ad_personalization: 'denied' };
}

// Runs before Google's container: starts consent mode from the saved choice,
// so a returning visitor who accepted is measured from the first hit.
export const googleConsentDefaultScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  (function () {
    var granted = false;
    try { granted = localStorage.getItem(${JSON.stringify(adsConsentKey)}) === 'granted'; } catch (e) {}
    gtag('consent', 'default', granted ? ${JSON.stringify(googleConsent(true))} : ${JSON.stringify(googleConsent(false))});
  })();
  gtag('set', 'ads_data_redaction', true);
  gtag('js', new Date());
`;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    // Google's container registers itself here once its script runs.
    google_tag_manager?: unknown;
  }
}

type GoogleWindow = Pick<Window, 'gtag' | 'google_tag_manager'>;

export function updateGoogleConsent(granted: boolean, win: GoogleWindow = window) {
  try {
    win.gtag?.('consent', 'update', googleConsent(granted));
  } catch {
    // An optional analytics consumer must never interrupt the page.
  }
}

// The same leads reach Google Analytics as its recommended generate_lead
// event, so the property can mark it as a key event. Google Ads keeps its own
// conversion above: importing this event into Ads as well would count each
// lead twice.
export const googleAnalyticsId = 'G-6WRH41HYEP';

export function googleAnalyticsLead(detail: Conversion) {
  const lead_source =
    detail.event === 'atende_signup_start'
      ? 'signup_start'
      : detail.event === 'atende_demo_prepared'
        ? 'demo_form'
        : 'demo_whatsapp';
  return { send_to: googleAnalyticsId, lead_source };
}

export function sendGoogleAnalyticsLead(detail: Conversion, win: GoogleWindow = window) {
  try {
    win.gtag?.('event', 'generate_lead', googleAnalyticsLead(detail));
  } catch {
    // An optional analytics consumer must never interrupt the contact flow.
  }
}

// The home and demo forms leave the page right after a lead. They wait for
// Google's confirmation, at most this long, before navigating.
export const maxLeadWait = 1000;
let pending: Promise<void> | null = null;

export function sendGoogleAdsLead(win: GoogleWindow = window) {
  const gtag = win.gtag;
  if (typeof gtag !== 'function') return;
  // The inline gtag stub exists even when a blocker stops Google's script, and
  // then nothing would ever confirm: only wait when the container loaded.
  const loaded = Boolean(win.google_tag_manager);
  const sent = new Promise<void>((resolve) => {
    const timer = loaded ? setTimeout(resolve, maxLeadWait) : undefined;
    const done = () => {
      if (timer !== undefined) clearTimeout(timer);
      resolve();
    };
    try {
      gtag('event', 'conversion', { ...googleAdsLead, event_callback: done });
    } catch {
      done();
    }
    if (!loaded) done();
  });
  const all: Promise<void> = pending ? pending.then(() => sent) : sent;
  pending = all;
  void all.then(() => {
    if (pending === all) pending = null;
  });
}

// Navigates once the lead reached Google, or right away when none is pending.
export function afterGoogleAds(navigate: () => void) {
  const wait = pending;
  if (!wait) {
    navigate();
    return;
  }
  let gone = false;
  const go = () => {
    if (gone) return;
    gone = true;
    navigate();
  };
  wait.then(go, go);
}
