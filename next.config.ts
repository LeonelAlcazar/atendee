import type { NextConfig } from 'next';

// Guides merged into a broader one. scripts/check-site.mjs reads this list.
export const guideRedirects = [
  {
    source: '/blog/como-automatizar-whatsapp-institutos-de-idiomas',
    destination: '/blog/como-automatizar-whatsapp-academias-y-cursos',
    permanent: true,
  },
  {
    source: '/blog/como-automatizar-whatsapp-proveedores-agro',
    destination: '/blog/como-automatizar-whatsapp-distribuidoras',
    permanent: true,
  },
  {
    source: '/blog/como-automatizar-whatsapp-taller-mecanico',
    destination: '/blog/como-automatizar-whatsapp-servicios-tecnicos',
    permanent: true,
  },
];

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingIncludes: { '/*': ['./content/blog/**/*.md'] },
  outputFileTracingRoot: process.cwd(),
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  async headers() {
    return [{
      source: '/plantillas/:file.csv',
      headers: [
        { key: 'Content-Type', value: 'text/csv; charset=utf-8' },
        { key: 'Content-Disposition', value: 'attachment' },
      ],
    }];
  },
  async redirects() {
    // Only the old production alias. Preview deployments must stay accessible.
    return [
      {
        source: '/:path*',
        has: [{ type: 'host' as const, value: 'atende-nine[.]vercel[.]app' }],
        destination: 'https://www.atende.com.ar/:path*',
        permanent: true,
      },
      ...guideRedirects,
    ];
  },
};

export default nextConfig;
