import { fmt } from '../lib.mjs';
import { secHead } from './_head.mjs';

// "Your visit step by step": numbered timeline (vertical on mobile, horizontal on desktop).
export function journey(t) {
  const j = t.home.journey;
  const steps = j.steps
    .map((s, i) => `<li class="journey__step">
        <span class="journey__n" aria-hidden="true">${i + 1}</span>
        <div class="journey__body">
          <h3 class="journey__title">${s.title}</h3>
          <p class="journey__text">${fmt(s.text, t.lang)}</p>
        </div>
      </li>`)
    .join('');
  return `<section class="sec journey" aria-labelledby="journey-h">
  <div class="container">
    ${secHead({ id: 'journey-h', eyebrow: j.eyebrow, title: j.h2, lead: j.p, center: true })}
    <ol class="journey__list">${steps}</ol>
  </div>
</section>`;
}
