import Link from 'next/link';
import { DemoLink } from './DemoLink';
import { Wordmark } from '@/components/ui/Wordmark';
import { MetaPixelPreferences } from '@/components/MetaPixelPreferences';
import { SignupLink } from '@/components/links/SignupLink';
import { WaLink } from '@/components/links/WaLink';
import { shortDefinition } from '@/content/que-es-atende';
import { rubros } from '@/content/rubros';
import { servicios } from '@/content/servicios';
import { site } from '@/content/site';

type FooterLink = { href: string; label: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Soluciones',
    links: [
      { href: '/servicios', label: 'Todas las soluciones' },
      ...servicios.map((service) => ({
        href: `/servicios/${service.slug}`,
        label: service.title,
      })),
      { href: '/integraciones', label: 'Integraciones a pedido' },
      { href: '/precios', label: 'Precios y planes' },
    ],
  },
  {
    title: 'Rubros',
    links: [
      { href: '/casos-de-uso', label: 'Todos los rubros' },
      { href: '/odontologia', label: 'Centros odontológicos' },
      { href: '/estudios-contables', label: 'Estudios contables' },
      ...rubros.map((rubro) => ({
        href: `/casos-de-uso/${rubro.slug}`,
        label: rubro.name,
      })),
    ],
  },
  {
    title: 'Atende',
    links: [
      { href: '/que-es-atende', label: 'Qué es Atende' },
      { href: '/preguntas-frecuentes', label: 'Preguntas frecuentes' },
      { href: '/nosotros', label: 'Quiénes somos' },
      { href: '/herramientas-gratis', label: 'Herramientas gratis' },
      { href: '/generador-link-whatsapp', label: 'Generador de link de WhatsApp' },
      { href: '/blog', label: 'Guías de WhatsApp' },
      { href: '/blog/tema/bot-de-whatsapp', label: 'Guías de bot de WhatsApp' },
      { href: '/blog/tema/alternativas', label: 'Alternativas y comparativas' },
    ],
  },
];

// 44px rows for fingers, tighter rows where there is a pointer.
const linkClass =
  'inline-flex min-h-11 items-center py-1 leading-snug text-muted transition-colors duration-200 hover:text-ink lg:min-h-8';
const titleClass = 'mb-1 text-sm font-semibold text-ink lg:mb-2';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-14 md:px-8 md:pt-20">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <Link prefetch={false} href="/" className="inline-flex min-h-11 items-center rounded-lg">
              <Wordmark className="text-4xl" />
              <span className="sr-only">Inicio</span>
            </Link>
            {/* The definition's first sentence, word for word. */}
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
              {shortDefinition}
            </p>
          </div>
          <DemoLink footer />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 text-sm md:mt-16 lg:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className={titleClass}>{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link prefetch={false} href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className={titleClass}>Contacto</p>
            <ul>
              <li>
                <WaLink
                  context="Hola, vi atende.com.ar y quiero hacer una consulta"
                  placement="pie"
                  data-cta="footer-whatsapp"
                  className={linkClass}
                >
                  WhatsApp {site.whatsapp.display}
                </WaLink>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  data-cta="footer-email"
                  className={`${linkClass} break-all`}
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.linkedIn} rel="me" className={linkClass}>
                  Atende en LinkedIn
                </a>
              </li>
              <li>
                <a href={site.appUrl} className={linkClass}>
                  Entrar a la app
                </a>
              </li>
              <li>
                <SignupLink placement="footer" data-cta="footer-signup" className={linkClass}>
                  Crear mi espacio
                </SignupLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-x-6 gap-y-1 border-t border-line pt-4 text-[0.8125rem] text-muted sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <span>
            {site.legalName} · {site.location} · 2026
          </span>
          <div className="flex flex-wrap gap-x-6">
            <Link
              prefetch={false}
              href="/terminos-y-condiciones"
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-ink"
            >
              Términos
            </Link>
            <Link
              prefetch={false}
              href="/politica-de-privacidad"
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-ink"
            >
              Privacidad
            </Link>
            <MetaPixelPreferences />
          </div>
        </div>
      </div>
    </footer>
  );
}
