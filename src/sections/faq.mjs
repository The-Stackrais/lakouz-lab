import { phones, wa } from '../config.mjs';
import { url, fmt } from '../lib.mjs';
import { icon } from '../icons.mjs';
import { secHead } from './_head.mjs';

// FAQ teaser: native <details> accordion (no JS). Facts-only answers feed the FAQPage schema.
export function faq(t) {
  const f = t.home.faq;
  const items = f.items
    .map((it, i) => `<details class="faq__item"${i === 0 ? ' open' : ''}>
        <summary class="faq__q"><span>${it.q}</span><span class="faq__toggle" aria-hidden="true"></span></summary>
        <div class="faq__a"><p>${fmt(it.a, t.lang)}</p></div>
      </details>`)
    .join('');
  return `<section class="sec sec--tint faq" id="faq" aria-labelledby="faq-h">
  <div class="container faq__grid">
    <div class="faq__side">
      ${secHead({ id: 'faq-h', eyebrow: f.eyebrow, title: f.h2, lead: f.p })}
      <div class="faq__ask">
        <p class="faq__ask-title">${f.askTitle}</p>
        <p class="faq__ask-text">${f.askText}</p>
        <div class="faq__ask-btns">
          <a class="btn btn--primary" href="${wa(t.waMsg.general)}" target="_blank" rel="noopener">${icon('whatsapp')}${t.waShort}</a>
          <a class="btn btn--outline-light" href="tel:${phones.lab.e164}">${icon('phone')}<span dir="ltr">${phones.lab.display}</span></a>
        </div>
      </div>
      <a class="text-link" href="${url(t.lang, 'faq')}">${f.link}</a>
    </div>
    <div class="faq__list">${items}</div>
  </div>
</section>`;
}
