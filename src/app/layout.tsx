import type { Metadata, Viewport } from 'next';
import { Instrument_Sans } from 'next/font/google';
import Script from 'next/script';
import { GoogleTagManager } from '@/components/GoogleTagManager';
import { MarketingOnly } from '@/components/layout/MarketingOnly';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { site } from '@/content/site';
import { JsonLd } from '@/components/jsonld';
import { pages } from '@/content/pages';
import { ConversionEvents } from '@/components/ConversionEvents';
import { SignupAttribution } from '@/components/SignupAttribution';
import { googleConsentDefaultScript } from '@/lib/google-ads';
import './globals.css';

// The only typeface. A variable font, so every weight from 400 to 700 is one file.
const instrument = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${pages.home.title}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: 'es_AR',
    type: 'website',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ['/og.png'],
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#F0F0F0',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR" className={instrument.variable}>
      <body>
        <Script id="google-tag-init" strategy="beforeInteractive">
          {`if (location.pathname !== '/mis-enlaces' && location.pathname !== '/mi-pedido') { ${googleConsentDefaultScript} }`}
        </Script>
        <MarketingOnly>
          {/* The site's only tag container. It supplies Google Analytics
              (G-6WRH41HYEP) and the Google Ads tag (AW-18594488483); its ad
              cookies wait for the cookie card. Meta's pixel loads from code
              (MetaPixelPreferences), never from a container. */}
          <GoogleTagManager />
          <JsonLd />
          <ConversionEvents />
          <SignupAttribution />
          <a
            href="#contenido"
            className="fixed left-4 top-3 z-[100] inline-flex min-h-11 -translate-y-24 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white shadow-float transition-transform duration-200 focus:translate-y-0"
          >
            Saltar al contenido
          </a>
          <Header />
        </MarketingOnly>
        <main id="contenido">{children}</main>
        <MarketingOnly><Footer /></MarketingOnly>
      </body>
    </html>
  );
}
