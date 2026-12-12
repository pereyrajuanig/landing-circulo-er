import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { validateSite } from '../scripts/check-build.mjs';
import { normalize, branchStatus } from '../src/lib/search.ts';
import { mailTo } from '../src/lib/contact.ts';
import { publishedNews, matchesNews, leadFirst, newsDate } from '../src/lib/news.ts';
import { getDeployment, PRODUCTION_SITE } from '../config/seo.mjs';
import { validateSecurity } from '../scripts/check-security.mjs';

const load = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const decode = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&#(?:x([\da-f]+)|(\d+));/gi, (_, hex, dec) =>
      String.fromCodePoint(parseInt(hex || dec, hex ? 16 : 10)),
    )
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
const textContent = (source) =>
  decode(
    source
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ''),
  ).replace(/\s+/g, '');
let preview, origin;
before(async () => {
  preview = spawn(
    process.execPath,
    [
      'node_modules/astro/' + load('../node_modules/astro/package.json').bin.astro,
      'preview',
      '--host',
      '127.0.0.1',
      '--port',
      '0',
    ],
    {
      cwd: new URL('../', import.meta.url),
      env: { ...process.env, NO_COLOR: '1', TEST_CSP_ENFORCE: 'true' },
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  await new Promise((resolve, reject) => {
    let output = '';
    const timeout = setTimeout(() => reject(new Error('Preview no inició: ' + output)), 15000);
    const read = (chunk) => {
      output += chunk.toString();
      const match = output.match(/http:\/\/127\.0\.0\.1:(\d+)/);
      if (match) {
        origin = match[0];
        clearTimeout(timeout);
        resolve();
      }
    };
    preview.stdout.on('data', read);
    preview.stderr.on('data', read);
    preview.once('error', (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    preview.once('exit', (code) => {
      clearTimeout(timeout);
      reject(new Error('Preview terminó: ' + code + '\n' + output));
    });
  });
});
after(async () => {
  if (preview && preview.exitCode === null) {
    const exited = once(preview, 'exit');
    preview.kill();
    await exited;
  }
});

test('Astro conserva todo el texto visible y las anclas de la landing aceptada', () => {
  const { html, ids } = validateSite();
  const baseline = load('./fixtures/landing-contract.json');
  assert.equal(
    textContent(html.match(/<body[^>]*>([\s\S]*?)<\/body>/)[1]),
    baseline.bodyText.replace('©' + (baseline.year ?? 2026), '©' + new Date().getFullYear()),
  );
  assert.deepEqual(ids, baseline.ids);
});
test('el build publica todas las filiales y fichas de alojamiento desde las colecciones', () => {
  const { html } = validateSite();
  for (const branch of load('../src/content/branches.json'))
    assert(html.includes('<span>' + branch.name + '</span>'), branch.name);
  const stays = load('../src/content/stays.json');
  for (const stay of stays)
    assert(html.includes('href="/alojamientos/' + stay.id + '/"'), stay.name);
  assert.equal([...html.matchAll(/data-portal-card/g)].length, stays.length);
  assert.match(html, /data-portal-track/);
  assert.match(html, /data-portal-next/);
});

test('filtra tildes, mayúsculas y espacios y comunica el resultado vacío', () => {
  const branches = load('../src/content/branches.json');
  assert.deepEqual(
    branches
      .filter((branch) => normalize(branch.name).includes(normalize('  MARIA  ')))
      .map((branch) => branch.name),
    ['María Grande'],
  );
  assert.equal(branchStatus('', 24), '');
  assert.equal(branchStatus('Paraná', 1), '1 localidad encontrada.');
  assert.equal(branchStatus('general', 2), '2 localidades encontradas.');
  assert.equal(
    branchStatus('xxxx', 0),
    'No encontramos esa localidad. Consultá con la sede central.',
  );
});
test('el asunto de alojamiento se codifica sin convertir contenido en parámetros', () => {
  const email = load('../src/content/institution.json')[0].email;
  const subject = 'Consulta de alojamiento en María Grande & familia';
  const url = new URL(mailTo(email, subject));
  assert.equal(url.pathname, email);
  assert.equal(url.searchParams.get('subject'), subject);
  assert.equal([...url.searchParams].length, 1);
});
test('Astro preview sirve HTML, CSS, JavaScript y escudo y sitemap con sus MIME correctos', async () => {
  const response = await fetch(origin);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  const { refs } = validateSite();
  for (const path of new Set(refs)) {
    const asset = await fetch(new URL(path, origin));
    assert.equal(asset.status, 200, path);
    const type = path.endsWith('.css')
      ? /text\/css/
      : path.endsWith('.js')
        ? /(?:text|application)\/javascript/
        : path.endsWith('.woff2')
          ? /font\/woff2/
          : path.endsWith('.webp')
            ? /image\/webp/
            : /\.(?:png)(?:[?#]|$)/.test(path)
              ? /image\/png/
              : path.endsWith('.xml')
                ? /(?:text|application)\/xml/
                : /text\/html/;
    assert.match(asset.headers.get('content-type'), type, path);
    assert((await asset.arrayBuffer()).byteLength > 0, path);
  }
});
test('la preview del build no expone el repositorio o el dossier local', async () => {
  for (const path of [
    '/README.md',
    '/package.json',
    '/config/seo.mjs',
    '/docs/design-system.pdf',
    '/docs/reference/Dossier_Circulo_Retirados_Policia_Entre_Rios_con_logo.pdf',
    '/src/content/institution.json',
    '/tests/e2e/landing.spec.mjs',
    '/playwright.config.mjs',
    '/playwright-report/index.html',
    '/VideoCirculo-material-recopilado/informacion-e-inventario.json',
    '/VideoCirculo-material-recopilado/capturas-completas/02m56s-federacion-salud-lentes-talleres.jpg',
  ]) {
    assert.equal((await fetch(new URL(path, origin))).status, 404, path);
  }
});

test('el HTML ofrece salto enfocable, estados y relaciones accesibles válidas', () => {
  const { html, ids } = validateSite();
  assert.match(html, /<main\b[^>]*id="contenido"[^>]*tabindex="-1"/);
  const status = html.match(/<p\b[^>]*id="branch-status"[^>]*>/)?.[0];
  assert(status);
  assert.match(status, /role="status"/);
  assert.match(status, /aria-live="polite"/);
  assert.match(status, /aria-atomic="true"/);
  for (const [, references] of html.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g))
    for (const id of references.split(/\s+/))
      assert(ids.includes(id), 'Referencia ARIA inexistente: ' + id);
  const buttons = [...html.matchAll(/<button\b([^>]*)>/g)].map((m) => m[1]);
  for (const button of buttons) assert.match(button, /type="button"/);
  assert.equal(buttons.filter((b) => /data-city-(?:select|next|prev)/.test(b)).length, 0);
  assert.match(html, /data-city-interval="3000"/);
  assert.equal(buttons.filter((b) => b.includes('data-city-rotation')).length, 1);
  assert.match(html, /data-portal-prev/);
  assert.match(html, /data-portal-next/);
});

test('SEO requiere dominio aprobado y previews conservan noindex', () => {
  assert.deepEqual(getDeployment({}), { site: undefined, indexable: false });
  assert.throws(() => getDeployment({ SEO_INDEXABLE: 'true' }), /SITE_URL/);
  for (const SITE_URL of [
    'http://example.invalid',
    'https://example.invalid/ruta',
    'https://user:pass@example.invalid',
    'https://example.invalid/?q=1',
    'https://localhost',
  ])
    assert.throws(() => getDeployment({ SITE_URL }), /SITE_URL/);
  const SITE_URL = 'https://example.invalid';
  assert.equal(getDeployment({ SITE_URL }).indexable, false);
  assert.deepEqual(getDeployment({ SITE_URL, SEO_INDEXABLE: 'true' }), {
    site: SITE_URL + '/',
    indexable: true,
  });
  for (const VERCEL_ENV of ['preview', 'development'])
    assert.equal(getDeployment({ SITE_URL, SEO_INDEXABLE: 'true', VERCEL_ENV }).indexable, false);
  assert.deepEqual(getDeployment({ VERCEL_ENV: 'production', SEO_INDEXABLE: 'true' }), {
    site: PRODUCTION_SITE,
    indexable: true,
  });
  assert.throws(() => getDeployment({ VERCEL_ENV: 'production', SITE_URL }), /SITE_URL/);
});

test('el build SEO mantiene título, metadatos y rastreo coherentes', async () => {
  const { html } = validateSite();
  const deployment = getDeployment();
  assert.match(html, /property="og:locale" content="es_AR"/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /name="twitter:description"/);
  const robots = await fetch(new URL('/robots.txt', origin));
  assert.equal(robots.status, 200);
  const policy = await robots.text();
  assert.match(policy, /Allow: \//);
  assert.equal(html.includes('rel="canonical"'), deployment.indexable);
  assert.match(
    html,
    new RegExp(
      'name="robots" content="' + (deployment.indexable ? 'index' : 'noindex') + ', follow"',
    ),
  );
  assert.equal(policy.includes('Sitemap:'), deployment.indexable);
  const [index, legacy, pages] = await Promise.all(
    ['sitemap-index.xml', 'sitemap.xml', 'sitemap-0.xml'].map((path) =>
      fetch(new URL(path, origin)),
    ),
  );
  for (const response of [index, legacy, pages])
    assert.equal(response.status, deployment.indexable ? 200 : 404);
  const schema = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.equal(Boolean(schema), deployment.indexable);
  if (deployment.indexable) {
    assert(policy.includes(deployment.site + 'sitemap-index.xml'));
    const indexXml = await index.text();
    assert.equal(await legacy.text(), indexXml);
    assert(indexXml.includes('<loc>' + deployment.site + 'sitemap-0.xml</loc>'));
    const xml = await pages.text();
    for (const path of [
      '',
      'beneficios/',
      'alojamientos/nogoya/',
      'novedades/',
      'institucion/',
      'filiales/parana/',
      'salones/',
    ])
      assert(xml.includes('<loc>' + deployment.site + path + '</loc>'), path);
    assert(!xml.includes('404.html'));
    assert.doesNotMatch(xml, /\/beneficios\/(salud|tramites|farmacia|turismo|recreacion)\//);
    const [organization, website] = JSON.parse(schema[1])['@graph'];
    assert.equal(organization['@type'], 'Organization');
    assert.equal(website['@type'], 'WebSite');
    assert.equal(organization.name, load('../src/content/institution.json')[0].name);
    assert.equal(website.publisher['@id'], organization['@id']);
    assert.equal(website.url, deployment.site);
    const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((entry) => new URL(entry[1]));
    assert(routes.every((url) => url.origin === new URL(deployment.site).origin));
    assert.equal(new Set(routes.map((url) => url.href)).size, routes.length);
    assert.equal(
      routes.length,
      validateSite().pages.filter((file) => !file.endsWith('404.html')).length,
    );
    const results = await Promise.all(
      routes.map(async (url) => {
        const response = await fetch(new URL(url.pathname, origin));
        assert.equal(response.status, 200, url.href);
        const markup = await response.text();
        assert(markup.includes('rel="canonical" href="' + url.href + '"'), url.href);
        assert(markup.includes('property="og:url" content="' + url.href + '"'), url.href);
        assert(markup.includes('name="robots" content="index, follow"'), url.href);
        return [
          markup.match(/<title>([^<]+)<\/title>/)?.[1],
          markup.match(/name="description" content="([^"]+)"/)?.[1],
        ];
      }),
    );
    for (const column of [0, 1]) {
      assert(results.every((item) => item[column]));
      assert.equal(new Set(results.map((item) => item[column])).size, results.length);
    }
  }
  assert.match(html, /<title>Círculo de Retirados y Pensionados \| Policía de Entre Ríos<\/title>/);
  assert.match(html, /<link rel="icon" href="\/favicon\.png" type="image\/png" sizes="96x96"/);
  const favicon = Buffer.from(await (await fetch(new URL('/favicon.png', origin))).arrayBuffer());
  assert.equal(favicon.readUInt32BE(16), 96);
  assert.equal(favicon.readUInt32BE(20), 96);
  const card = await fetch(new URL('/assets/social-card.png', origin));
  assert.equal(card.status, 200);
  assert.match(card.headers.get('content-type'), /image\/png/);
});

test('la página inexistente ofrece regreso y conserva estado HTTP 404', async () => {
  const response = await fetch(new URL('/direccion-que-no-existe', origin));
  assert.equal(response.status, 404);
  const html = await response.text();
  assert.match(html, /No encontramos esta página/);
  assert.match(html, /href="\/"[^>]*>Volver al inicio/);
  assert.match(html, /name="robots" content="noindex, follow"/);
  assert(!html.includes('rel="canonical"'));
});

test('preview sirve los headers preparados en portada y recursos', async () => {
  const { headers } = validateSecurity();
  for (const path of ['/', '/assets/fonts/dm-sans-latin.woff2']) {
    const response = await fetch(new URL(path, origin));
    for (const [name, value] of Object.entries(headers))
      assert.equal(response.headers.get(name), value, path + ': ' + name);
    assert.equal(response.headers.get('content-security-policy-report-only'), null);
    assert.equal(response.headers.get('strict-transport-security'), null);
  }
});

test('las publicaciones excluyen borradores y fechas futuras y ordenan las noticias', () => {
  const sample = (id, status, publishedAt, category = 'noticia') => ({
    id,
    data: {
      title: 'Gestión en María Grande',
      summary: 'Encuentro institucional',
      category,
      status,
      publishedAt,
    },
  });
  const items = [
    sample('futura', 'published', '2026-11-10T12:00:00Z'),
    sample('borrador', 'draft', '2026-10-01T12:00:00Z'),
    sample('anterior', 'published', '2026-10-02T12:00:00Z'),
    sample('reciente', 'published', '2026-10-20T12:00:00Z', 'logro'),
  ];
  assert.deepEqual(
    publishedNews(items, new Date('2026-10-29T12:00:00Z')).map((item) => item.id),
    ['reciente', 'anterior'],
  );
  assert(matchesNews(items[3].data.title, items[3].data.summary, 'logro', '  MARIA  ', 'logro'));
  assert(!matchesNews('Gestión', 'Encuentro', 'logro', '', 'noticia'));
  assert(!matchesNews('Gestión', 'Encuentro', 'logro', 'inexistente', 'all'));
  assert.throws(
    () => publishedNews([sample('../escape', 'published', '2026-10-01T12:00:00Z')]),
    /Identificador/,
  );
});
test('beneficios está unificado y las fichas de destinos siguen navegables', async () => {
  const paths = [
    '/beneficios/',
    '/alojamientos/',
    '/salones/',
    '/institucion/',
    '/contacto/',
    '/novedades/',
    ...load('../src/content/stays.json').map((entry) => '/alojamientos/' + entry.id + '/'),
  ];
  for (const path of paths) {
    const response = await fetch(new URL(path, origin));
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, path);
    assert(!html.includes('href="#inicio"'), 'Enlace de inicio sin destino: ' + path);
    assert.match(html, /aria-label="Ubicación"/, path);
    if (path !== '/contacto/')
      assert(html.includes('data-site-photo'), 'Falta fotografía: ' + path);
    else assert(html.includes('data-portal-contact'), 'Falta preparación de consultas.');
    assert(!html.includes('generada con IA'), 'Queda un aviso de imagen generada: ' + path);
  }
  const benefits = await (await fetch(new URL('/beneficios/', origin))).text();
  const redirects = load('../vercel.json').redirects;
  for (const { id } of load('../src/content/services.json')) {
    assert(benefits.includes('id="' + id + '"'), id);
    for (const slash of ['', '/']) {
      const source = '/beneficios/' + id + slash;
      assert.deepEqual(
        redirects.find((rule) => rule.source === source),
        {
          source,
          destination: '/beneficios/#' + id,
          permanent: true,
        },
      );
    }
    const legacy = await fetch(new URL('/beneficios/' + id + '/', origin));
    assert.equal(legacy.status, 404, id + ': la ruta anterior no genera una ficha en Astro');
  }
  const newsroom = await (await fetch(new URL('/novedades/', origin))).text();
  assert(!newsroom.includes('Todavía no hay publicaciones para mostrar'));
  for (const article of load('../src/content/news.json').filter(
    (item) => item.status === 'published',
  )) {
    assert(newsroom.includes(article.title), article.id);
    const response = await fetch(new URL('/novedades/' + article.id + '/', origin));
    assert.equal(response.status, 200);
    const html = await response.text();
    if (article.sourceContext) assert(html.includes(article.sourceContext), article.id);
  }
  assert.equal((await fetch(new URL('/novedades/noticia-no-publicada/', origin))).status, 404);
});

test('las fotografías propias conservan su localidad y las referencias siguen identificadas', async () => {
  const files = load('../docs/institutional-photo-sources.json').photos;
  assert.equal(files.length, 23);
  const paths = [
    '/',
    '/beneficios/',
    '/salones/',
    '/institucion/',
    ...load('../src/content/news.json').map((item) => '/novedades/' + item.id + '/'),
    ...load('../src/content/stays.json').map((item) => '/alojamientos/' + item.id + '/'),
  ];
  const html = (
    await Promise.all(paths.map(async (path) => (await fetch(new URL(path, origin))).text()))
  ).join('\n');
  const localityPages = await Promise.all(
    load('../src/content/localities.json').map(async ({ id }) => {
      const response = await fetch(new URL('/filiales/' + id + '/', origin));
      assert.equal(response.status, 200, id);
      return response.text();
    }),
  );
  const rendered = [html, ...localityPages].join(' ');
  const dossier = load('../docs/dossier-photo-sources.json');
  assert.equal(
    new Set(dossier.photos.map(({ file }) => file)).size + dossier.duplicates.length,
    85,
  );
  for (const { key, file } of dossier.photos)
    assert(rendered.includes('data-photo-key="' + key + '"'), file);
  for (const file of files)
    assert(html.includes('data-photo-key="' + file.id + '-' + file.key.slice(4) + '"'), file.asset);
  for (const id of ['parana', 'maria-grande', 'concepcion-del-uruguay', 'federacion']) {
    const doc = await (await fetch(new URL('/alojamientos/' + id + '/', origin))).text();
    assert(doc.includes('data-photo-kind="institutional"'), id);
    assert(!doc.includes('FOTO DE REFERENCIA'), id);
    assert(!doc.includes('Estas fotos son ilustrativas'), id);
  }
  for (const id of ['victoria', 'nogoya', 'la-paz', 'santa-elena']) {
    const doc = await (await fetch(new URL('/alojamientos/' + id + '/', origin))).text();
    assert(doc.includes('Estas fotos son ilustrativas'), id);
    assert(doc.includes('Foto:'), id);
    assert(!doc.includes('data-photo-kind="institutional"'), id);
  }
});

test('la novedad destacada va primera y la fecha visible es la de la actividad', () => {
  const item = (id, featured = false) => ({ id, data: { featured } });
  assert.deepEqual(
    leadFirst([item('a'), item('b', true), item('c')]).map(({ id }) => id),
    ['b', 'a', 'c'],
  );
  assert.deepEqual(
    leadFirst([item('a'), item('b')]).map(({ id }) => id),
    ['a', 'b'],
  );
  assert.equal(
    newsDate({ eventDate: '2026-12-10', publishedAt: '2026-12-12T12:00:00Z' })?.label,
    '10 de diciembre de 2026',
  );
  assert.equal(
    newsDate({ publishedAt: '2026-10-30T12:00:00Z', sourceContext: 'Material de archivo.' }),
    undefined,
  );
  assert.equal(newsDate({ publishedAt: '2026-10-30T12:00:00Z' })?.iso, '2026-10-30T12:00:00Z');
});
