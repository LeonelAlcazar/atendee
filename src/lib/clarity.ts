import { site } from '@/content/site';

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

// Clarity leaves a queue stub after stop. A fresh tag restarts it on re-grant.
let stopped = false;

export function updateClarityConsent(granted: boolean) {
  if (!window.clarity || (granted && stopped)) {
    if (!granted) return;
    // The project tag drains this queue when the async library is ready.
    const q: unknown[][] = [];
    window.clarity = Object.assign((...args: unknown[]) => { q.push(args); }, { q });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${site.clarityProjectId}`;
    document.head.appendChild(script);
  }

  stopped = !granted;
  window.clarity('consentv2', {
    analytics_Storage: granted ? 'granted' : 'denied',
    ad_Storage: 'denied',
  });
  // Denying cookie storage alone still allows cookieless recordings.
  if (!granted) window.clarity('stop');
}
