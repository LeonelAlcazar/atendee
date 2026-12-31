import { expect, it } from 'vitest';
import { qrDestination } from './qr-destination';

it('keeps the destination, query and section without adding a redirect', () => {
  expect(qrDestination('  ejemplo.com.ar/menú?carta=2&lang=es#hoy ')?.href)
    .toBe('https://ejemplo.com.ar/men%C3%BA?carta=2&lang=es#hoy');
  expect(qrDestination('http://ejemplo.com/menu.pdf')?.href).toBe('http://ejemplo.com/menu.pdf');
});

it.each(['', 'soy un texto', 'https://', 'https:///sitio.ar', 'https://a@b.ar',
  'mailto:info@example.com', 'javascript:alert(0)', 'ftp://example.com', 'example',
  'ejemplo..com', 'https://ejemplo.com/' + 'ñ'.repeat(250), 'evil\\a.com'])(
  'does not generate a QR for %s', (raw) => expect(qrDestination(raw)).toBeNull(),
);
