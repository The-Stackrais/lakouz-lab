import { url, photo } from '../lib.mjs';
import { icon } from '../icons.mjs';
import { secHead } from './_head.mjs';

// Health articles teaser: three cards, each with its own photo (art-1..3, so they
// can be swapped later without touching the photos used elsewhere).
// The articles page is still "coming soon", so every card says so and links there.
export function articles(t) {
  const a = t.home.articles;
  const href = url(t.lang, 'articles');
  const cards = a.items
    .map((it, i) => `<a class="art" href="${href}">
        <span class="art__media">
          ${photo(`art-${i + 1}`, it.img, { sizes: '(min-width: 960px) 380px, (min-width: 640px) 50vw, 100vw' })}
          <span class="art__tag">${it.tag}</span>
        </span>
        <div class="art__body">
          <span class="art__soon">${a.badge}</span>
          <h3 class="art__title">${it.title}</h3>
          <p class="art__text">${it.text}</p>
          <span class="art__more">${a.more}<span class="art__arrow" aria-hidden="true">${icon('arrow')}</span></span>
        </div>
      </a>`)
    .join('');
  return `<section class="sec arts" id="articles" aria-labelledby="arts-h">
  <div class="container">
    ${secHead({ id: 'arts-h', eyebrow: a.eyebrow, title: a.h2, lead: a.p, link: { href, text: a.link } })}
    <div class="arts__grid">${cards}</div>
  </div>
</section>`;
}
