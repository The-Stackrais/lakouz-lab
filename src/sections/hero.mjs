import { phones, wa } from '../config.mjs';
import { photo } from '../lib.mjs';
import { icon } from '../icons.mjs';

// Photo hero: the CT room fills the background under a navy gradient; copy on one side,
// the lab photo in a frame with a glass card for the two departments on the other.
export function hero(t) {
  const h = t.home.hero;
  const facts = h.facts.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join('');
  return `<section class="hero" aria-labelledby="hero-h">
  <div class="hero__bg" aria-hidden="true">${photo('radiology', '', { eager: true, high: false, sizes: '100vw' })}<span class="hero__shade"></span><span class="dots"></span></div>
  <div class="container hero__inner">
    <div class="hero__copy">
      <p class="hero__eyebrow">${h.eyebrow}</p>
      <h1 id="hero-h" class="hero__title">${h.h1}</h1>
      <p class="hero__lead">${h.lead}</p>
      <div class="hero__btns">
        <a class="btn btn--primary btn--lg" href="${wa(t.waMsg.book)}" target="_blank" rel="noopener">${icon('whatsapp')}${h.book}</a>
        <a class="btn btn--glass btn--lg" href="tel:${phones.main.e164}">${icon('phone')}${h.call}</a>
      </div>
      <ul class="hero__facts">${facts}</ul>
    </div>
    <div class="hero__visual">
      <div class="hero__frame">${photo('hero', h.imgAlt, { eager: true, sizes: '(min-width: 1080px) 520px, 100vw' })}</div>
      <aside class="glass hero__card" aria-label="${h.glassLabel}">
        <p class="hero__card-label">${h.glassLabel}</p>
        <a class="hero__dept" href="#departments"><strong>${h.radTile}</strong><span>${h.radTileSub}</span></a>
        <a class="hero__dept" href="#tests"><strong>${h.labTile}</strong><span>${h.labTileSub}</span></a>
        <p class="hero__card-note">${h.floorCardText}</p>
      </aside>
    </div>
  </div>
</section>`;
}

// Shortcuts card on the hero's bottom edge.
export function quickAccess(t) {
  const q = t.home.quick;
  const items = q.items
    .map((it) => `<li><a class="quick__item" href="${it.href}"><span class="quick__ico">${icon(it.icon)}</span><span class="quick__txt"><strong>${it.title}</strong><span>${it.text}</span></span></a></li>`)
    .join('');
  return `<nav class="quick" aria-label="${q.label}">
  <div class="container"><ul class="quick__list">${items}</ul></div>
</nav>`;
}
