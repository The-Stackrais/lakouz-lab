import { url, photo, tbcTag } from '../lib.mjs';
import { secHead } from './_head.mjs';

const tags = (list, t) =>
  `<ul class="tags">${list
    .map((c) => `<li class="tag${c.tbc ? ' tag--tbc' : ''}">${c.t}${c.tbc ? ' ' + tbcTag(t.tbc) : ''}</li>`)
    .join('')}</ul>`;

function card(t, d, kind) {
  const isRad = kind === 'rad';
  return `<article class="dept dept--${kind}">
      <div class="dept__media">${photo(isRad ? 'radiology' : 'lab', d.imgAlt, { sizes: '(min-width: 900px) 580px, 100vw' })}</div>
      <div class="dept__body">
        <h3 class="dept__title">${d.title}${d.sub ? `<span class="dept__sub">${d.sub}</span>` : ''}</h3>
        <p class="dept__text">${d.text}</p>
        ${tags(d.chips, t)}
        <a class="btn ${isRad ? 'btn--primary' : 'btn--navy'} dept__cta" href="${url(t.lang, isRad ? 'radiology' : 'lab')}">${d.cta}</a>
      </div>
    </article>`;
}

export function departments(t) {
  const d = t.home.depts;
  return `<section class="sec sec--tint depts" id="departments" aria-labelledby="depts-h">
  <div class="container">
    ${secHead({ id: 'depts-h', eyebrow: d.eyebrow, title: d.h2, lead: d.intro })}
    <div class="depts__grid">
      ${card(t, d.radiology, 'rad')}
      ${card(t, d.lab, 'lab')}
    </div>
  </div>
</section>`;
}
