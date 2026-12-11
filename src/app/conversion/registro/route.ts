import { createHash } from 'node:crypto';
import { site } from '@/content/site';
import { googleAnalyticsId } from '@/lib/google-ads';

// The app sends only the outcome, after consuming its one-time registration cookie.
// The Google tag runs on the public origin, where its marketing session already lives.
const bootstrap = `
const app = ${JSON.stringify(site.appUrl)};
const id = ${JSON.stringify(googleAnalyticsId)};
function receive(event) {
  if (event.origin !== app || event.source !== window.parent || window.parent === window) return;
  const outcome = event.data;
  if (outcome !== 'created' && outcome !== 'returning') return;
  if (!document.cookie.split(';').some((cookie) => cookie.trim() === 'atende_meta_consent=granted')) return;
  window.removeEventListener('message', receive);

  window.dataLayer = [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  gtag('js', new Date());
  gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  const page = { send_to: id, page_location: app + '/empezar', page_referrer: '' };
  gtag('event', 'atende_signup_return', { ...page, signup_outcome: outcome });
  if (outcome === 'created') gtag('event', 'sign_up', { ...page, method: 'workos' });

  const script = document.createElement('script');
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  script.async = true;
  document.head.append(script);
}
window.addEventListener('message', receive);
`;
const allowedScript = createHash('sha256').update(bootstrap).digest('base64');

export function GET() {
  return new Response(`<!doctype html><meta charset="utf-8"><title>Atende</title><script>${bootstrap}</script>`, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': [
        "default-src 'none'",
        `frame-ancestors ${site.appUrl}`,
        `script-src 'sha256-${allowedScript}' https://www.googletagmanager.com`,
        'connect-src https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com',
        'img-src https://*.google-analytics.com https://analytics.google.com https://www.googletagmanager.com',
      ].join('; '),
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex',
    },
  });
}
