import { url, fmt, photo } from '../lib.mjs';
import { secHead } from './_head.mjs';

// "About / why Lakouz": photo + intro + the four trust points as a plain ruled list.
export function about(t) {
  const a = t.home.trust;
  const items = a.items
    .map((it) => `<li class="feat${it.placeholder ? ' is-ph' : ''}">
        <strong class="feat__title">${fmt(it.title, t.lang)}</strong>
        <span class="feat__text">${fmt(it.text, t.lang)}</span>
      </li>`)
    .join('');
  return `<section class="sec about" id="about" aria-labelledby="about-h">
  <div class="container about__grid">
    <div class="about__media">
      <div class="about__ph">${photo('about', a.img, { sizes: '(min-width: 960px) 540px, 100vw' })}</div>
      <p class="glass about__badge">${a.badge}</p>
    </div>
    <div class="about__body">
      ${secHead({ id: 'about-h', eyebrow: a.eyebrow, title: a.h2, lead: a.p })}
      <ul class="feats">${items}</ul>
      <a class="btn btn--navy" href="${url(t.lang, 'about')}">${a.link}</a>
    </div>
  </div>
</section>`;
}
