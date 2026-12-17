import { pages, SITE_URL } from './config.mjs';

const slugOf = (key) => {
  const p = pages.find((x) => x.key === key);
  if (!p) throw new Error(`Unknown page: ${key}`);
  return p.slug;
};

// Root-relative URL of a page in a language.
export function url(lang, key) {
  const slug = slugOf(key);
  const prefix = lang === 'en' ? '/en/' : '/';
  return slug ? `${prefix}${slug}/` : prefix;
}

export const absUrl = (path) => SITE_URL.replace(/\/$/, '') + path;

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ADD = { ar: ' · يضاف لاحقًا', en: ' · to be added' };

// Turn {ph:x} / {add:x} / {tbc:x} markers into visible amber placeholder tags (HTML).
export function fmt(str, lang) {
  return String(str)
    .replace(/\{ph:([^}]+)\}/g, (_, x) => `<span class="tbc">[${x}]</span>`)
    .replace(/\{add:([^}]+)\}/g, (_, x) => `<span class="tbc">[${x}${ADD[lang]}]</span>`)
    .replace(/\{tbc:([^}]+)\}/g, (_, x) => `<span class="tbc">[${x}]</span>`);
}

// Same, as plain text (for attributes / meta).
export function fmtText(str, lang) {
  return String(str)
    .replace(/\{ph:([^}]+)\}/g, (_, x) => `[${x}]`)
    .replace(/\{add:([^}]+)\}/g, (_, x) => `[${x}${ADD[lang]}]`)
    .replace(/\{tbc:([^}]+)\}/g, (_, x) => `[${x}]`);
}

export const tbcTag = (text) => `<span class="tbc">[${text}]</span>`;

// Soft blue gradient image placeholder with a visible label.
export function ph(label, iconSvg = '', cls = '') {
  return `<div class="ph${cls ? ' ' + cls : ''}" role="img" aria-label="${esc(label)}">${iconSvg}<span class="ph__label">[${esc(label)}]</span></div>`;
}

// Responsive photo: WebP widths per photo (one width = no srcset). Stock photos for now: swap the files in
// assets/img/photos for the client's real photos. Photos that sit under a dark overlay (cta, lab-bg, xray)
// only need one small, low-quality file. Originals live in brand/photo-src; resize with `npm run resize`.
export const PHOTOS = {
  hero: [960, 1200], cta: [960], 'lab-bg': [640], xray: [640],
  radiology: [640, 1200], lab: [640, 1200], about: [640, 1200],
  'pkg-1': [480, 800], 'pkg-2': [480, 800], 'pkg-3': [480, 800],
  'art-1': [480, 800], 'art-2': [480, 800], 'art-3': [480, 800],
};
export const photoSrc = (name, w) => `/assets/img/photos/${name}-${w ?? PHOTOS[name][0]}.webp`;
// eager: above the fold. high (default when eager): also fetchpriority=high, for the LCP image only.
export function photo(name, alt, { sizes = '100vw', cls = '', eager = false, high = eager } = {}) {
  const [s, l] = PHOTOS[name];
  const set = l ? ` srcset="${photoSrc(name, s)} ${s}w, ${photoSrc(name, l)} ${l}w" sizes="${sizes}"` : '';
  return `<img${cls ? ` class="${cls}"` : ''} src="${photoSrc(name, s)}"${set} alt="${esc(alt)}" ${eager ? (high ? 'fetchpriority="high"' : 'loading="eager"') : 'loading="lazy"'} decoding="async">`;
}
