import fs from 'node:fs';
import path from 'node:path';

/**
 * Indexability audit script for LifeStats.
 * Usage:
 *   node scripts/seo-audit.mjs          # Audits built dist/ output (default)
 *   node scripts/seo-audit.mjs --live   # Audits live https://lifestats.online sitemap
 */

const SITE_URL = 'https://lifestats.online';
const isLive = process.argv.includes('--live');
const distDir = path.resolve(process.cwd(), 'dist');

function extractMeta(html, re) {
  return (html.match(re)?.[1] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim();
}

function parsePage(url, html, status = 200, redirectHops = 0, xRobots = '') {
  const title = extractMeta(html, /<title>([\s\S]*?)<\/title>/i);
  const desc = extractMeta(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canon = extractMeta(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const robots = extractMeta(html, /<meta\s+name="robots"\s+content="([^"]*)"/i);
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  );
  const mainHtml =
    html.match(/<main[\s\S]*?<\/main>/i)?.[0] ||
    html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/i)?.[1] ||
    html;
  const plainText = mainHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = plainText ? plainText.split(' ').length : 0;

  const internalTargets = new Set();
  for (const m of html.matchAll(/href="([^"]+)"/gi)) {
    const href = m[1];
    if (
      href.startsWith('/') &&
      !href.startsWith('//') &&
      !href.startsWith('/assets/') &&
      !href.startsWith('/images/')
    ) {
      const clean = href.split('#')[0].split('?')[0];
      internalTargets.add(clean === '/' ? '/' : clean.replace(/\/+$/, ''));
    }
  }

  let jsonLdTypes = [];
  const ldMatch = html.match(/<script id="route-json-ld" type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  if (ldMatch) {
    try {
      const parsed = JSON.parse(ldMatch[1]);
      const graph = parsed['@graph'] || [parsed];
      jsonLdTypes = graph.flatMap((n) => (Array.isArray(n['@type']) ? n['@type'] : [n['@type']]));
    } catch {
      jsonLdTypes = ['INVALID_JSON'];
    }
  }

  return {
    url,
    path: new URL(url).pathname,
    status,
    redirectHops,
    xRobots,
    canon,
    robots,
    title,
    desc,
    h1: h1Matches[0] || '',
    h1Count: h1Matches.length,
    wordCount,
    internalTargets: [...internalTargets],
    hasWwwLink: /https?:\/\/www\.lifestats\.online/i.test(html),
    jsonLdTypes,
  };
}

async function fetchWithHopCount(url) {
  let current = url;
  let hops = 0;
  while (hops < 6) {
    const res = await fetch(current, { redirect: 'manual' });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      if (!loc) return { status: res.status, hops, xRobots: res.headers.get('x-robots-tag') || '', html: '' };
      current = new URL(loc, current).toString();
      hops += 1;
      continue;
    }
    return {
      status: res.status,
      hops,
      finalUrl: current,
      xRobots: res.headers.get('x-robots-tag') || '',
      html: await res.text(),
    };
  }
  return { status: 'LOOP', hops, xRobots: '', html: '' };
}

async function run() {
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  const sitemapXml = isLive
    ? await (await fetch(`${SITE_URL}/sitemap.xml`)).text()
    : fs.readFileSync(sitemapPath, 'utf8');

  const urls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const inbound = new Map(urls.map((u) => [new URL(u).pathname, new Set()]));
  const results = [];

  if (isLive) {
    for (let i = 0; i < urls.length; i += 8) {
      const batch = await Promise.all(
        urls.slice(i, i + 8).map(async (u) => {
          const resp = await fetchWithHopCount(u);
          return parsePage(u, resp.html, resp.status, resp.hops, resp.xRobots);
        })
      );
      results.push(...batch);
    }
  } else {
    for (const u of urls) {
      const pathname = new URL(u).pathname;
      const file =
        pathname === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, `${pathname.slice(1)}.html`);
      if (!fs.existsSync(file)) {
        results.push({ url: u, path: pathname, status: 'MISSING_FILE', redirectHops: 0, xRobots: '', canon: '', robots: '', title: '', desc: '', h1: '', h1Count: 0, wordCount: 0, internalTargets: [], hasWwwLink: false, jsonLdTypes: [] });
        continue;
      }
      results.push(parsePage(u, fs.readFileSync(file, 'utf8'), 200, 0, ''));
    }
  }

  for (const r of results) {
    for (const target of r.internalTargets) {
      if (target !== r.path && inbound.has(target)) {
        inbound.get(target).add(r.path);
      }
    }
  }

  const titleCounts = new Map();
  const descCounts = new Map();
  const h1Counts = new Map();
  for (const r of results) {
    titleCounts.set(r.title, (titleCounts.get(r.title) || 0) + 1);
    descCounts.set(r.desc, (descCounts.get(r.desc) || 0) + 1);
    h1Counts.set(r.h1, (h1Counts.get(r.h1) || 0) + 1);
  }

  const flags = {
    non200: results.filter((r) => r.status !== 200).map((r) => `${r.path} (${r.status})`),
    redirected: results.filter((r) => r.redirectHops > 0).map((r) => `${r.path} (${r.redirectHops} hops)`),
    canonicalMismatch: results.filter((r) => r.canon !== r.url).map((r) => `${r.path} -> ${r.canon}`),
    noindexPages: results.filter((r) => /noindex/i.test(r.robots) || /noindex/i.test(r.xRobots)).map((r) => r.path),
    wwwLinks: results.filter((r) => r.hasWwwLink).map((r) => r.path),
    dupTitles: [...titleCounts.entries()].filter(([, c]) => c > 1),
    dupDescs: [...descCounts.entries()].filter(([, c]) => c > 1),
    dupH1s: [...h1Counts.entries()].filter(([, c]) => c > 1),
    h1Issues: results.filter((r) => r.h1Count !== 1).map((r) => `${r.path} (${r.h1Count})`),
    titlesOver60: results.filter((r) => r.title.length > 60).map((r) => `${r.path} (${r.title.length})`),
    descsOver160: results.filter((r) => r.desc.length > 160).map((r) => `${r.path} (${r.desc.length})`),
    under300Words: results.filter((r) => r.wordCount < 300).map((r) => `${r.path} (${r.wordCount}w)`),
    orphans: results.filter((r) => r.path !== '/' && (inbound.get(r.path)?.size || 0) === 0).map((r) => r.path),
  };

  console.log(`\n=== LifeStats SEO Audit (${isLive ? 'LIVE' : 'LOCAL dist/'}) — ${results.length} URLs ===`);
  console.log(JSON.stringify(flags, null, 2));

  if (flags.non200.length || flags.canonicalMismatch.length || flags.h1Issues.length || flags.wwwLinks.length || flags.dupTitles.length || flags.dupDescs.length || flags.orphans.length) {
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
