// Zero-dependency static build: node src/build.mjs  ->  ./site
import { rmSync, mkdirSync, writeFileSync, readFileSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { pages, indexable, SITE_URL, PREVIEW, phones, email, facebook, hours } from './config.mjs';
import { content } from './content.mjs';
import { url, absUrl } from './lib.mjs';
import { head } from './partials/head.mjs';
import { header } from './partials/header.mjs';
import { footer } from './partials/footer.mjs';
import { hero, quickAccess } from './sections/hero.mjs';
import { about } from './sections/about.mjs';
import { journey } from './sections/journey.mjs';
import { faq } from './sections/faq.mjs';
import { departments } from './sections/departments.mjs';
import { popularTests } from './sections/popular-tests.mjs';
import { preparation } from './sections/preparation.mjs';
import { packages } from './sections/packages.mjs';
import { ctaBand } from './sections/cta-band.mjs';
import { articles } from './sections/articles.mjs';
import { location } from './sections/location.mjs';
import { comingSoon } from './sections/coming-soon.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'site');

function layout(t, key, meta, main) {
  return `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
${head({ t, key, ...meta })}
</head>
<body class="page-${key}">
${header(t, key)}
<main id="main" tabindex="-1">
${main}
</main>
${footer(t)}
</body>
</html>
`;
}

function renderPage(lang, key) {
  const t = content[lang];
  const isIndexable = indexable.includes(key);
  if (key === 'home') {
    return layout(t, key, { title: t.home.title, description: t.home.description, indexable: true, withSchema: true, faq: true, preloadHero: true }, [
      hero(t),
      quickAccess(t),
      about(t),
      departments(t),
      journey(t),
      popularTests(t),
      preparation(t),
      packages(t),
      faq(t),
      articles(t),
      ctaBand(t),
      location(t),
    ].join('\n'));
  }
  if (key === 'contact') {
    return layout(t, key, { title: t.contactPage.title, description: t.contactPage.description, indexable: isIndexable, withSchema: true },
      comingSoon(t, key, { quick: false }) + '\n' + location(t, { showHead: false }));
  }
  const pg = t.soon.pages[key];
  return layout(t, key, { title: `${pg.title} | ${t.name}`, description: pg.desc, indexable: isIndexable, withSchema: false },
    comingSoon(t, key));
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const entries = indexable.flatMap((key) =>
    ['ar', 'en'].map((lang) => `  <url>
    <loc>${absUrl(url(lang, key))}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="${absUrl(url('ar', key))}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${absUrl(url('en', key))}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(url('ar', key))}"/>
  </url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

function robots() {
  if (PREVIEW) return `# Client preview. Not for search engines.\nUser-agent: *\nDisallow: /\n`;
  return `# Lakouz Scan & Lab
# Crawling is open so search engines can see the "noindex" tag on the coming-soon pages.
# Only the homepage and the contact page are listed in the sitemap for now.
User-agent: *
Allow: /

# AI search crawlers (allowed: the client wants to be found on ChatGPT and similar tools)
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${absUrl('/sitemap.xml')}
`;
}

// Plain-text summary for AI assistants (llms.txt convention). Facts only.
function llms() {
  const a = content.ar;
  const e = content.en;
  return `# ${e.name} (${a.name})

> ${e.footer.about}

## Facts
- Arabic name: ${a.name}
- English name: ${e.name}
- Units: ${e.radiologyName} (${a.radiologyName}); ${e.labName} (${a.labName}). The lab is one floor above the radiology center, in the same building.
- Address: ${e.address} / ${a.address}
- Phones: main ${phones.main.e164}; radiology ${phones.radiology.e164}; lab ${phones.lab.e164}
- WhatsApp: ${phones.lab.e164}
- Email: ${email}
- Facebook: ${facebook}
- Hours: radiology opens ${hours.radiologyOpens}, lab opens ${hours.labOpens}. Closing times: to be confirmed.

## Pages
- [Home (Arabic)](${absUrl('/')})
- [Home (English)](${absUrl('/en/')})
- [Contact (Arabic)](${absUrl('/contact/')})
- [Contact (English)](${absUrl('/en/contact/')})
`;
}

// Turn root paths ("/assets/...", "/en/") into paths relative to the page, so the
// built site works from any folder: a domain root, GitHub Pages (user.github.io/repo/)
// or a subfolder on the client's hosting. Absolute https:// links (canonical, OG) stay as they are.
function relativize(html, pagePath) {
  const depth = pagePath.split('/').filter(Boolean).length;
  const base = depth ? '../'.repeat(depth) : './';
  const fix = (u) => (u.startsWith('/') && !u.startsWith('//') ? base + u.slice(1) : u);
  return html
    .replace(/(\s(?:href|src|action|poster)=")([^"]*)"/g, (_, a, u) => `${a}${fix(u)}"`)
    .replace(/(\s(?:srcset|imagesrcset)=")([^"]*)"/g, (_, a, list) => `${a}${list.split(',').map((s) => s.trim()).map(fix).join(', ')}"`);
}

// ---- build ----
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(root, 'src', 'assets'), join(OUT, 'assets'), { recursive: true });
// Light CSS minify for the deployed copy (src stays readable): drop comments, line breaks and spaces around braces.
{
  const css = join(OUT, 'assets', 'css', 'style.css');
  writeFileSync(css, readFileSync(css, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/\s*([{};])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/ {2,}/g, ' ')
    .trim());
}

let count = 0;
for (const lang of ['ar', 'en']) {
  for (const { key } of pages) {
    const path = url(lang, key);
    const dir = join(OUT, path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), relativize(renderPage(lang, key), path));
    count++;
  }
}
writeFileSync(join(OUT, 'sitemap.xml'), sitemap());
writeFileSync(join(OUT, 'robots.txt'), robots());
writeFileSync(join(OUT, 'llms.txt'), llms());

if (!existsSync(join(OUT, 'assets', 'img', 'og-image.png'))) {
  console.warn('! og-image.png missing: run `npm run og` to generate it.');
}
console.log(`Built ${count} pages into ./site (SITE_URL = ${SITE_URL}${PREVIEW ? ', PREVIEW: noindex everywhere' : ''})`);
