import { describe, expect, it } from 'vitest';
import { bioDestination, bioLimits, bioThemes, createBioLink, importBioLink, readBioHash, type BioProfile } from './bio-links';

const sample: BioProfile = {
  name: 'Café del Río',
  tagline: 'Pan y café en Córdoba ☕',
  theme: 'Bosque',
  links: [{ label: 'Carta de hoy', url: 'https://ejemplo.com.ar/carta?turno=tarde#hoy' }],
};

describe('shareable bio links', () => {
  it.each(bioThemes)('round trips Unicode and six links in %s, with no data in the request', (theme) => {
    const profile = {
      ...sample, theme,
      links: Array.from({ length: 6 }, (_, i) => ({ label: `Página ${i} 🥐`, url: `https://ejemplo.com.ar/?n=${i}#ver` })),
    };
    const result = createBioLink(profile);
    if (!result.ok) throw Error(result.message);
    const url = new URL(result.url);
    expect(url.origin + url.pathname + url.search).toBe('https://www.atende.com.ar/mis-enlaces');
    expect(url.hash).toMatch(/^#v1\.[\w-]+$/);
    expect(readBioHash(url.hash)).toEqual(profile);
  });

  it('normalizes the displayed host and keeps query strings and anchors', () => {
    const result = createBioLink({
      ...sample, name: '  Local  ', tagline: ' ',
      links: [{ label: ' Menú ', url: ' HTTPS://CAFÉ.ar:443/menú?idioma=es#hoy ' }],
    });
    if (!result.ok) throw Error(result.message);
    expect(readBioHash(new URL(result.url).hash)).toEqual({
      name: 'Local', tagline: '', theme: 'Bosque',
      links: [{ label: 'Menú', url: 'https://xn--caf-dma.ar/men%C3%BA?idioma=es#hoy' }],
    });
  });

  it.each([
    '', 'ejemplo.com', '/pagina', 'http://ejemplo.com', '//ejemplo.com', 'javascript:alert(1)',
    'data:text/html,href', 'https:///ejemplo.com', 'https://user:pass@ejemplo.com', 'https://@ejemplo.com',
    'https://a.ar\\@b.ar', 'https://a.ar\n.subdominio.ar', 'https://a.ar:8080', 'https://ejemplo.com/a b',
    'https://127.0.0.1/', 'https://[::1]', 'https://localhost', 'https://demo.local', 'https://2130706433',
  ])('rejects invalid or non-public addresses (%s)', (address) => {
    expect(bioDestination(address)).toBeNull();
  });

  it('returns a named field error without making a partial link', () => {
    expect(createBioLink({ ...sample, name: ' ' })).toMatchObject({ ok: false, field: 'name' });
    expect(createBioLink({ ...sample, name: 'a'.repeat(61) })).toMatchObject({ ok: false, field: 'name' });
    expect(createBioLink({ ...sample, tagline: 'a'.repeat(121) })).toMatchObject({ ok: false, field: 'tagline' });
    expect(createBioLink({ ...sample, links: [] })).toMatchObject({ ok: false, field: 'links' });
    expect(createBioLink({ ...sample, links: Array(7).fill(sample.links[0]) })).toMatchObject({ ok: false, field: 'links' });
    for (const label of ['', 'a'.repeat(45), 'Pago\u202Eejemplo', '<script>']) {
      expect(createBioLink({ ...sample, links: [...sample.links, { ...sample.links[0], label }] }))
        .toMatchObject({ ok: false, field: 'label', index: 1 });
    }
    expect(createBioLink({ ...sample, links: [{ label: 'Mi local', url: 'no' }] }))
      .toMatchObject({ ok: false, field: 'url', index: 0 });
  });

  it('limits the encoded page even if the individual links fit', () => {
    const link = { label: 'Catálogo', url: 'https://ejemplo.com/' + 'a'.repeat(750) };
    expect(createBioLink({ ...sample, links: [link] }).ok).toBe(true);
    expect(createBioLink({ ...sample, links: [link, link] })).toMatchObject({ ok: false, field: 'links' });
    expect(readBioHash('#v1.' + 'a'.repeat(bioLimits.address))).toBeNull();
  });

  it('accepts only complete, supported, canonical page data from the fragment', () => {
    for (const hash of ['', '#', '#v1.', '#v1.A', '#v1.__8', '#v1.e30=', '#v2.e30', '#v1.%23']) {
      expect(readBioHash(hash)).toBeNull();
    }
    const bad = [
      null, {}, [], [0, 'A', ''], [0, 5, '', ['a', 'a.ar/']], [7, 'A', '', ['a', 'a.ar/']],
      [0, 'A', null, ['a', 'a.ar/']], [0, 'A', '', ['a', 3]], [0, 'A', '', ['a', 'a.ar/', 'extra']],
      [0, 'A', '', ['a', 'user@a.ar/']], [0, 'A', '', ['a', 'javascript:alert(1)']],
      [0, '<img src=x>', '', ['a', 'a.ar/']], [0, 'A', '', ['a', 'a.ar/'], ['b', 'localhost']],
    ];
    for (const payload of bad) {
      expect(readBioHash('#v1.' + Buffer.from(JSON.stringify(payload)).toString('base64url'))).toBeNull();
    }
  });
});

it('reopens only complete, valid shared pages from our editor', () => {
  const result = createBioLink(sample);
  if (!result.ok) throw Error(result.message);
  expect(importBioLink('  ' + result.url + ' ')).toEqual(sample);
  expect(importBioLink(result.url.replace('www.atende.com.ar', 'ejemplo.com'))).toBeNull();
  expect(importBioLink(result.url.slice(0, -4))).toBeNull();
  expect(importBioLink(result.url.split('#')[0])).toBeNull();
});
