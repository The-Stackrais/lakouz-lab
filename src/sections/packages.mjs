import { features } from '../config.mjs';
import { url, fmt, photo } from '../lib.mjs';
import { icon } from '../icons.mjs';
import { secHead } from './_head.mjs';

// Optional upsell card, only rendered when features.onlineResultsTeaser is true.
function onlineTeaser(t) {
  if (!features.onlineResultsTeaser) return '';
  const o = t.home.online;
  return `<div class="online">
      <span class="online__icon">${icon('phoneMobile')}</span>
      <div><p class="online__title">${o.title} <span class="badge">${o.badge}</span></p><p class="online__text">${o.text}</p></div>
    </div>`;
}

export function packages(t) {
  const p = t.home.packages;
  const href = url(t.lang, 'packages');
  const card = (n) => `<li><a class="pkg" href="${href}">
        <span class="pkg__media">${photo(`pkg-${n}`, p.cardImg[n - 1], { sizes: '(min-width: 720px) 380px, 100vw' })}<span class="badge pkg__badge">${p.badge}</span></span>
        <span class="pkg__body">
          <span class="pkg__title">${fmt(p.cardTitle, t.lang)}</span>
          <span class="pkg__text">${fmt(p.cardText, t.lang)}</span>
          <span class="pkg__link">${p.cardLink}</span>
        </span>
      </a></li>`;
  return `<section class="sec pkgs" aria-labelledby="pkgs-h">
  <div class="container">
    ${secHead({ id: 'pkgs-h', eyebrow: p.eyebrow, title: p.h2, lead: p.p, link: { href, text: p.link } })}
    <ul class="pkgs__grid">${[1, 2, 3].map(card).join('')}</ul>
    ${onlineTeaser(t)}
  </div>
</section>`;
}
