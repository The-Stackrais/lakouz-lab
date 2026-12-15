import { wa, phones } from '../config.mjs';
import { photo } from '../lib.mjs';
import { icon } from '../icons.mjs';
import { logoMark } from '../partials/logo.mjs';

// One rounded box inside the container. Text and buttons on the start side,
// a WhatsApp chat preview (decorative) and the two direct phone lines on the end side.
export function ctaBand(t) {
  const c = t.home.cta;
  const points = c.points.map((p) => `<li>${icon('check')}${p}</li>`).join('');
  const lines = ['radiology', 'lab']
    .map((k) => `<a class="cta__phone" href="tel:${phones[k].e164}">
          <span class="cta__phone-ico">${icon('phone')}</span>
          <span><small>${t.phoneShort[k]}</small><strong dir="ltr">${phones[k].display}</strong></span>
        </a>`)
    .join('');
  return `<section class="cta" aria-labelledby="cta-h">
  <div class="container">
    <div class="cta__box">
      <div class="cta__bg" aria-hidden="true">${photo('cta', '', { sizes: '(min-width: 1240px) 1176px, 100vw' })}</div>
      <div class="dots" aria-hidden="true"></div>
      <div class="cta__text">
        <p class="eyebrow eyebrow--light">${c.eyebrow}</p>
        <h2 id="cta-h" class="cta__title">${c.h2}</h2>
        <p class="cta__lead">${c.p}</p>
        <ul class="cta__points">${points}</ul>
        <div class="cta__btns">
          <a class="btn btn--primary btn--xl" href="${wa(t.waMsg.general)}" target="_blank" rel="noopener">${icon('whatsapp')}${c.btn}</a>
          <a class="btn btn--glass btn--xl" href="tel:${phones.main.e164}">${icon('phone')}${t.home.hero.call}</a>
        </div>
      </div>
      <div class="cta__side">
        <div class="chat" aria-hidden="true">
          <div class="chat__head">
            <span class="chat__avatar">${logoMark()}</span>
            <span class="chat__who"><strong>${t.name}</strong><small>${c.chatStatus}</small></span>
            <span class="chat__wa">${icon('whatsapp')}</span>
          </div>
          <div class="chat__body">
            <p class="chat__msg chat__msg--out">${t.waMsg.general}<span class="chat__ticks">${icon('check')}${icon('check')}</span></p>
            <p class="chat__msg chat__msg--in chat__typing"><span></span><span></span><span></span></p>
          </div>
        </div>
        <div class="cta__call">
          <p class="cta__call-h">${c.callLabel}</p>
          <div class="cta__phones">${lines}</div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
