import { url, tbcTag } from '../lib.mjs';
import { secHead } from './_head.mjs';

export function preparation(t) {
  const p = t.home.prep;
  const steps = p.steps
    .map(
      (s, i) => `<li class="prep__step">
        <span class="prep__num" aria-hidden="true">0${i + 1}</span>
        <h3 class="prep__title">${s.title}</h3>
        <p class="prep__text">${s.text}</p>
        ${tbcTag(p.tbc)}
      </li>`
    )
    .join('');
  return `<section class="sec prep" id="prep" aria-labelledby="prep-h">
  <div class="container">
    <div class="prep__box">
      ${secHead({ id: 'prep-h', eyebrow: p.eyebrow, title: p.h2, lead: p.p, light: true, link: { href: url(t.lang, 'preparation'), text: p.link } })}
      <ol class="prep__steps">${steps}</ol>
    </div>
  </div>
</section>`;
}
