import { describe, expect, it } from 'vitest';
import { pages } from '@/content/pages';
import { rubros } from '@/content/rubros';
import { servicios } from '@/content/servicios';
import { definition } from '@/content/que-es-atende';
import { actionStatus } from '@/content/status';
import type { BlogPost } from './blog-content';
import { checkClaims } from './claims';
import { createLlmsTxt } from './llms';

const post = (slug: string, category: string) =>
  ({
    slug,
    category,
    title: `Título de ${slug}`,
    description: `Descripción de ${slug}`,
  }) as BlogPost;
const text = createLlmsTxt([
  post('guia', 'guias'),
  post('bot', 'bot-de-whatsapp'),
  post('rival', 'alternativas'),
  post('rubro', 'salud'),
]);
const sections = text.split(/^## /m);

describe('llms.txt', () => {
  it('follows the llmstxt.org structure', () => {
    expect(text.startsWith('# Atende\n\n> ')).toBe(true);
    expect(text.match(/^# /gm)).toHaveLength(1);
    expect(text.match(/^> /gm)).toHaveLength(1);
    expect(text.match(/^## .+$/gm)).toEqual([
      '## Producto',
      '## Herramientas gratuitas',
      '## Rubros',
      '## Guías',
      '## Comparativas',
      '## Optional',
    ]);
    for (const section of sections.slice(1))
      for (const line of section.split('\n').slice(2).filter(Boolean))
        expect(line).toMatch(
          /^- \[[^\]]+\]\(https:\/\/www\.atende\.com\.ar\/[^)\s]*\)(: .+)?$/,
        );
  });
  it('defines the customer service role and the tools a business can authorize', () => {
    const summary = text.split('\n')[2];
    expect(summary).toBe(`> ${definition}`);
    expect(summary).toContain('hecho en Córdoba');
    expect(summary).toContain('empleado de atención al público con IA');
    expect(summary).toContain('computadora');
    expect(summary).toContain('herramientas que conectás');
    expect(summary).toContain('a pedido');
    expect(summary).toContain('supervisión de tu equipo');
  });
  it('publishes the full status table and the real limits', () => {
    for (const row of actionStatus)
      expect(text).toContain(`${row.action}: ${row.label}.`);
    expect(text).toContain('QR o código');
    expect(text).toContain('«Conectar con Meta»');
    expect(text).toContain('disponibilidad para tu número');
    expect(text).toContain('sin escribir filas y no reserva turnos');
    expect(text).toContain('«Atender yo»');
    expect(text).toContain('chat de prueba');
    expect(text).not.toMatch(/se ven en la app|créditos de bienvenida/);
    expect(text).toContain('la transcripción disponible');
    expect(text).toContain('programar textos recurrentes');
    expect(text).not.toContain('No es la API oficial');
    expect(text).toContain('Es una demo, no un cliente.');
  });
  it('comes from the catalogs, so new pages cannot be left out', () => {
    for (const page of Object.values(pages).filter((page) => page.path !== '/'))
      expect(text).toContain(`(https://www.atende.com.ar${page.path})`);
    for (const service of servicios)
      expect(text).toContain(`/servicios/${service.slug})`);
    for (const rubro of rubros)
      expect(text).toContain(`/casos-de-uso/${rubro.slug})`);
  });
  it('keeps sector guides in the skippable section', () => {
    const [optional] = sections.filter((item) => item.startsWith('Optional'));
    expect(optional).toContain('/blog/rubro)');
    expect(optional).toContain('/blog/tema/salud)');
    expect(optional).toContain('/blog/editorial)');
    expect(text.indexOf('/blog/guia)')).toBeLessThan(text.indexOf('## Optional'));
  });
  it('lists only the posts it receives, and passes the claims checker', () => {
    expect(text).not.toContain('/blog/draft');
    expect(checkClaims('llms.md', text).findings).toEqual([]);
  });
});
