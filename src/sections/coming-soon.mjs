import { phones, wa } from '../config.mjs';
import { url, photo } from '../lib.mjs';
import { icon } from '../icons.mjs';

const PAGE_PHOTO = {
  about: 'about', radiology: 'radiology', lab: 'lab', packages: 'pkg-1', preparation: 'pkg-3',
  team: 'about', articles: 'pkg-2', faq: 'hero', contact: 'about',
};

// Shared "coming soon" block: breadcrumb, h1, the coming-soon line, what the page will hold,
// WhatsApp button and back-to-home link. `quick` adds the three phone cards below.
export function comingSoon(t, key, { quick = true } = {}) {
  const s = t.soon;
  const pg = s.pages[key];
  const phoneCards = ['radiology', 'lab', 'main']
    .map((k) => `<li><a class="qcard" href="tel:${phones[k].e164}"><span><span class="qcard__lbl">${t.phoneLabels[k]}</span><span class="qcard__num" dir="ltr">${phones[k].display}</span></span></a></li>`)
    .join('');
  return `<section class="soon" aria-labelledby="soon-h">
  <div class="container">
    <nav class="crumbs" aria-label="${s.breadcrumb}">
      <ol><li><a href="${url(t.lang, 'home')}">${t.nav.home}</a></li><li aria-current="page">${t.nav[key]}</li></ol>
    </nav>
    <div class="soon__card">
      <div class="soon__art">
        ${photo(PAGE_PHOTO[key], '', { sizes: '(min-width: 900px) 360px, 100vw' })}
      </div>
      <div class="soon__body">
        <span class="badge">${s.badge}</span>
        <h1 id="soon-h" class="soon__title">${pg.title}</h1>
        <p class="soon__line">${s.line}</p>
        <p class="soon__desc">${pg.desc}</p>
        <div class="soon__btns">
          <a class="btn btn--primary btn--lg" href="${wa(t.waMsg.general)}" target="_blank" rel="noopener">${icon('whatsapp')}${s.wa}</a>
          <a class="btn btn--ghost btn--lg" href="${url(t.lang, 'home')}">${s.back}</a>
        </div>
      </div>
    </div>
    ${quick ? `<div class="soon__quick"><p>${s.quick}</p><ul class="qcards">${phoneCards}</ul></div>` : ''}
  </div>
</section>`;
}
