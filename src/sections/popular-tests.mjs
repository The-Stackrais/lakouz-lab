import { wa } from '../config.mjs';
import { url, photo } from '../lib.mjs';
import { icon } from '../icons.mjs';
import { secHead } from './_head.mjs';

// Dark photo background. Split layout: a glass intro panel beside an indexed list of tests.
// Each row opens WhatsApp with the test name already in the message.
export function popularTests(t) {
  const s = t.home.tests;
  const rows = s.items
    .map(
      (it, i) => `<li><a class="test" href="${wa(t.waMsg.test(`${it.name} (${it.abbr})`))}" target="_blank" rel="noopener">
        <span class="test__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <div class="test__info">
          <span class="test__abbr" dir="ltr">${it.abbr}</span>
          <h3 class="test__name">${it.name}</h3>
          <p class="test__text">${it.text}</p>
        </div>
        <span class="test__go">${icon('whatsapp')}<span class="sr-only">${s.ask}</span></span>
      </a></li>`
    )
    .join('');
  return `<section class="sec tests" id="tests" aria-labelledby="tests-h">
  <div class="tests__bg" aria-hidden="true">${photo('lab', '', { sizes: '100vw' })}</div>
  <div class="container tests__wrap">
    <div class="tests__panel">
      <div class="dots" aria-hidden="true"></div>
      ${secHead({ id: 'tests-h', eyebrow: s.eyebrow, title: s.h2, lead: s.p, light: true })}
      <div class="tests__actions">
        <a class="btn btn--primary" href="${wa(t.waMsg.general)}" target="_blank" rel="noopener">${icon('whatsapp')}${s.ask}</a>
        <a class="text-link text-link--light" href="${url(t.lang, 'lab')}">${t.home.depts.lab.cta}</a>
      </div>
    </div>
    <ul class="tests__list">${rows}</ul>
  </div>
</section>`;
}
