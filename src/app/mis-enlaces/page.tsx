import type { Metadata } from 'next';
import { BioViewer } from '@/components/tools/BioCard';

export const metadata: Metadata = {
  title: { absolute: 'Mis enlaces — Atende' },
  description: 'Página de enlaces creada con Atende. Los destinos pertenecen a terceros.',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
  alternates: null,
  openGraph: null,
  twitter: null,
};

export default function SharedLinksPage() {
  return (
    <div data-bio-viewer data-clarity-mask="true">
      <BioViewer />
      <noscript>Activá JavaScript para abrir la página de enlaces.</noscript>
    </div>
  );
}
