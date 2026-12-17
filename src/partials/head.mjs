import { url, absUrl, esc, photoSrc, PHOTOS } from '../lib.mjs';
import { schema } from './schema.mjs';
import { PREVIEW } from '../config.mjs';

// Latin text (also inside Arabic pages) uses self-hosted Plus Jakarta Sans (see style.css); Arabic uses Alexandria (headings) and Readex Pro (body).
// Arabic fonts from Google as variable fonts (a weight range gives one file per family instead of one per weight).
const FONTS = 'https://fonts.googleapis.com/css2?family=Alexandria:wght@500..700&family=Readex+Pro:wght@300..600&display=swap';
const [H1, H2] = PHOTOS.hero;

export function head({ t, key, title, description, indexable, withSchema, faq = false, preloadHero = false }) {
  const self = absUrl(url(t.lang, key));
  const ar = absUrl(url('ar', key));
  const en = absUrl(url('en', key));
  const og = absUrl('/assets/img/og-image.png');
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${indexable && !PREVIEW ? 'index, follow, max-image-preview:large' : 'noindex, follow'}">
<link rel="canonical" href="${self}">
<link rel="alternate" hreflang="ar" href="${ar}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="x-default" href="${ar}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(t.name)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${t.lang === 'ar' ? 'en_US' : 'ar_EG'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${self}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.name)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<meta name="theme-color" content="#232A6B">
<link rel="icon" href="/assets/img/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${t.lang === 'en' ? `<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/sora-latin.woff2" as="font" type="font/woff2" crossorigin>
` : ''}<link rel="preload" as="style" href="${FONTS}">
<link rel="stylesheet" href="${FONTS}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="${FONTS}"></noscript>${preloadHero ? `\n<link rel="preload" as="image" href="${photoSrc('hero', H1)}" imagesrcset="${photoSrc('hero', H1)} ${H1}w, ${photoSrc('hero', H2)} ${H2}w" imagesizes="(min-width: 1080px) 520px, 100vw" fetchpriority="high">` : ''}
<link rel="stylesheet" href="/assets/css/style.css">
<script src="/assets/js/main.js" defer></script>${withSchema ? `\n<script type="application/ld+json">${schema(t, { faq })}</script>` : ''}`;
}
