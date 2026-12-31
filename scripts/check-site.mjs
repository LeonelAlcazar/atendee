import assert from 'node:assert/strict';
import { readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { createServer as createHttpServer, get as httpGet } from 'node:http';
import { once } from 'node:events';
import { loadPosts, parsePost } from '../src/lib/blog-content.ts';
import { toSchemaDate } from '../src/lib/dates.ts';
import { toolCards } from '../src/content/tools.ts';
import { pages, legalPages } from '../src/content/pages.ts';
import { rubros } from '../src/content/rubros.ts';
import { servicios } from '../src/content/servicios.ts';
import { actionStatus } from '../src/content/status.ts';
import { site } from '../src/content/site.ts';
import {
  blogTopics,
  editorialPage,
  rubroByTopic,
} from '../src/content/blog-topics.ts';
import { guideRedirects } from '../next.config.ts';
import { buildDemoLink, buildLeadMessage, demoFormId, demoHrefForPath, demoTasks, getDemoContext } from '../src/lib/leads.ts';
import { linkMetric } from '../src/lib/metrics.ts';
import { guideIntro, guideQuestion } from '../src/content/blog-sales.ts';
import { nextStepPath } from '../src/lib/blog-closing.ts';
import { catalogSentence } from '../src/lib/pricing-copy.ts';
import {
  buildSignupLink,
  pageRef,
  refPattern,
  signupRef,
} from '../src/lib/signup.ts';
import { buildWaLink, waRef } from '../src/lib/wa.ts';
import { load } from 'cheerio';

// Start the actual production runtime on an available local port and audit HTTP HTML.
const reservation = createServer();
reservation.listen(0, '127.0.0.1');
await once(reservation, 'listening');
const port = reservation.address().port;
await new Promise((resolve, reject) =>
  reservation.close((error) => (error ? reject(error) : resolve())),
);
const root = new URL('../', import.meta.url);
const base = `http://127.0.0.1:${port}`;
let catalogStatus = 200;
let catalogData = [
  {
    name: 'Plan público de prueba',
    priceLabel: 'Importe de prueba no numérico',
    bestFor: 'Negocio de prueba',
    monthlyAgentResponseLimit: 1234,
    automationAllowed: true,
    recommended: true,
  },
  {
    name: 'Plan manual de prueba',
    priceLabel: 'Precio manual de prueba',
    bestFor: null,
    monthlyAgentResponseLimit: 0,
    automationAllowed: false,
    recommended: false,
  },
  {
    name: 'Plan sin cupo de prueba',
    priceLabel: 'Precio sin cupo de prueba',
    bestFor: null,
    monthlyAgentResponseLimit: 0,
    automationAllowed: true,
    recommended: false,
  },
];
const catalogRequests = [];
const catalog = createHttpServer((request, response) => {
  catalogRequests.push({ path: request.url, headers: request.headers });
  response.writeHead(catalogStatus, {
    'content-type': 'application/json',
    'cache-control': 'no-store',
  });
  response.end(JSON.stringify(catalogData));
});
catalog.listen(0, '127.0.0.1');
await once(catalog, 'listening');
// The /precios regenerations below write to the standalone runtime's cache.
// Keep the build's copy and put it back afterwards, so `npm start` serves the
// page the build produced.
const standaloneApp = new URL('.next/standalone/.next/server/app/', root);
const fetchCache = new URL('.next/standalone/.next/cache/fetch-cache/', root);
const pricedPosts = loadPosts().filter((post) => post.showPlanPrices);
const pricingFiles = ['precios', ...pricedPosts.map(({ slug }) => `blog/${slug}`)].flatMap(
  (path) => ['html', 'meta', 'rsc'].map((extension) => `${path}.${extension}`),
);
const pricingSnapshot = await Promise.all(
  pricingFiles.map((file) => readFile(new URL(file, standaloneApp)).catch(() => null)),
);
const fetchCacheBefore = new Map(
  await Promise.all(
    (await readdir(fetchCache).catch(() => [])).map(async (file) => [
      file,
      await readFile(new URL(file, fetchCache)).catch(() => null),
    ]),
  ),
);
const restoreRuntimeCache = async () => {
  await Promise.all(
    pricingFiles.map((file, index) =>
      pricingSnapshot[index]
        ? writeFile(new URL(file, standaloneApp), pricingSnapshot[index])
        : rm(new URL(file, standaloneApp), { force: true }),
    ),
  );
  for (const file of await readdir(fetchCache).catch(() => [])) {
    const saved = fetchCacheBefore.get(file);
    if (saved) await writeFile(new URL(file, fetchCache), saved);
    else await rm(new URL(file, fetchCache), { force: true, recursive: true });
  }
};
const child = spawn(process.execPath, ['.next/standalone/server.js'], {
  cwd: root,
  env: {
    ...process.env,
    PORT: String(port),
    HOSTNAME: '127.0.0.1',
    ATENDE_PUBLIC_PLANS_URL: `http://127.0.0.1:${catalog.address().port}/api/public/plans`,
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let serverOutput = '';
child.stdout.on('data', (chunk) => {
  serverOutput = (serverOutput + chunk).slice(-8000);
});
child.stderr.on('data', (chunk) => {
  serverOutput = (serverOutput + chunk).slice(-8000);
});
child.on('error', (error) => {
  serverOutput += error.message;
});
try {
  let ready = false;
  for (let attempt = 0; attempt < 200; attempt++) {
    if (child.exitCode !== null)
      throw new Error(`Production server exited: ${serverOutput}`);
    try {
      if ((await fetch(base + '/robots.txt')).ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  assert.ok(ready, `Production server did not start: ${serverOutput}`);

  const origin = 'https://www.atende.com.ar';
  const prerender = JSON.parse(
    await readFile(new URL('.next/prerender-manifest.json', root), 'utf8'),
  );
  const read = async (path) => {
    const response = await fetch(`${base}/${path.replace(/^\//, '')}`);
    assert.equal(response.status, 200, `${path}: expected HTTP 200`);
    return response.text();
  };
  const posts = loadPosts();
  const rubroPaths = rubros.map((rubro) => `/casos-de-uso/${rubro.slug}`);
  assert.deepEqual(
    rubros.map((rubro) => rubro.slug).sort(),
    [
      'clinicas-y-consultorios',
      'comercios-y-distribuidoras',
      'concesionarias-e-inmobiliarias',
      'peluquerias-y-estetica',
      'restaurantes-y-hoteles',
      'servicios-profesionales',
    ],
    'The six rubros must be published',
  );
  const expectedPaths = [
    ...Object.values(pages).map((page) => page.path),
    ...servicios.map((service) => `/servicios/${service.slug}`),
    ...rubroPaths,
    ...legalPages.map((page) => page.path),
    '/blog',
    editorialPage.path,
    ...blogTopics
      .filter((topic) => posts.some((post) => post.category === topic.slug))
      .map((topic) => `/blog/tema/${topic.slug}`),
    ...posts.map((post) => `/blog/${post.slug}`),
  ];
  const sitemap = load(await read('sitemap.xml'), { xml: true });
  const urls = sitemap('url > loc')
    .map((_, el) => sitemap(el).text())
    .get();
  assert.equal(
    new Set(urls).size,
    urls.length,
    'Sitemap contains duplicate URLs',
  );
  assert.deepEqual(
    [...urls].sort(),
    expectedPaths.map((path) => (path === '/' ? origin : origin + path)).sort(),
    'Sitemap must cover every public page and every published Markdown post',
  );
  for (const path of [
    '/que-es-atende',
    '/integraciones',
    '/preguntas-frecuentes',
    '/nosotros',
    ...rubroPaths,
  ])
    assert.ok(urls.includes(origin + path), `${path}: missing from sitemap`);
  const commercialDates = new Map([
    ...Object.values(pages).map((page) => [page.path, page.updated]),
    ...servicios.map((service) => [
      `/servicios/${service.slug}`,
      service.updated,
    ]),
    ...rubros.map((rubro) => [`/casos-de-uso/${rubro.slug}`, rubro.updated]),
  ]);
  for (const entry of sitemap('url').toArray()) {
    const path = new URL(sitemap(entry).find('loc').text()).pathname;
    if (!commercialDates.has(path)) continue;
    assert.equal(
      sitemap(entry).find('lastmod').text().slice(0, 10),
      commercialDates.get(path),
      `${path}: sitemap date must reflect this page's content update`,
    );
  }
  const appOrigin = 'https://app.atende.com.ar';
  const titles = new Set();
  const descriptions = new Set();
  const documents = new Map();
  const normalize = (text) => text.replace(/\s+/g, ' ').trim();

  for (const url of urls) {
    const parsed = new URL(url);
    assert.equal(parsed.origin, origin, `Wrong sitemap origin: ${url}`);
    assert.equal(
      parsed.search + parsed.hash,
      '',
      `Noncanonical sitemap URL: ${url}`,
    );
    const $ = load(await read(parsed.pathname));
    documents.set(parsed.pathname, $);
    assert.equal($('html').attr('lang'), 'es-AR', `${url}: language`);
    assert.equal($('main').length, 1, `${url}: main landmark`);
    assert.equal($('h1').length, 1, `${url}: must have exactly one H1`);
    assert.equal($('link[rel="canonical"]').length, 1, `${url}: one canonical`);
    assert.equal(
      $('link[rel="canonical"]').attr('href'),
      url,
      `${url}: canonical`,
    );
    const title = $('title').text();
    const description = $('meta[name="description"]').attr('content');
    assert.ok(
      title.length > 15 && title.length < 80,
      `${url}: descriptive title`,
    );
    assert.ok(
      description?.length > 60 && description.length < 190,
      `${url}: description`,
    );
    assert.ok(!titles.has(title), `${url}: duplicate title`);
    assert.ok(!descriptions.has(description), `${url}: duplicate description`);
    titles.add(title);
    descriptions.add(description);
    assert.ok(
      !$('meta[name="robots"]')
        .toArray()
        .some((el) => /noindex|nosnippet/.test($(el).attr('content'))),
      `${url}: index/snippet blocked`,
    );
    assert.equal(
      $('meta[property="og:url"]').attr('content'),
      url,
      `${url}: OG URL`,
    );
    assert.equal(
      $('meta[property="og:title"]').attr('content'),
      title,
      `${url}: social title`,
    );
    assert.equal(
      $('meta[name="twitter:card"]').attr('content'),
      'summary_large_image',
    );
    const socialImage = $('meta[property="og:image"]').attr('content');
    assert.equal(new URL(socialImage).origin, origin);
    assert.ok(
      (await fetch(base + new URL(socialImage).pathname)).status === 200,
    );
    assert.ok(
      $('meta[property="og:image:alt"]').attr('content'),
      `${url}: OG image alt`,
    );
    const graphs = $('script[type="application/ld+json"]')
      .map((_, el) => JSON.parse($(el).text())['@graph'])
      .get();
    const nodes = [];
    const collectNodes = (value) => {
      if (Array.isArray(value)) value.forEach(collectNodes);
      else if (value && typeof value === 'object') {
        nodes.push(value);
        Object.values(value).forEach(collectNodes);
      }
    };
    collectNodes(graphs);
    const identified = nodes.filter((node) => node['@id']);
    const defined = identified.filter((node) => Object.keys(node).length > 1);
    for (const { '@id': id } of identified) {
      assert.ok(
        defined.some((node) => node['@id'] === id),
        `${url}: dangling ${id}`,
      );
      const urls = defined
        .filter((node) => node['@id'] === id && node.url)
        .map((node) => node.url);
      assert.ok(new Set(urls).size <= 1, `${url}: conflicting urls for ${id}`);
    }
    assert.ok(
      graphs.some((node) => node['@type'] === 'Organization'),
      `${url}: organization`,
    );
    assert.ok(
      graphs.some((node) => node['@type'] === 'WebSite'),
      `${url}: website`,
    );
    const organization = graphs.find((node) => node['@type'] === 'Organization');
    assert.equal(organization.name, 'Atende', `${url}: organization name`);
    for (const key of ['legalName', 'taxID', 'foundingDate'])
      assert.ok(!(key in organization), `${url}: unconfirmed ${key}`);
    assert.ok(
      !('sameAs' in organization) || organization.sameAs.length,
      `${url}: empty sameAs`,
    );
    const software = graphs.find(
      (node) => node['@type'] === 'SoftwareApplication',
    );
    assert.ok(software && !('offers' in software), `${url}: software offers`);
    const visible = $.root().clone();
    visible.find('script, style, noscript').remove();
    const visibleText = normalize(visible.text());
    for (const node of graphs) {
      assert.ok(
        !node.aggregateRating && !node.review,
        `${url}: unverified review markup`,
      );
      if (node['@type'] === 'FAQPage') {
        for (const item of node.mainEntity) {
          assert.ok(
            visibleText.includes(normalize(item.name)),
            `${url}: invisible FAQ question`,
          );
          assert.ok(
            visibleText.includes(normalize(item.acceptedAnswer.text)),
            `${url}: invisible FAQ answer`,
          );
        }
        assert.equal(
          // The template editor also uses a native disclosure.
          $('details').not('[aria-label="Mensajes para copiar"] details').length,
          node.mainEntity.length,
          `${url}: FAQ/schema drift`,
        );
      }
      if (node['@type'] === 'BreadcrumbList') {
        const visibleCrumbs = $('[aria-label="Ruta de navegación"]').text();
        for (const item of node.itemListElement)
          assert.ok(
            visibleCrumbs.includes(item.name),
            `${url}: breadcrumb mismatch`,
          );
      }
      if (node['@type'] === 'Service')
        assert.ok(
          visibleText.includes(normalize(node.description)),
          `${url}: invisible service description`,
        );
    }
    if (
      !parsed.pathname.includes('privacidad') &&
      !parsed.pathname.includes('terminos')
    ) {
      assert.ok(
        graphs.some((node) => node['@type'] === 'WebPage' && node.url === url),
        `${url}: page entity`,
      );
      const pageDate = commercialDates.get(parsed.pathname);
      if (pageDate)
        assert.equal(
          graphs.find((node) => node['@type'] === 'WebPage').dateModified,
          toSchemaDate(pageDate),
          `${url}: WebPage dateModified`,
        );
      assert.ok(
        $('a[href="/demo"], a[href^="https://wa.me/"]').length,
        `${url}: missing sales CTA`,
      );
    }
    for (const placement of ['header-demo', 'footer-demo', 'mobile-header-demo']) {
      if (parsed.pathname === '/demo' && placement === 'mobile-header-demo') continue;
      assert.equal($(`a[data-cta="${placement}"]`).attr('href'), demoHrefForPath(parsed.pathname),
        `${url}: ${placement} preserves the page context`);
    }
    const ids = $('[id]')
      .map((_, el) => $(el).attr('id'))
      .get();
    assert.equal(new Set(ids).size, ids.length, `${url}: duplicate element id`);
    // Every team WhatsApp prefill outside an article body names its source.
    for (const anchor of $(`a[href^="https://wa.me/${site.whatsapp.number}?text="]`).toArray()) {
      if ($(anchor).closest('.blog-prose').length) continue;
      const text = new URL($(anchor).attr('href')).searchParams.get('text');
      assert.match(text, /\(Ref: [^)]+\)$/, `${url}: WhatsApp prefill without a source reference`);
    }
    // Sign-up links open the app's sign-up door with a ref; "Entrar" stays
    // the bare app root.
    for (const anchor of $('a[href^="https://app.atende.com.ar"]').toArray()) {
      const href = $(anchor).attr('href');
      const label = normalize($(anchor).text());
      const target = new URL(href);
      if (/^Entrar\b/.test(label))
        assert.equal(href, appOrigin, `${url}: "${label}" must open the app root`);
      if (/^(Crear mi espacio|Empezá en la app)$/.test(label))
        assert.equal(target.pathname, '/empezar', `${url}: "${label}" must open the sign-up door`);
      if (target.pathname === '/empezar') {
        assert.deepEqual([...target.searchParams.keys()], ['ref'], `${url}: sign-up link query`);
        assert.match(target.searchParams.get('ref'), refPattern, `${url}: sign-up ref`);
      }
    }
    assert.equal(
      $('a[data-cta="footer-signup"]').attr('href'),
      buildSignupLink(signupRef(pageRef(parsed.pathname), 'footer')),
      `${url}: footer account creation must open the sign-up door with its page`,
    );
  }

  const alias = await new Promise((resolve, reject) => {
    httpGet(base + '/blog/bot-de-whatsapp?via=link', {
      headers: { host: 'atende-nine.vercel.app' },
    }, response => {
      response.resume();
      resolve(response);
    }).on('error', reject);
  });
  assert.equal(alias.statusCode, 308, 'Old production alias must redirect permanently');
  assert.equal(alias.headers.location, origin + '/blog/bot-de-whatsapp?via=link');
  const downloads = new Set();
  const linkedPages = new Set(['/']);
  for (const [path, $] of documents) {
    for (const anchor of $('a[href]').toArray()) {
      const href = $(anchor).attr('href');
      const target = new URL(href, `${origin}${path}`);
      if (target.origin !== origin) continue;
      assert.ok(
        !/\.html$/.test(target.pathname),
        `${path}: internal link uses .html`,
      );
      if (target.pathname === '/blog/feed.xml') continue;
      if (/^\/plantillas\/[a-z0-9-]+\.csv$/.test(target.pathname)) {
        if (!downloads.has(target.pathname)) {
          const file = await fetch(base + target.pathname, { redirect: 'manual' });
          assert.equal(file.status, 200, href);
          assert.match(file.headers.get('content-type') ?? '', /^text\/csv/i, href);
          assert.match(file.headers.get('content-disposition') ?? '', /^attachment/i, href);
          assert.equal(await file.text(), await readFile('public' + target.pathname, 'utf8'), href);
          downloads.add(target.pathname);
        }
        continue;
      }
      const destination = documents.get(target.pathname);
      assert.ok(destination, `${path}: broken internal link ${href}`);
      linkedPages.add(target.pathname);
      if (target.hash)
        assert.ok(
          destination('[id]')
            .toArray()
            .some(
              (el) =>
                destination(el).attr('id') ===
                decodeURIComponent(target.hash.slice(1)),
            ),
          `${path}: missing anchor ${href}`,
        );
    }
  }
  for (const file of await readdir('public/plantillas'))
    if (file.endsWith('.csv')) assert.ok(downloads.has('/plantillas/' + file), 'Unlinked template: ' + file);
  for (const path of documents.keys())
    assert.ok(linkedPages.has(path), `Orphan page: ${path}`);

  for (const rubro of rubros) {
    const path = `/casos-de-uso/${rubro.slug}`;
    const $ = documents.get(path);
    assert.ok(!/^c[oó]mo\b/i.test($('title').text()), `${path}: title is a guide`);
    assert.equal(
      $(`a[href="/demo?rubro=${encodeURIComponent(rubro.slug)}"]`, 'main').length,
      2,
      `${path}: both demo CTAs preserve the rubro context`,
    );
    assert.ok(
      $('a[href^="/blog/"]', 'main').length,
      `${path}: must link to its guides`,
    );
  }

  for (const { path, source, count } of [
    ...servicios.map((service) => ({
      path: `/servicios/${service.slug}`,
      source: service.slug,
      count: 2,
    })),
    { path: '/integraciones', source: 'integraciones', count: 3 },
    // The calm fallback (no catalog yet) adds one demo link of its own.
    {
      path: '/precios',
      source: 'precios',
      count: documents.get('/precios')('[data-plans-fallback]').length ? 2 : 1,
    },
  ]) {
    const $ = documents.get(path);
    assert.equal(
      $(`a[href="/demo?desde=${encodeURIComponent(source)}"]`, 'main').length,
      count,
      `${path}: demo CTAs preserve the known source`,
    );
  }
  const home = documents.get('/');
  const toolsDirectory = documents.get(pages.tools.path);
  const directoryEntries = toolsDirectory('main nav a[href^="/"]');
  assert.equal(directoryEntries.length, toolCards.length, 'One link per tool');
  const directoryList = toolsDirectory('script[type="application/ld+json"]')
    .map((_, el) => JSON.parse(toolsDirectory(el).text())['@graph']).get()
    .find(node => node['@type'] === 'ItemList');
  assert.deepEqual(directoryList.itemListElement.map(item => item.url),
    directoryEntries.map((_, el) => origin + toolsDirectory(el).attr('href')).get(), 'Visible directory order matches schema');
  for (const { id: tool } of toolCards) {
    const path = pages[tool].path;
    const page = documents.get(path);
    assert.equal(toolsDirectory(`main nav a[href="${path}"]`).length, 1, `${path}: tool directory`);
    assert.equal(page(`main a[href="${pages.tools.path}"]`).length, 1, `${path}: back to tools`);
    assert.equal(page('main [data-tool-offer]').length, 0, `${path}: sales follow use`);
    assert.equal(page('main [data-consent-slot]').length, 1, `${path}: inline consent slot`);
    assert.equal(page('main [data-clarity-mask="true"]').length, 1, `${path}: mask inputs`);
    if (tool !== 'linkGenerator') {
      const form = page(`main [data-tool="${tool}"] form`);
      assert.equal(form.find('button[type="submit"]').length, 1, `${path}: primary action`);
      assert.ok(form.find('input,textarea').length, `${path}: inputs in initial HTML`);
    }
    const app = page('script[type="application/ld+json"]')
      .map((_, el) => JSON.parse(page(el).text())['@graph']).get()
      .find(node => node['@type'] === 'WebApplication');
    assert.equal(app?.url, origin + path);
    assert.equal(app.isAccessibleForFree, true);
  }
  for (const [path, marker] of [['/mis-enlaces', 'data-bio-viewer'], ['/mi-pedido', 'data-order-viewer']]) {
    const viewer = load(await read(path));
    assert.match(viewer('meta[name="robots"]').attr('content'), /noindex, ?nofollow/);
    assert.equal(viewer('meta[name="referrer"]').attr('content'), 'no-referrer');
    assert.equal(viewer('main [' + marker + ']').length, 1);
    assert.equal(viewer('header, footer, [data-cta], script[src*="googletagmanager"], iframe').length, 0);
    assert.ok(!documents.has(path));
  }
  const generator = documents.get(pages.linkGenerator.path);
  assert.equal(generator('main #generador input[type="tel"]').length, 1);
  assert.equal(generator('main #generador textarea').length, 1);
  assert.equal(generator('main [data-consent-slot]').length, 1);
  assert.equal(generator('main #generador button:disabled').first().text().trim(), 'Copiar link');
  assert.equal(generator('main [data-cta^="generador-"]').length, 0, 'Pitch waits for the copy action');

  const pricingPlansHref = (page) => page('a[data-cta="pricing-plans"]').attr('href');
  assert.equal(
    pricingPlansHref(documents.get('/precios')),
    `${appOrigin}/planes`,
    'Pricing must preserve the fixed app-owned plan entry without plan or return parameters',
  );
  const quoteLink = documents.get('/precios')('a[data-cta="pricing-demo"]').attr('href');
  assert.equal(quoteLink, `/demo?desde=precios#${demoFormId}`, 'Connection quote opens the demo form');
  const quoteUrl = new URL(quoteLink, origin);
  assert.equal(linkMetric('pricing', quoteUrl.href, 'pricing-demo'), 'to_demo');
  const quoteDemo = load(await read(`${quoteUrl.pathname}${quoteUrl.search}`));
  assert.equal(quoteDemo(`${quoteUrl.hash} form input[name="company"]`).length, 1);
  const quoteContext = getDemoContext(quoteUrl.searchParams);
  assert.deepEqual(quoteContext, { source: 'precios', path: '/precios' });
  assert.match(
    buildLeadMessage({ company: 'Negocio de prueba', task: demoTasks[0], source: quoteContext.source }),
    /^Referencia: atende\.com\.ar\/precios$/m,
  );
  const demo = documents.get('/demo');
  const demoHero = demo('main > section').first();
  assert.equal(demoHero.find(`#${demoFormId} form button[type="submit"][value="whatsapp"]`).length, 1,
    '/demo: the tailored demo form is in the first section');
  assert.equal(demoHero.find('a[data-cta^="demo-assistant-"]').length, 0, '/demo: assistant stays secondary');
  assert.equal(demoHero.find(`#${demoFormId} > [data-consent-slot]:last-child`).length, 1,
    '/demo: the first cookie notice follows the form and its direct contact links');
  const exampleLinks = demoHero.find('[data-cta="demo-form-link"]');
  assert.equal(exampleLinks.length, rubros.length, '/demo: every industry can fill the task');
  const formLink = `#${demoFormId}`;
  for (const link of exampleLinks.toArray())
    assert.equal(demo(link).attr('href'), formLink, '/demo: example links stay on the form');
  const adLanding = `${origin}/demo?rubro=comercios-y-distribuidoras&utm_source=google&utm_medium=cpc`;
  assert.equal(linkMetric('demo', new URL(formLink, adLanding).href), null, '/demo: scroll is not a metric');
  const assistantLink = demo('a[data-cta="demo-assistant-info"]');
  assert.equal(assistantLink.attr('data-cta'), 'demo-assistant-info', '/demo: assistant stays secondary');
  assert.equal(new URL(assistantLink.attr('href')).pathname, `/${site.onboardingWhatsApp}`);
  assert.equal(linkMetric('demo', assistantLink.attr('href'), 'demo-assistant-info'), 'direct_whatsapp');
  assert.equal(
    new URL(demo(`#${demoFormId} a[data-cta="demo-direct-whatsapp"]`).attr('href')).pathname,
    `/${site.whatsapp.number}`,
    '/demo: the direct team link is still in the form section',
  );

  // /precios is ISR: regenerated every 10 minutes from the last good catalog
  // (unstable_cache keeps the stale entry when a refresh fails). It never
  // renders an error. The build-time page holds the live catalog or, without
  // one, the calm fallback that sends people to the demo.
  assert.equal(
    prerender.routes['/precios']?.initialRevalidateSeconds,
    600,
    '/precios: must be static with a 10-minute revalidation',
  );
  const builtPricing = documents.get('/precios');
  assert.ok(
    !builtPricing('main').text().includes('No pudimos cargar los planes'),
    '/precios: no error state',
  );
  assert.ok(
    builtPricing('[data-public-plan]').length ||
      builtPricing('[data-plans-fallback] a[href="/demo?desde=precios"]').length,
    '/precios: plans or the calm fallback to the demo',
  );
  // An on-demand regeneration re-reads the fixture catalog right away.
  const regeneratePricing = async (path = '/precios') => {
    const response = await fetch(base + path, {
      headers: { 'x-prerender-revalidate': prerender.preview.previewModeId },
    });
    assert.equal(response.status, 200, `${path}: regeneration`);
    assert.equal(response.headers.get('x-nextjs-cache'), 'REVALIDATED');
    await response.arrayBuffer();
    return load(await read(path));
  };
  const pricingText = (page) => normalize(page('main').text());
  const pricing = await regeneratePricing();
  const cards = pricing('[data-public-plan]');
  assert.equal(
    cards.length,
    3,
    'Public plans must render in the initial HTTP HTML',
  );
  assert.deepEqual(
    cards.map((_, card) => pricing(card).find('h3').text()).get(),
    catalogData.map((plan) => plan.name),
  );
  for (const plan of catalogData)
    assert.ok(pricing('main').text().includes(plan.priceLabel));
  assert.equal(
    cards.find('a, button, form').length,
    0,
    'Public plan cards are read-only',
  );
  assert.ok(
    cards.text().includes('Hasta 1.234 respuestas del asistente por mes.'),
  );
  assert.ok(cards.text().includes('Atención manual, sin asistente.'));
  assert.ok(cards.text().includes('Sin respuestas mensuales incluidas.'));
  assert.equal(
    cards.filter((_, card) => pricing(card).text().includes('Recomendado'))
      .length,
    1,
  );
  assert.equal(
    pricing('a[data-cta="pricing-plans"]').text().trim(),
    'Ver planes de mi espacio',
  );
  // The opening under the H1 comes from the catalog only.
  const opening = catalogSentence(catalogData, '2026-01-01').replace(
    / Precios publicados al .*$/,
    '',
  );
  assert.ok(
    normalize(pricing('h1').parent().text()).includes(opening),
    '/precios: opening sentence built from the catalog',
  );
  assert.match(
    normalize(pricing('h1').parent().text()),
    /Precios publicados al \d{1,2} de [a-z]+ de \d{4}\./,
    '/precios: catalog date',
  );
  for (const post of pricedPosts) {
    const path = `/blog/${post.slug}`;
    const article = await regeneratePricing(path);
    const paragraphs = article('.blog-prose > p');
    assert.equal(normalize(paragraphs.eq(0).text()), normalize(load(post.html)('p').first().text()));
    assert.ok(normalize(paragraphs.eq(1).text()).startsWith(opening), `${path}: live plans after the opening`);
    assert.match(normalize(paragraphs.eq(1).text()), /Precios publicados al \d{1,2} de [a-z]+ de \d{4}\./);
  }
  // The page's own copy (the FAQ answers live in src/content/pricing.ts).
  const pricingOwnCopy = pricing('main').clone();
  pricingOwnCopy.find('#faq, script').remove();
  assert.ok(
    !/cr[eé]ditos de bienvenida/i.test(normalize(pricingOwnCopy.text())),
    '/precios: free credits are gone',
  );
  assert.ok(
    pricingText(pricing).includes('Probá tu asistente gratis antes de elegir un plan'),
    '/precios: the free path is the test chat',
  );

  catalogData = [
    {
      ...catalogData[0],
      name: 'Plan actualizado de prueba',
      priceLabel: 'Importe actualizado de prueba <em> & $100',
      monthlyAgentResponseLimit: 567,
    },
  ];
  const refreshedPricing = await regeneratePricing();
  assert.equal(refreshedPricing('[data-public-plan]').length, 1);
  assert.ok(
    refreshedPricing('[data-public-plan]')
      .text()
      .includes('Importe actualizado de prueba'),
  );
  assert.ok(
    refreshedPricing('[data-public-plan]')
      .text()
      .includes('Hasta 567 respuestas'),
  );
  assert.ok(
    !refreshedPricing('main').text().includes('Importe de prueba no numérico'),
  );
  for (const post of pricedPosts) {
    const article = await regeneratePricing(`/blog/${post.slug}`);
    const priceParagraph = article('.blog-prose > p').eq(1);
    assert.ok(priceParagraph.text().includes(catalogData[0].priceLabel));
    assert.equal(priceParagraph.find('em').length, 0, `${post.slug}: render price labels as text`);
  }
  // No plans published, catalog down, or an invalid catalog with no good
  // one before it (an on-demand regeneration skips the data cache): the
  // same calm fallback, with no upstream text.
  const fallbackStates = [
    { status: 200, data: [], label: 'empty catalog' },
    { status: 503, data: [{ name: 'UPSTREAM_PRIVATE_CANARY' }], label: 'unavailable catalog' },
    {
      status: 200,
      data: [
        {
          name: 'PRIVATE_PLAN_CANARY',
          priceLabel: 'PRIVATE_PRICE_CANARY',
          bestFor: null,
          monthlyAgentResponseLimit: 1,
          automationAllowed: true,
          recommended: false,
          tenantId: 'PRIVATE_TENANT_CANARY',
        },
      ],
      label: 'invalid catalog',
    },
  ];
  for (const state of fallbackStates) {
    catalogStatus = state.status;
    catalogData = state.data;
    const page = await regeneratePricing();
    const text = pricingText(page);
    assert.equal(page('[data-public-plan]').length, 0, `/precios ${state.label}: no cards`);
    assert.equal(
      page('[data-plans-fallback] a[href="/demo?desde=precios"]').length,
      1,
      `/precios ${state.label}: calm fallback to the demo`,
    );
    assert.ok(!text.includes('No pudimos cargar los planes'), `/precios ${state.label}: no error`);
    for (const canary of ['CANARY', 'Importe actualizado de prueba'])
      assert.ok(!text.includes(canary), `/precios ${state.label}: leaked ${canary}`);
    assert.equal(pricingPlansHref(page), `${appOrigin}/planes`);
    for (const post of pricedPosts) {
      const path = `/blog/${post.slug}`;
      const article = await regeneratePricing(path);
      assert.equal(article('.blog-prose').html()?.trim(), load(post.html)('body').html()?.trim(), `${path} ${state.label}: retain only the article`);
    }
  }
  catalogStatus = 200;
  assert.ok(
    catalogRequests.length >= 5,
    'Each regeneration must read the catalog again',
  );
  for (const request of catalogRequests) {
    assert.equal(request.path, '/api/public/plans');
    assert.equal(request.headers.authorization, undefined);
    assert.equal(request.headers.cookie, undefined);
    assert.equal(request.headers['x-tenant-id'], undefined);
  }

  // The home starts the funnel: an H1 that identifies the product, one field and
  // one button. A plain GET form, so it works without JavaScript (contract C1).
  assert.equal(
    normalize(home('h1').text()),
    'Tu empleado de atención al público con IA por WhatsApp.',
    'Home H1 describes the role independently of the selected example',
  );
  assert.equal(home('footer a[rel="me"]').attr('href'), 'https://www.linkedin.com/company/atende-argentina/');
  const heroForm = home('main form[data-consent-avoid]');
  assert.equal(heroForm.length, 1, 'Home hero form');
  assert.equal(heroForm.next('[data-consent-slot]').length, 1, 'Home cookie notice follows all hero actions');
  assert.equal(heroForm.attr('action'), `${appOrigin}/empezar`, 'Hero form opens the sign-up door');
  assert.equal(heroForm.attr('method')?.toLowerCase(), 'get', 'Hero form is a plain GET');
  assert.deepEqual(
    heroForm
      .find('input, textarea, select')
      .map((_, el) => heroForm.find(el).attr('name'))
      .get(),
    ['ref', 'negocio'],
    'Hero form sends only ref and negocio without JavaScript',
  );
  assert.equal(heroForm.find('input[name="ref"]').attr('value'), 'home-hero');
  const negocioField = heroForm.find('textarea[name="negocio"]');
  assert.equal(negocioField.attr('maxlength'), '600');
  assert.ok(negocioField.attr('placeholder')?.includes('Cotizo'), 'Hero shows a concrete business prompt');
  assert.equal(negocioField.attr('required'), undefined, 'Signup works without describing a business');
  for (const { slug } of rubros)
    assert.equal(home(`[data-cta="showcase-${slug}-demo"]`).attr('href'), buildDemoLink(slug));
  for (const [path, placement] of [['/demo', 'demo-trial'], ['/precios', 'pricing-trial']]) {
    const href = documents.get(path)(`a[data-cta="${placement}"]`).attr('href');
    assert.equal(href, buildSignupLink(signupRef(pageRef(path), 'trial')));
    assert.equal(linkMetric(path === '/demo' ? 'demo' : 'pricing', href, placement), 'to_signup');
  }
  assert.ok(
    normalize(negocioField.closest('label').text()).startsWith('Contanos de tu negocio'),
    'Hero field label',
  );
  assert.equal(
    normalize(heroForm.find('button[type="submit"]').text()),
    'Armar mi asistente',
  );
  assert.equal(home('main a[href^="https://app.atende.com.ar"]').length, 0, 'Home body: no bare app links');
  for (const placement of ['hero-demo', 'final-demo']) {
    assert.equal(
      home(`a[data-cta="${placement}"]`).attr('href'),
      '/demo',
      'Homepage demo CTAs must leave the task choice open',
    );
  }
  // The body links where a buyer reads next (services, prices, integrations,
  // cornerstone guides), and the control list is a valid <dl>.
  const homeLinks = home('main a[href]')
    .map((_, el) => home(el).attr('href'))
    .get();
  for (const path of ['/servicios/turnos-whatsapp', '/servicios/ventas-whatsapp', '/precios', '/integraciones'])
    assert.ok(homeLinks.includes(path), `Home body must link ${path}`);
  assert.ok(
    homeLinks.filter((href) => /^\/blog\/[a-z0-9-]+$/.test(href)).length >= 2,
    'Home body must link cornerstone guides',
  );
  for (const list of home('dl').toArray())
    for (const child of home(list).children().toArray()) {
      assert.equal(child.tagName, 'div', 'Home <dl> holds dt/dd groups');
      assert.deepEqual(
        home(child).children().map((_, el) => el.tagName).get(),
        ['dt', 'dd'],
        'Home <dl> groups hold one dt and one dd',
      );
    }
  // Every FAQ answer can be linked on its own.
  for (const path of ['/', '/preguntas-frecuentes']) {
    const $ = documents.get(path);
    assert.ok($('details').length, `${path}: FAQ`);
    for (const details of $('details').toArray())
      assert.match($(details).attr('id') ?? '', /^pregunta-[a-z0-9-]+$/, `${path}: FAQ anchor`);
  }

  for (const path of [
    '/does-not-exist',
    '/servicios/does-not-exist',
    '/casos-de-uso/does-not-exist',
    '/blog/does-not-exist',
    '/blog/tema/does-not-exist',
  ]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 404, `${path}: real HTTP 404`);
    const $ = load(await response.text());
    assert.deepEqual(
      $('meta[name="robots"]')
        .toArray()
        .map((el) => $(el).attr('content')),
      ['noindex'],
      `${path}: one robots directive`,
    );
    assert.equal($('meta[name="googlebot"]').length, 0, `${path}: googlebot`);
    assert.equal($('link[rel="canonical"]').length, 0, `${path}: canonical`);
    assert.equal($('meta[property="og:url"]').length, 0, `${path}: OG URL`);
    assert.ok(
      !$('title').text().includes(pages.home.title),
      `${path}: shows the home title`,
    );
  }
  for (const post of posts) {
    const path = `/blog/${post.slug}`;
    const $ = documents.get(path);
    const article = $('script[type="application/ld+json"]')
      .toArray()
      .flatMap((el) => JSON.parse($(el).text())['@graph'])
      .find((node) => node['@type'] === 'BlogPosting');
    assert.ok(article, `${path}: BlogPosting schema`);
    assert.equal(article.headline, post.title);
    assert.equal(article.datePublished, toSchemaDate(post.publishedAt));
    assert.equal(article.dateModified, toSchemaDate(post.updatedAt));
    assert.equal(article.wordCount, post.wordCount);
    assert.equal(article.abstract, post.summary);
    assert.ok(
      normalize($('article').text()).includes(normalize(post.summary)),
      `${path}: visible summary`,
    );
    assert.equal($('h1').text(), post.title);
    if (post.messages) {
      const picker = $('article header section[aria-label="Mensajes para copiar"]');
      assert.deepEqual(
        picker.find('option').map((_, option) => $(option).text()).get(),
        post.messages.map(({ label }) => label),
        `${path}: message choices match the guide`,
      );
      assert.equal(picker.find('p').text(), post.messages[0].text, `${path}: initial message`);
      assert.equal(picker.find('button[type="button"]').length, 1, `${path}: copy button`);
      assert.equal(picker.children('[data-consent-slot]:last-child').length, 1,
        `${path}: the cookie notice follows the copy control`);
      for (const { text } of post.messages)
        assert.ok($('.blog-prose').text().includes(text), `${path}: template readable without JS`);
    }
    // A per-post rubro wins over the topic default; demo CTAs keep it.
    const rubroSlug =
      post.rubro === 'ninguno' ? undefined : (post.rubro ?? rubroByTopic[post.category]);
    const demoHref = demoHrefForPath(path, rubroSlug);
    const opening = $('article header > [data-sales-intro]');
    const lines = opening.children('p').map((_, el) => $(el).text().trim()).get();
    assert.deepEqual(lines, guideIntro(post), `${path}: sales opening in initial HTML`);
    assert.equal(lines.length, 2, `${path}: two short sales lines`);
    assert.ok(lines.join(' ').length <= 105, `${path}: keep the pitch brief`);
    const buttons = opening.next().children('a');
    assert.deepEqual(
      buttons.map((_, el) => $(el).attr('href')).get(),
      [buildSignupLink(signupRef(pageRef(path), 'sales')), buildWaLink(guideQuestion(post), waRef(path, 'guía'))],
      `${path}: signup and WhatsApp immediately after opening`,
    );
    assert.deepEqual(buttons.map((_, el) => $(el).text().trim()).get(), ['Crear mi espacio', 'Preguntar']);
    assert.deepEqual(
      buttons.map((_, el) => $(el).attr('data-cta')).get(),
      ['sales-app', 'lead-whatsapp'].map((placement) => `blog-${post.slug}-${placement}`),
      `${path}: CTA placements identify the article and destination`,
    );
    assert.ok(opening.next().next().find('a[rel="author"]').length, `${path}: byline follows CTAs`);
    assert.equal($('meta[property="og:type"]').attr('content'), 'article');
    const dates = normalize($('article header').first().text());
    assert.ok(
      $('article header time[datetime="' + post.publishedAt + '"]').length &&
        dates.includes('Publicado el'),
      `${path}: visible publication date`,
    );
    if (post.updatedAt !== post.publishedAt)
      assert.ok(
        $('article header time[datetime="' + post.updatedAt + '"]').length &&
          dates.includes('Actualizado el'),
        `${path}: visible update date`,
      );
    if (rubroSlug)
      assert.ok(
        $('a[href="/casos-de-uso/' + rubroSlug + '"]').length,
        `${path}: link to its rubro`,
      );
    // A single contextual link closes the guide without repeating the pitch.
    assert.equal($('article [data-cta="blog-demo"]').length, 0);
    const closingLink = $('article [data-closing] a');
    assert.equal(closingLink.length, 1, `${path}: one closing link`);
    assert.equal(closingLink.attr('href'), nextStepPath(rubroSlug, post.category) ?? demoHref);
    assert.equal($('article header [data-publisher] a[href="/que-es-atende"]').length, 1);
    assert.equal($('a[rel="author"]').attr('href'), '/blog/editorial');
    assert.equal(
      $('.blog-prose h2').length,
      post.headings.filter((heading) => heading.depth === 2).length,
      `${path}: Markdown sections in initial HTML`,
    );
    assert.ok(
      normalize($('.blog-prose').text()).split(/\s+/).length >= 300,
      `${path}: substantial SSR body`,
    );
    for (const source of post.sources)
      assert.ok(
        $('a[href="' + source.url + '"]').length,
        `${path}: visible citation`,
      );
    for (const slug of post.related)
      assert.ok(
        $('a[href="/blog/' + slug + '"]').length,
        `${path}: related article`,
      );
  }
  const directory = documents.get('/blog');
  assert.deepEqual(
    directory('[data-guide-directory] li a').map((_, el) => directory(el).attr('href')).get().sort(),
    posts.map((post) => `/blog/${post.slug}`).sort(),
    'The directory lists every published guide exactly once without JavaScript',
  );
  assert.match(home('title').text(), /^Atende — /);
  assert.equal(documents.get('/precios')('main [data-consent-slot]').length, 1);
  const feedResponse = await fetch(base + '/blog/feed.xml');
  assert.equal(feedResponse.status, 200);
  assert.match(
    feedResponse.headers.get('content-type'),
    /application\/rss\+xml/,
  );
  const feed = load(await feedResponse.text(), { xml: true });
  assert.deepEqual(
    feed('item > link')
      .map((_, el) => feed(el).text())
      .get()
      .sort(),
    posts.map((post) => `${origin}/blog/${post.slug}`).sort(),
    'RSS must include exactly the published posts',
  );
  const feedLinks = feed('item > link')
    .map((_, el) => feed(el).text())
    .get();

  assert.equal(guideRedirects.length, 3, 'The three merged guides must redirect');
  for (const { source, destination } of guideRedirects) {
    const response = await fetch(base + source, { redirect: 'manual' });
    assert.equal(response.status, 308, `${source}: permanent redirect`);
    assert.equal(
      new URL(response.headers.get('location'), base).pathname,
      destination,
      `${source}: redirect target`,
    );
    assert.ok(documents.has(destination), `${destination}: redirect target page`);
    assert.ok(!urls.includes(origin + source), `${source}: still in sitemap`);
    assert.ok(!feedLinks.includes(origin + source), `${source}: still in RSS`);
  }

  const llmsResponse = await fetch(base + '/llms.txt');
  assert.equal(llmsResponse.status, 200, '/llms.txt: expected HTTP 200');
  assert.match(llmsResponse.headers.get('content-type'), /^text\/plain/);
  const llms = await llmsResponse.text();
  assert.match(llms, /^# Atende\n\n> .+\n/, '/llms.txt: H1 and summary');
  assert.ok(llms.includes('\n## Optional\n'), '/llms.txt: Optional section');
  for (const row of actionStatus)
    assert.ok(llms.includes(row.label), `/llms.txt: status of ${row.action}`);
  const llmsLinks = [...llms.matchAll(/^- \[[^\]]+\]\(([^)]+)\)/gm)].map(
    (match) => match[1],
  );
  assert.ok(llmsLinks.length, '/llms.txt: links');
  for (const link of llmsLinks)
    assert.ok(urls.includes(link), `/llms.txt: ${link} is not in the sitemap`);
  for (const { source } of guideRedirects)
    assert.ok(!llms.includes(source), `/llms.txt: merged guide ${source}`);

  const [indexNowFile, ...extraKeys] = (
    await readdir(new URL('public/', root))
  ).filter((file) => /^[a-f0-9]{32}\.txt$/.test(file));
  assert.ok(indexNowFile && !extraKeys.length, 'One IndexNow key file');
  assert.equal(
    (await read(indexNowFile)).trim(),
    indexNowFile.replace(/\.txt$/, ''),
    'IndexNow key file must contain its key',
  );

  const blogFiles = await readdir(new URL('content/blog/', root));
  const hiddenPosts = await Promise.all(
    blogFiles
      .filter((file) => file.endsWith('.md'))
      .filter((file) => !posts.some((post) => `${post.slug}.md` === file))
      .map(async (file) =>
        parsePost(
          await readFile(new URL(`content/blog/${file}`, root), 'utf8'),
          file,
        ),
      ),
  );
  for (const post of hiddenPosts) {
    const path = `/blog/${post.slug}`;
    assert.equal((await fetch(base + path)).status, 404, `${path}: not public`);
    assert.ok(!urls.includes(origin + path), `${path}: hidden post in sitemap`);
    assert.ok(!llms.includes(path), `${path}: hidden post in llms.txt`);
  }

  // ISR: priced articles refresh with the catalog. Other articles and listings
  // regenerate hourly so scheduled posts go live.
  for (const path of [
    '/blog',
    '/sitemap.xml',
    '/blog/feed.xml',
    '/llms.txt',
    ...blogTopics
      .filter((topic) => posts.some((post) => post.category === topic.slug))
      .map((topic) => `/blog/tema/${topic.slug}`),
    ...posts.filter((post) => !post.showPlanPrices).map((post) => `/blog/${post.slug}`),
  ])
    assert.equal(
      prerender.routes[path]?.initialRevalidateSeconds,
      3600,
      `${path}: must be static with hourly revalidation`,
    );
  for (const { slug } of pricedPosts)
    assert.equal(
      prerender.routes[`/blog/${slug}`]?.initialRevalidateSeconds,
      600,
      `/blog/${slug}: must refresh on the same schedule as pricing`,
    );
  for (const route of ['/blog/[slug]', '/blog/tema/[slug]'])
    assert.equal(
      prerender.dynamicRoutes[route]?.fallback,
      null,
      `${route}: must render scheduled posts on demand`,
    );
  for (const post of posts)
    assert.ok(
      (
        await stat(
          new URL(`.next/standalone/content/blog/${post.slug}.md`, root),
        )
      ).size,
      `${post.slug}: Markdown must ship in standalone runtime`,
    );
  const robots = await read('robots.txt');
  assert.match(robots, /User-Agent: \*\s+Allow: \//i);
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  assert.ok(!/Disallow: \/\s*$/m.test(robots), 'Crawling blocked');
  console.log(
    `Verified ${documents.size} HTTP pages and ${posts.length} articles: metadata, canonicals, social cards, crawlability, visible structured data, sitemap, links, anchors, sales CTAs, redirects, llms.txt, IndexNow key and ISR.`,
  );
} finally {
  try {
    if (child.exitCode === null) {
      const stopped = once(child, 'exit');
      child.kill('SIGTERM');
      const killTimer = setTimeout(() => child.kill('SIGKILL'), 5000);
      await stopped;
      clearTimeout(killTimer);
    }
  } finally {
    await new Promise((resolve, reject) =>
      catalog.close((error) => (error ? reject(error) : resolve())),
    );
    await restoreRuntimeCache();
  }
}
