# Atende · Tu empleado de atención al público con IA por WhatsApp

[Atende](https://www.atende.com.ar/) conversa con tus clientes por WhatsApp y hace las tareas que harías en la computadora del negocio. Vos le enseñás cómo atender, conectás las herramientas que usás y definís qué puede consultar o guardar. Tu equipo supervisa las conversaciones y puede intervenir desde la bandeja compartida.

En la [demo de una concesionaria](https://www.atende.com.ar/integraciones#demo), Atende consulta stock, calcula las cuotas y registra al interesado en la planilla de ventas. Cuando Google Sheets guarda la fila, le confirma al cliente que su consulta quedó registrada.

Vinculá tu WhatsApp con QR o código. En los espacios habilitados también podés usar la API oficial. Consultá la disponibilidad para tu número.

- [Qué tareas podés delegar](https://www.atende.com.ar/que-es-atende) y [cómo conectar tus sistemas](https://www.atende.com.ar/integraciones).
- [Cómo dar turnos por WhatsApp](https://www.atende.com.ar/blog/como-dar-turnos-por-whatsapp). Si la agenda guarda el horario elegido, el cliente recibe «Listo, te reservé el jueves a las 16».
- [Dos plantillas para registrar pedidos en Google Sheets](https://www.atende.com.ar/blog/pedidos-de-whatsapp-en-google-sheets). Probá con el catálogo y una hoja de pedidos de ejemplo.
- [Preguntas frecuentes](https://www.atende.com.ar/preguntas-frecuentes) y [planes vigentes](https://www.atende.com.ar/precios).

## Website development

Marketing site and Markdown blog for Atende, an AI customer service employee for Argentine businesses. Atende talks to customers on WhatsApp and performs tasks through the tools and permissions the business provides. The team supervises conversations from a shared inbox.

The public site lives at `https://www.atende.com.ar`. Account entry and guided onboarding live at `https://app.atende.com.ar`.

## Stack

- Next.js 15 App Router with `output: 'standalone'`; the blog is prerendered and regenerated hourly (ISR)
- React 19 and strict TypeScript
- Tailwind CSS v4 with a hand-built component system; [the design system guide](docs/design-system.md) implements the owner's `DESIGN_SYSTEM.md` (workspace root)
- `next/font` for self-hosted Instrument Sans, the only typeface
- Lucide React for the small number of interface icons
- Vitest for content, contact and structured-data tests; Cheerio for auditing production HTTP responses

The blog reads validated Markdown from `content/blog/` on the server. The demo form prepares a WhatsApp/email inquiry in the browser. `npm run build` creates the deployable `.next/standalone/` directory, including Markdown and assets; `npm start` runs its Node server. The previous static `out/` deployment is no longer used. See [blog publishing and deployment](docs/blog.md) for setup and the editorial workflow.

## Develop

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

The marketing site's Meta Pixel ID lives in `src/content/site.ts`. On the
canonical public origin, visitors can accept or reject advertising cookies and
revisit their choice in the footer. The pixel records a `PageView` on consent
and on subsequent page navigation, and both `Contact` and `Lead` when a visitor opens
WhatsApp. The dashboard uses the shared advertising preference to record
`CompleteRegistration` and `Lead` after a new account is created. Installing the same
tag in GTM as well would double-count visits.

## Verify

```bash
npm run verify
```

This runs the unit tests, TypeScript, `check:claims` (banned product claims), the content checks (including the anti-template guard), the production build and the HTTP audit in `check:seo`. Each one can also run alone; see [blog publishing](docs/blog.md#verification).

## Content

The blog holds Spanish sector guides, tool comparisons and practical guides. `npm run check:content` prints the current counts. Edit or add `.md` files in `content/blog/`; [the publishing guide](docs/blog.md) documents frontmatter, drafts, scheduling, topics and validation.

Spanish marketing copy and shared product facts live in `src/content/`:

- `site.ts` — public domain, app domain, contact details, tagline and confirmed social profiles
- `status.ts` — the public status of each action: included or on request
- `landing.ts` — the home: interactive hero, rubro showcase, extras, team control and first steps, plus the copy of the shared FAQ and closing CTA blocks
- `servicios.ts` — detailed service examples and conversations
- `rubros.ts` — the six `/casos-de-uso/[slug]` pages
- `casos.ts` — the use-case hub
- `faq.ts` — the questions on the home; the full list lives in `faq-page.ts`
- `pages.ts` — commercial page metadata and sitemap modification dates
- `pricing.ts` — buying and pricing questions
- `blog-topics.ts` — blog topics, their matching rubro, and blog page metadata

Solution pages, rubro pages, `/integraciones`, `/precios` and `/demo` support the B2B buying flow. `/que-es-atende`, `/preguntas-frecuentes` and `/nosotros` state what the product is, its limits and who is behind it. See [SEO and sales notes](docs/seo-and-sales.md) for the product-claim rules, conversion events, verification and search monitoring, and the [off-site and measurement plan](docs/geo-offsite-plan.md) for the work that happens outside this repository.

The [October 2026 Search Console analysis](docs/search-console-2026-10-28.md) documents all seven exports, their limitations, the content priorities and the follow-up measurement plan.

Keep product claims aligned with the working app. Check the workspace guide
and the current service code before describing an action. Turnos requires
activation and configuration. Sheets needs a connected spreadsheet and write
permission to record an order. The free test chat can read sheets but cannot
book appointments or write rows. Other tools can perform real actions there.
Confirm the availability of the WhatsApp connection for the business. Avoid
promising that every number can connect or that Meta endorses Atende.

## After a deploy

Submit the URLs that changed to IndexNow by hand. It is not part of the build:

```bash
npm run indexnow -- --dry-run --since YYYY-MM-DD
npm run indexnow -- --since YYYY-MM-DD
```

See [SEO and sales notes](docs/seo-and-sales.md#indexnow).

## Social assets

- `public/icon.svg` is the source favicon mark: "a." with the coral dot, on the brand gray
- `public/favicon.ico` contains 16, 32, 48 and 64 px renders of `icon.svg`
- `public/atende-instagram-logo.png` is the 1080×1080 mark used as the Organization logo in structured data
- `public/og-source.svg` is the 1200×630 social-card source. Its Instrument Sans text is outlined to paths, so it renders the same anywhere but has to be regenerated to change the wording
- `public/og.png` is the social card used by page metadata, exported from `og-source.svg` at 1200×630
