import type { Metadata } from 'next';
import { OrderViewer } from '@/components/tools/OrderViewer';

export const metadata: Metadata = {
  title: { absolute: 'Armá tu pedido — Atende' },
  description: 'Catálogo compartido por un comercio. Revisá los productos y consultá disponibilidad por WhatsApp.',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
  alternates: null,
  openGraph: null,
  twitter: null,
};

export default function SharedOrderPage() {
  return (
    <div data-order-viewer data-clarity-mask="true">
      <OrderViewer />
      <noscript>Activá JavaScript para elegir los productos de tu pedido.</noscript>
    </div>
  );
}
