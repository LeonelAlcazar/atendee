# SEO, AI search and B2B sales

## Content and scope

The public audience is Spanish-speaking businesses and PyMEs in Argentina. The main conversion is a qualified demo inquiry; self-service account creation remains available. The homepage links to the solution pages, the six rubro pages through the use-case hub, pricing guidance and the demo request.

## Search and sales audit, November 18, 2026

The production sitemap contained 102 pages, including 68 published articles. An HTTP crawl found one main heading, a matching canonical and structured data on every page. The historical Search Console export for September 9–October 26 recorded 10 clicks and 341 impressions across the property. Brand questions, Zenvia alternatives and distributor orders were among the visible queries. That sample helped select buyer journeys. It does not measure November traffic or sales.

Three findings drove the release.

- The product sheet, FAQs and several industry guides said that voice notes and attachments never reached the inbox. These answers disagreed with both the current software and the distributor audio guide. The visible answers, FAQ structured data and product summary now distinguish a voice transcript available to the active assistant from an attachment a person reviews.
- A visitor comparing plans could see the live allowances but had to calculate the number of assistant replies separately. The calculator uses the current catalog, counts replies and includes the estimate in a WhatsApp inquiry. The demo and signup links remain available.
- Buyers landing on an industry guide often had to translate a generic demo request into a use case themselves. This release revises 52 articles and the paths from all twelve blog topics. The six industry pages now give them a task to try, an expected result to check in their own system and a prefilled contact path. The blog index and topic pages also link to the next decision, including plans, a relevant workflow or a demo.

The public team contact follows the supplied business guide. The separate WhatsApp account-creation assistant is linked explicitly from the product sheet. A QR link in the dashboard and an official API setup discussed with the sales team are described separately.

For measurement, compare the 28 days before the release (October 21–November 17) with the first 28 full days afterward (November 19–December 16), using the same country, query groups and landing pages. Compare organic clicks and impressions with demo drafts, contact clicks and qualified inquiries actually received. Record paid customers from sales or billing. The `atende_cta_click` event identifies the page, destination and placement, including links into pricing and the estimator’s WhatsApp action. Prepared drafts and opened links are distinct from received inquiries and sales.

## Distributor order cluster — 2026-11-16

The owner reports position 50 for “toma de pedidos por whatsapp para distribuidores”. This is an unverified baseline, not a Search Console measurement from this task. Ten new articles address separate buying and operating decisions; the existing distributor guide remains at its URL and focuses its title on the team, territories and exceptions. It links to the new central guide, as do the commerce topic and the distributor use-case page.

| New `/blog/` slug | Reader's decision or usable artifact |
| --- | --- |
| `toma-de-pedidos-por-whatsapp-para-distribuidores` | End-to-end order workflow and entry point to the cluster |
| `plantilla-pedidos-mayoristas-whatsapp` | Copyable order template and units |
| `software-pedidos-whatsapp-distribuidores` | Buying criteria and a demo evaluation |
| `consultar-stock-tomar-pedidos-whatsapp` | Shortages, substitutions and current availability |
| `listas-precios-clientes-mayoristas-whatsapp` | Account identity and applicable price list |
| `integrar-pedidos-whatsapp-sistema-gestion` | Integration scope and acceptance cases |
| `evitar-pedidos-duplicados-whatsapp` | Order identity, retries and amendments |
| `repetir-pedidos-mayoristas-whatsapp` | Reordering with fresh prices and stock |
| `pedidos-por-audio-whatsapp-distribuidores` | Transcription ambiguities and file fallback |
| `pedidos-whatsapp-horarios-corte-reparto` | Cutoff, territory and delivery confirmation |

Each starts with a two-to-three-sentence `salesIntro`, then demo and app buttons, followed by a self-contained short answer, original operational detail, an illustrative connected example and visible FAQs. Connections for orders are scoped per business. Receiving a request, registering an order, reserving inventory and confirming delivery are separate outcomes. No customer results, prices, rankings or ready-made ERP connector are invented.

The approach follows [Google's guidance for AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): useful distinct content and a crawlable technical structure, rather than a page for each wording variant. This does not guarantee indexing, rank gains or citations. Existing canonical, BlogPosting, FAQ, sitemap, RSS and `llms.txt` generation remains in use; no new schema type is added.

After an authorized deployment, verify the new URLs on the public domain and inspect indexing in Search Console. Export a dated 28-day baseline filtered to Argentina and the distributor query group, keeping the exact query separate from variants. Compare the next 28 days and review again after 8–12 weeks: impressions, clicks, CTR, average position, queries and landing pages. Check whether the old and new guides compete for the same query; consolidate overlapping material if the data supports it. Configure the analytics consumer to count `atende_cta_click` by the per-article placement (`blog-<slug>-sales-demo` and `blog-<slug>-sales-app`) and qualified demo inquiries separately from rank. No deployment or Search Console submission is part of this local content change.

Product evidence checked in this workspace: agent prompts require successful tool results before reporting completion; the motorcycle demo exposes stock, prices, financing and lead creation, not distributor order creation. The WhatsApp bridge's `attachmentText` consumes available audio transcripts and labels images/documents as not visible to the assistant. The current conversation-service checkout lacks the newer transcription implementation described in the supplied AGENTS.md, so the articles explicitly handle absent or ambiguous transcripts and make no claim of successful recognition for every audio.

Verification recorded locally on 2026-11-16: three writing agents drafted the ten articles, two performed cross-review, and another re-edited the findings; both reviewers verified closure. `npm run verify` passed 247 tests, TypeScript, claims, content, build and the 103-page HTTP audit (69 total articles). After shortening the central H1 and compacting the sales opening on phones, build and the HTTP audit passed again. Playwright checked all ten posts at 360 and 1440 px: no document overflow, one H1, three opening paragraphs, correct demo/app links, 56/60 px button heights and functioning FAQ disclosure. The central demo button begins at 655 px on the 360 px viewport, versus 839 px before the adjustment. A real click on the opening demo button reached `/demo` (HTTP 200) without submitting the form. Screenshots and the 20-render audit are in ignored `output/playwright/distribuidores/`. Five superseded drafts from an interrupted attempt are preserved in ignored `output/distributor-drafts-2026-11-16/`, outside the published catalog.

The local type check initially inherited unrelated Bun globals from an ancestor's `node_modules`. Explicit Node/React ambient types in `tsconfig.json` keep the Next.js Node runtime and fetch mocks independent of those packages; no runtime behavior changed. Previously uncommitted WhatsApp lead support and the Meta article were preserved. At that local verification checkpoint, no commit, push, deployment, real demo submission or search-index submission had been made.

Publication candidate verified on 2026-11-16 after the owner requested publishing: a clean snapshot excludes the unrelated Meta article and its pending WhatsApp lead feature. A fresh install and `npm run verify` passed 246 tests, TypeScript, claims, content, build and 102 HTTP pages (68 articles). Only the ten distributor posts and their supporting content/UI changes are included in this release.

## November 2026 rebuild

The evidence collected for this rebuild says on-page technique explains little and third-party mentions matter most, so the site does five things and no more:

1. Lead every page with a finished task: the assistant books, quotes or records the order.
2. Answer one real buyer question per page, in the title and an early paragraph, in the buyer's words.
3. Remove the template. Each sector guide is its own piece, and `check:content` measures it.
4. Publish what rivals hide: a public status of what works today, plus real limits (text only, no test mode, how to pause the assistant) and the customer's choice of connection, Meta's official API or QR, with its trade-offs.
5. Keep a clean technical base: one entity, ISR, a redirect map, truthful dates and regression guards.

Claims follow an owner decision of 2026-11-06. Connected actions and reminders are a real offer built on request for each business, never included, never generic and never with a date. Inbox attribution is planned, not shipped, so copy never says the team sees who replied. `src/content/status.ts` is the canonical public status, and `AGENTS.md` holds the rules behind it. Where an older section below says an integration is "separately confirmed", that wording is superseded.

A second owner decision of the same day: the customer chooses how to connect the number, Meta's official API or QR. Any page that explains the connection states the choice once. Copy claims no Meta status (partner, Tech Provider, BSP, verified, approved), invents no Atende-specific detail of the API route (who pays Meta's fees, the app on that number, setup steps, timelines, prices) and promises nothing about restriction on either route. Commercial pages carry no restriction warnings, and the home has no limits section. Blog posts mention restriction only where it affects the decision, in one neutral sentence tied to the route.

Do not add per-bot robots rules, `.md` mirrors, `Accept: text/markdown`, new schema types (DefinedTermSet, ItemList, HowTo), hreflang, a glossary, `aggregateRating`, fabricated authors or self-ranked "best" lists. They have no measured benefit, and several break Google policy or Rule 2.

Three guides merged into broader ones. `guideRedirects` in `next.config.ts` holds the permanent redirects, and `check:seo` reads the same list:

| From `/blog/...` | To `/blog/...` |
| --- | --- |
| `como-automatizar-whatsapp-institutos-de-idiomas` | `como-automatizar-whatsapp-academias-y-cursos` |
| `como-automatizar-whatsapp-proveedores-agro` | `como-automatizar-whatsapp-distribuidoras` |
| `como-automatizar-whatsapp-taller-mecanico` | `como-automatizar-whatsapp-servicios-tecnicos` |

The work that matters most happens off the site. See the [off-site and measurement plan](geo-offsite-plan.md).

Product claims were checked against the sibling repositories on 2026-09-10:

- `atende-dashboard/src/app/t/[slug]/conversations/conversations-workspace.tsx`: shared conversation history, manual responses and human-attention states.
- `atende-dashboard/src/app/t/[slug]/whatsapp/connection-manager.tsx`: QR connection.
- `atende-agent/src/infrastructure/features/faq/faq.feature.ts` and `lifecycle/lifecycle.feature.ts`: configured answers and human escalation.
- `atende-dashboard/src/lib/billing/plans.ts`: monthly agent-response limits and plans filtered by deployment configuration. Public pricing points to the actual enabled checkout plans rather than duplicating potentially unavailable prices.

Calendar reservations, reminders, live stock and CRM operations are built on request for each business. Since the 2026-11-23 redesign, the owner's `DESIGN_SYSTEM.md` bans disclaimers such as "Ejemplo ilustrativo" on commercial pages: examples keep naming the connection an action depends on ("Con la agenda conectada"), and blog posts keep their own labels. Do not add invented customer counts, testimonials, ratings, conversion uplifts, guaranteed availability, implementation deadlines or free-trial terms.

The existing Plan CRM and WhatsApp MCP pricing statements were rechecked against the current sibling repositories on 2026-10-28:

- `atende-subscription-service/src/database/migrations/0005_add_crm_plan.ts` defines the manual-only CRM plan with no agent responses or automation; its price remains a commercial configuration.
- `atende-subscription-service/src/subscriptions/domain/plan-entitlements.ts` enforces the CRM automation restriction and normalizes `whatsappMcp` to true across plans.
- `atende-dashboard/src/lib/public-mcp/server.ts` exposes authorized tools for existing WhatsApp conversations and connection status. Its message-sending tool requires the appropriate consent and returns a queued result, not delivery confirmation.

WhatsApp MCP access does not imply that any external CRM, inventory, booking or proactive workflow is included or already configured. The published integration limits still apply.

## Search implementation

- Public pages serve complete HTML with descriptive titles, descriptions, canonical URLs and social previews. Solution and rubro routes use `generateStaticParams`; the Markdown blog is prerendered and revalidated hourly. See [blog publishing and runtime](blog.md#isr-and-deployment).
- Organization, WebSite and SoftwareApplication entities share stable IDs across pages. `entityGraph` in `src/lib/structured-data.ts` builds them from the catalogs. The name is `Atende`, and `alternateName` is `atende.com.ar`, the only other name in real use. `sameAs` appears only when `site.sameAs` holds owner-confirmed profiles. Legal name, tax ID and founding date stay out until the owner supplies them. `featureList` comes from the public status table, with connected actions first and each labeled "A pedido". There is no `offers`, because prices live in the app.
- Commercial pages include WebPage metadata with `dateModified` from the page's `updated` date, visible breadcrumbs where applicable and Service entities on solution details. All schema dates carry the `-03:00` timezone.
- FAQ markup and the accessible HTML disclosures use the same content objects. This improves consistency; it does not promise a FAQ rich result or an AI citation.
- `src/content/pages.ts`, the solution and rubro catalogs and published Markdown feed the sitemap. Change dates reflect content changes, not every build. Legal dates remain tied to their documents.
- `/llms.txt` is generated from the same catalogs, so it cannot drift. It follows the [llmstxt.org](https://llmstxt.org/) format and states what works today. It is a hedge: no major engine has confirmed using it and Google Search says it does not.
- Robots permits public crawling and the metadata permits search snippets and large image previews. Unknown URLs retain a real 404 and noindex.
- The SVG source and generated PNG social card describe the same product positioning as the homepage.

The implementation follows [Google's AI features guidance](https://developers.google.com/search/docs/appearance/ai-features) and [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Google recommends crawlable, helpful content, internal links and structured data consistent with visible content. Special AI text files are not required for its AI search features. Search inclusion and ranking still depend on the search engines.

### IndexNow

IndexNow tells Bing, Copilot and the other participating engines that a URL changed. A submission reaches all participants. Google does not take part, and nothing suggests it helps ChatGPT. It is a manual step after a deploy, never part of the build:

```bash
# See what would be sent. This never contacts IndexNow.
npm run indexnow -- --dry-run --since 2026-11-06

# Submit, once the deploy is live and the dry run looks right.
npm run indexnow -- --since 2026-11-06
```

The script reads the live sitemap and sends one batch. `--since` keeps only URLs whose `lastmod` is on or after that date; use it every time, because the protocol asks for changed URLs only. Leave at least five minutes between updates to the same URL. `--sitemap <url-or-file>` reads another sitemap, which is useful with `--dry-run`.

The key is the file `public/<key>.txt`, which contains its own name and must be live before the first submission. To rotate it, replace the file and deploy; the script finds the key on its own. A 202 response means the key is still being validated; the script explains the other statuses.

## October 2026 Search Console iteration

The [full analysis and measurement plan](search-console-2026-10-28.md) covers all seven supplied CSVs. The daily series contains 10 clicks and 341 impressions from September 9 through October 26, 2026. Page rows sum to 433 impressions because they use URL aggregation. Visible queries account for only 2 clicks and 127 impressions; independent query and page exports cannot establish query-to-page attribution.

The changes target a clearer product definition on the homepage, commercial inquiry and quotation scope on `/servicios/ventas-whatsapp`, deeper distribution and Zenvia guides, focused updates to existing supporting articles, and two new guides for quotations and attention outside business hours. Existing article URLs stay stable. The home and sales service link to the relevant operational guides, and service modification dates follow actual content edits.

The editorial scope preserves the customer's connection choice (Meta's official API or QR), human review, and separately confirmed integrations. “24/7” describes an inquiry intent, not a service availability guarantee or round-the-clock human staffing. Search Console data provides prioritization hypotheses; it does not support invented traffic forecasts, sales attribution or a claim that zero-click pages have failed.

Before describing this iteration as live, record its deployed commit and verify the production routes, metadata, links and sitemap. Keep that evidence separate from local validation results. Sitemap submission and URL inspection also require access to the verified `atende.com.ar` Search Console property; checking a public sitemap is not the same as submitting it.

Google ended FAQ rich results on May 7, 2026, as recorded in its [documentation updates](https://developers.google.com/search/updates#may-2026). Visible FAQs remain useful, and any retained FAQ schema must match them. The empty search-appearance export does not establish a schema defect.

## Additional comparison guides

Three subsequent comparisons cover alternatives to Botmaker, Aivo and Callbell. They focus respectively on process execution, answer quality and shared team attention, with plural options, primary sources checked on October 28, 2026, and concrete evaluation scenarios. This is an editorial expansion; the supplied Search Console exports do not establish demand for those three brands. The original report remains a record of the earlier 42-article iteration.

The new articles link to related comparisons and operational guides, with contextual links from the existing Zenvia and respond.io articles. The footer links directly to `/blog/tema/alternativas` so visitors can find all eleven comparisons.

## November 2026: bot de WhatsApp

Four guides address distinct reader tasks rather than repeating the same query:

| Route | Reader task |
| --- | --- |
| `/blog/bot-de-whatsapp` | Understand bot types, scope and connection choices. |
| `/blog/como-crear-un-bot-de-whatsapp` | Prepare information, configure a first workflow and test exceptions. |
| `/blog/bot-de-whatsapp-gratis-o-pago` | Choose between basic app tools, a limited automation trial and paid usage. |
| `/blog/bot-de-whatsapp-con-ia-para-ventas` | Qualify sales inquiries and hand off with context and pending confirmations. |

The homepage targets the commercial product query, pricing addresses Atende's buying conditions, and the new `/blog/tema/bot-de-whatsapp` collection organizes the educational guides. Homepage features, contextual service/pricing links, the footer and existing implementation, cost, free-credits and human-handoff guides provide discovery paths. Existing article publication dates stay unchanged; their review dates reflect the added guidance and links.

Answer summaries, examples, comparison tables, FAQs, primary sources and clear product limits make each article useful to readers and interpretable by search and answer engines. The existing server-rendered content, canonical metadata, BlogPosting/collection data, RSS and sitemap derive from the same catalog. This is an implementation for discoverability; indexing, rankings and AI citations require observation after publication.

The free-versus-paid article complements `/blog/automatizar-whatsapp-gratis`: the former helps choose an approach, while the latter documents activation of the current welcome credits. Plan CRM remains manual-only. The QR route must not be described as WhatsApp Business Platform onboarding, and the API route gets no Atende-specific setup steps until they are confirmed. Features of the WhatsApp Business app and eligibility-dependent Meta offerings must be checked against current primary documentation before making comparisons.

Local release verification on 2026-11-04 passed `npm run verify`: 14 tests, TypeScript, 50-article validation, the standalone production build and the 74-page HTTP SEO audit. Browser review covered the homepage, pricing, service index, attention and sales solutions, blog index, new topic and four new articles at 320, 390 and 1440 pixels without document overflow. Article index navigation and native FAQ keyboard interaction passed. Ignored evidence is stored under `output/seo-bot-whatsapp/` and `output/playwright/`. Production confirmation is a separate check against the deployed commit and custom domain.

## Conversion flow and measurement

`/precios` server-renders the anonymous general catalog from the fixed app HTTPS gateway `/api/public/plans`, without credentials and with no caching. It accepts exactly the six public presentation fields, preserves the price label literally, and shows an honest empty/error state without static prices. Its “Ver planes de mi espacio” CTA keeps the fixed entry `https://app.atende.com.ar/planes`; that flow checks membership and shows the space's eligible catalog. The public link carries no tenant, plan, price or return URL, and viewing either catalog never starts checkout. Generic account links and service-owned welcome rewards are unchanged. Deploy and verify the public service and app gateway before publishing this page. The HTTP audit supplies a fake loopback catalog through the server-only `ATENDE_PUBLIC_PLANS_URL` override and verifies fresh SSR results, empty/error recovery, and absence of provider/tenant fields; no production API is used.

`/demo` asks only for the business name and priority task. System, approximate monthly inquiry volume and notes are optional under “Más datos (opcional)”. The visitor chooses WhatsApp or the quieter email fallback; valid details open a draft directly in that channel, where the visitor reviews and sends it. Preparing or opening a draft is **not** a submitted lead or a confirmed booking. No inquiry is stored or transmitted by the site. Direct contact links remain available without JavaScript, and a prepared-message fallback remains visible if the channel does not open.

One allowlisted source catalog preserves context into the demo form. The six rubro pages retain their `rubro` links; the three service pages use `desde` to preselect their existing task, which the visitor can change. Integrations and pricing pass only a known public page, leaving the task unanswered. The draft includes the catalogued page as a reference and keeps the visitor's chosen task. This is context supplied by a known link, not verified analytics attribution. Homepage demo links start neutral. Choosing an example sets the matching task for the nearby demo link. See [the funnel guide](funnel.md) for placements.

Unknown or inherited source keys and duplicate values are ignored. If `desde` is present, it takes precedence over legacy `rubro`; an invalid `desde` does not fall back to another source. Arbitrary task, company, notes, URLs and other query values never prefill the form or appear in the draft. Prefill is read in the browser so `/demo` stays statically rendered; analytics hooks receive only an allowlisted source key and bounded event parameters. A prepared draft remains an inquiry to review and send, not a submitted lead or a confirmed appointment.

The aggregate measurement client in `src/lib/metrics.ts` covers only `/`, `/precios` and `/demo`. It runs only on `https://www.atende.com.ar` and posts to the fixed app endpoint `https://app.atende.com.ar/api/public/metrics`. Each payload contains exactly `{ v: 1, page, metric }`; `page` is an enum, not the browser pathname. The allowed combinations are:

| Page | Metrics |
| --- | --- |
| `home` | `view`, `to_pricing`, `to_demo`, `to_signup`, `direct_whatsapp`, `direct_email` |
| `pricing` | `view`, `to_demo`, `to_plans`, `to_signup`, `direct_whatsapp`, `direct_email` |
| `demo` | `view`, `to_pricing`, `to_signup`, `demo_started`, `draft_whatsapp`, `draft_email`, `direct_whatsapp`, `direct_email`, `reopen_whatsapp`, `reopen_email` |

A `view` records one visible page activation: initial load, navigation to a different pathname or restoration from the browser's back-forward cache. Rerenders, query/hash changes and hiding/showing the same tab do not add views. Server rendering and prefetching do not count. `demo_started` records the first change to a required field once per activation; a valid submit also ensures that stage is recorded when browser autofill produced no change event. Prefill alone does not count. Each valid submit records one `draft_<channel>`; direct contact and reopening an existing draft are separate actions. `to_signup` measures explicit “Crear mi espacio” links, not “Entrar”.

The payload includes no form values, full URLs, search parameters, referrer, free-form placement or visitor identifiers. The client uses no cookies or browser storage, omits credentials and referrer, and neither waits for delivery nor retries. A request failure never blocks navigation or opening the contact channel. This describes the measurement payload and client; it does not assert that hosting or security infrastructure keeps no access logs or IP addresses.

The implemented app collector validates exactly the fields and page/metric combinations above and atomically increments daily counts using the server-derived `America/Argentina/Cordoba` date. The platform-admin-only `/admin/metrics` report offers 7/28-day windows and CSV export of the same aggregates. Its `firstRecordedDay` comes from the earliest committed aggregate, not the migration date; today is partial, and empty reports remain distinct from unavailable storage. Local verification covers concurrent increments and persistence across fresh database connections and app restarts.

**Publication gate:** before publishing this client or its privacy description, verify the deployed collector revision and confirm the versioned schema through the fixed metrics maintenance workflow. Apply the reviewed migration explicitly if required, then require a successful schema check. Keep deployment evidence separate from local validation, and do not insert test visits into production. The implemented code does not establish that collection is active or that historical data exists.

These are recorded views and actions, not people, sessions, messages received, qualified leads or sales. Repeated actions can count again; JavaScript-disabled visits, blockers, network failures and reception limits can omit events. Do not sum form stages or call their ratios a conversion rate for people. There is no measurement of other site pages, no history before collection starts and no claimed increase in leads. Actual inquiries and sales remain facts to verify in their receiving systems.

The existing `atende:conversion` browser hooks remain independent and forward to `window.dataLayer` only if an integration already supplies it:

| Event | Meaning | Fields |
| --- | --- | --- |
| `atende_cta_click` | Visitor chooses a demo, app, WhatsApp or email action | `page`, `destination`, `placement` |
| `atende_demo_prepared` | Valid form details produce a draft for review in WhatsApp or email | `page`, `placement` |

These legacy hooks make no network requests and set no cookies or browser storage. See [the GA4 funnel guide](funnel.md) for the separate, consent-based event stream. The aggregate client consumes neither those events nor `dataLayer`, so the two legacy hooks emitted by a valid submit do not produce a second durable draft count. Do not connect both paths to the same counters.

## Verification and ongoing operation

Run `npm run verify` to execute unit tests, TypeScript, the claims check, the production build and the HTTP audit. `npm run check:seo` starts the built standalone server and checks every public page, including the Markdown catalog, for canonical and social metadata, sitemap completeness, visible schema content, internal links and fragments, crawl rules and sales CTAs. It also verifies ISR, RSS, `llms.txt`, redirects, the IndexNow key file and real 404 responses. `npm run check:claims` fails on claims the product cannot back; [blog publishing](blog.md#banned-claims) explains its rules and exceptions.

For browser checks, run the production server with `npm start` and verify desktop, mobile and tablet navigation; native required-field validation with only business and task completed; optional context disclosure; rubro task prefill and editing; both outbound drafts; the prepared-message fallback; FAQ disclosures; and the no-JavaScript contact fallback. Browser and Lighthouse artifacts belong in ignored `output/playwright/`.

After deployment, check the live sitemap and new routes, submit `https://www.atende.com.ar/sitemap.xml` in the site's verified Search Console property, and run [IndexNow](#indexnow). No Search Console credentials or analytics property are present in this repository. Monitor indexing, query relevance, demo inquiries and qualified opportunities over time, following the [measurement plan](geo-offsite-plan.md#medición). Keep catalog price labels and limits in Subscription Service; do not duplicate them in site content.
