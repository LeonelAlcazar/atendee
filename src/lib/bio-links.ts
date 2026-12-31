import { site } from '@/content/site';
import { qrDestination } from './qr-destination';

// Existing links live entirely in their fragment. Keep the v1 theme order
// and tuple layout stable when adding options to the editor.
export const bioThemes = ['Bosque', 'Coral', 'Noche', 'Lavanda'] as const;
export type BioTheme = (typeof bioThemes)[number];
export type BioLink = { label: string; url: string };
export type BioProfile = {
  name: string;
  tagline: string;
  theme: BioTheme;
  links: BioLink[];
};

export const bioLimits = { name: 60, tagline: 120, links: 6, label: 44, address: 2000 } as const;
const viewer = site.url + '/mis-enlaces';
const prefix = '#v1.';
const invalidText = /[<>\p{Cc}\p{Cs}\p{Bidi_Control}\u200b\u2028\u2029\ufeff]/u;

// Reuse the web address parser but require explicit HTTPS and a public
// hostname. A visitor sees the exact normalized host before tapping.
export function bioDestination(raw: string): URL | null {
  const address = raw.trim();
  if (address.length > 1200 || invalidText.test(address) || !/^https:\/\/[^/?#]+/i.test(address)) return null;
  if (address.split(/[/?#]/)[2].includes('@')) return null;
  const url = qrDestination(address);
  if (!url || url.protocol !== 'https:' || url.port) return null;
  const host = url.hostname;
  if (host.length > 253 || host.split('.').some((part) => part.length > 63)) return null;
  if (/\.(?:\d+|localhost|local|internal|lan|onion)$/.test(host)) return null;
  return url;
}

type BioResult =
  | { ok: true; profile: BioProfile; url: string }
  | { ok: false; field: 'name' | 'tagline' | 'links' | 'label' | 'url'; index?: number; message: string };

function encode(text: string) {
  const bytes = new TextEncoder().encode(text);
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

export function createBioLink(input: BioProfile): BioResult {
  const name = input.name.trim();
  const tagline = input.tagline.trim();
  const theme = bioThemes.indexOf(input.theme);
  if (!name || name.length > bioLimits.name || invalidText.test(name)) {
    return { ok: false, field: 'name', message: 'Escribí tu nombre o el de tu negocio en hasta 60 caracteres.' };
  }
  if (tagline.length > bioLimits.tagline || invalidText.test(tagline)) {
    return { ok: false, field: 'tagline', message: 'Usá una sola línea de hasta 120 caracteres.' };
  }
  if (theme < 0 || !input.links.length || input.links.length > bioLimits.links) {
    return { ok: false, field: 'links', message: 'Elegí un color y agregá de uno a seis enlaces.' };
  }
  const links: BioLink[] = [];
  for (const [index, link] of input.links.entries()) {
    const label = link.label.trim();
    if (!label || label.length > bioLimits.label || invalidText.test(label)) {
      return { ok: false, field: 'label', index, message: 'Escribí un título de hasta 44 caracteres para el botón.' };
    }
    const url = bioDestination(link.url);
    if (!url) {
      return { ok: false, field: 'url', index, message: 'Pegá una dirección pública que empiece con https:// y no incluya espacios ni credenciales.' };
    }
    links.push({ label, url: url.href });
  }

  const payload = [theme, name, tagline, ...links.map(({ label, url }) => [label, url.slice('https://'.length)])];
  const url = viewer + prefix + encode(JSON.stringify(payload));
  if (url.length > bioLimits.address) {
    return { ok: false, field: 'links', message: 'El link supera los 2.000 caracteres. Acortá las direcciones o quitá un botón.' };
  }
  return { ok: true, profile: { name, tagline, theme: input.theme, links }, url };
}

// Decode only the bounded, versioned fragment. Treat it as untrusted input
// even if it was originally copied from our editor.
export function readBioHash(hash: string): BioProfile | null {
  if (hash.length + viewer.length > bioLimits.address || !hash.startsWith(prefix)) return null;
  const value = hash.slice(prefix.length);
  if (!/^[A-Za-z0-9_-]+$/.test(value)) return null;
  try {
    const binary = atob(value.replaceAll('-', '+').replaceAll('_', '/'));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const payload: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (!Array.isArray(payload) || payload.length < 4 || payload.length > 3 + bioLimits.links) return null;
    const [theme, name, tagline, ...items] = payload;
    if (!Number.isInteger(theme) || !bioThemes[theme] || typeof name !== 'string' || typeof tagline !== 'string') return null;
    const links: BioLink[] = [];
    for (const item of items) {
      if (!Array.isArray(item) || item.length !== 2 || item.some((part) => typeof part !== 'string')) return null;
      links.push({ label: item[0], url: 'https://' + item[1] });
    }
    const result = createBioLink({ name, tagline, theme: bioThemes[theme], links });
    return result.ok && result.url === viewer + hash ? result.profile : null;
  } catch {
    return null;
  }
}

export function importBioLink(input: string): BioProfile | null {
  const url = input.trim();
  if (!url.startsWith(viewer + prefix)) return null;
  return readBioHash(url.slice(viewer.length));
}
