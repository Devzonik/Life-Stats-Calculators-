import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const serverEntryPath = path.join(distDir, 'server', 'entry-server.js');
const templatePath = path.join(distDir, 'index.html');

const SITE_URL = 'https://lifestats.online';
const TODAY_ISO = new Date().toISOString().slice(0, 10);

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatLastMod(dateStr) {
  if (!dateStr) return TODAY_ISO;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return TODAY_ISO;
  return parsed.toISOString().slice(0, 10);
}

function injectRouteDocument(template, appHtml, meta) {
  let doc = template;

  doc = doc.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeText(meta.title)}</title>`);

  doc = doc.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    () => `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  doc = doc.replace(
    /<meta name="keywords" content="[^"]*"\s*\/?>/,
    () => `<meta name="keywords" content="${escapeAttr(meta.keywords)}" />`
  );
  doc = doc.replace(
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    () => `<meta name="robots" content="${escapeAttr(meta.robots)}" />`
  );

  if (meta.canonicalUrl) {
    doc = doc.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      () => `<link rel="canonical" href="${escapeAttr(meta.canonicalUrl)}" />`
    );
    doc = doc.replace(
      /<link rel="alternate" hreflang="en" href="[^"]*"\s*\/?>/,
      () => `<link rel="alternate" hreflang="en" href="${escapeAttr(meta.canonicalUrl)}" />`
    );
    doc = doc.replace(
      /<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/,
      () => `<link rel="alternate" hreflang="x-default" href="${escapeAttr(meta.canonicalUrl)}" />`
    );
  } else {
    doc = doc.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '');
    doc = doc.replace(/\s*<link rel="alternate" hreflang="en" href="[^"]*"\s*\/?>/, '');
    doc = doc.replace(/\s*<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/, '');
  }

  doc = doc.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/,
    () => `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`
  );
  doc = doc.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    () => `<meta property="og:url" content="${escapeAttr(meta.canonicalUrl || SITE_URL)}" />`
  );
  doc = doc.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    () => `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  doc = doc.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    () => `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  doc = doc.replace(
    /<meta property="og:image" content="[^"]*"\s*\/?>/,
    () => `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`
  );

  doc = doc.replace(
    /<meta property="twitter:url" content="[^"]*"\s*\/?>/,
    () => `<meta property="twitter:url" content="${escapeAttr(meta.canonicalUrl || SITE_URL)}" />`
  );
  doc = doc.replace(
    /<meta property="twitter:title" content="[^"]*"\s*\/?>/,
    () => `<meta property="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  doc = doc.replace(
    /<meta property="twitter:description" content="[^"]*"\s*\/?>/,
    () => `<meta property="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  doc = doc.replace(
    /<meta property="twitter:image" content="[^"]*"\s*\/?>/,
    () => `<meta property="twitter:image" content="${escapeAttr(meta.ogImage)}" />`
  );

  const safeJsonLd = JSON.stringify(meta.jsonLd).replace(/<\/script/gi, '<\\/script');
  doc = doc.replace(
    /<script id="route-json-ld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    () => `<script id="route-json-ld" type="application/ld+json">${safeJsonLd}</script>`
  );

  doc = doc.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);
  return doc;
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built client template at ${templatePath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing built SSR bundle at ${serverEntryPath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render, BLOG_POSTS } = await import(pathToFileURL(serverEntryPath).href);

  const staticRoutes = [
    { path: '/', changefreq: 'weekly', priority: '1.0', lastmod: '2026-12-19' },
    { path: '/age-calculator-between-two-dates', changefreq: 'weekly', priority: '0.9', lastmod: '2026-12-09' },
    { path: '/blog', changefreq: 'weekly', priority: '0.9', lastmod: '2026-12-19' },
    { path: '/about', changefreq: 'monthly', priority: '0.8', lastmod: '2026-12-19' },
    { path: '/brands-and-mentions', changefreq: 'monthly', priority: '0.6', lastmod: '2026-11-28' },
    { path: '/contact', changefreq: 'monthly', priority: '0.7', lastmod: '2026-12-19' },
    { path: '/privacy', changefreq: 'yearly', priority: '0.5', lastmod: '2026-11-22' },
    { path: '/cookies', changefreq: 'yearly', priority: '0.5', lastmod: '2026-11-22' },
    { path: '/disclaimer', changefreq: 'yearly', priority: '0.5', lastmod: '2026-11-22' },
    { path: '/terms', changefreq: 'yearly', priority: '0.5', lastmod: '2026-11-22' },
  ];

  const blogRoutes = BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    changefreq: 'weekly',
    priority: post.date?.includes('2026') ? '0.9' : '0.8',
    lastmod: formatLastMod(post.date),
  }));

  const indexableRoutes = [...staticRoutes, ...blogRoutes];

  const sitemapEntries = indexableRoutes
    .map(
      (route) => `  <url>
    <loc>${SITE_URL}${route.path}</loc>
    <lastmod>${route.lastmod || TODAY_ISO}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  let renderedCount = 0;
  for (const route of indexableRoutes) {
    const { html, metadata } = render(route.path);
    const fullHtml = injectRouteDocument(template, html, metadata);
    // Flat cleanUrls-compatible HTML files avoid trailing-slash folder conflicts on Vercel
    const outputFile =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${route.path.slice(1)}.html`);

    fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    fs.writeFileSync(outputFile, fullHtml, 'utf-8');
    renderedCount += 1;
  }

  // Generate true 404 page with noindex, nofollow
  const notFound = render('/404-not-found');
  const notFoundHtml = injectRouteDocument(template, notFound.html, notFound.metadata);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Remove temporary SSR bundle directory before deployment
  fs.rmSync(path.join(distDir, 'server'), { recursive: true, force: true });

  console.log(
    `[prerender] Generated sitemap.xml (${indexableRoutes.length} URLs), pre-rendered ${renderedCount} indexable HTML pages + 404.html.`
  );
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
