'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';

// Keep local audits and preview deployments out of the production property.
// The consent defaults still run before this container on the public site.
export function GoogleTagManager() {
  const [production, setProduction] = useState(false);
  useEffect(() => {
    setProduction(window.location.origin === site.url);
  }, []);
  return production ? (
    <Script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TR42C4SG" strategy="afterInteractive" />
  ) : null;
}
