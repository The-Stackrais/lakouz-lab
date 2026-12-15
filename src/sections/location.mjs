import { phones, map, wa } from '../config.mjs';
import { tbcTag } from '../lib.mjs';
import { icon } from '../icons.mjs';
import { secHead } from './_head.mjs';

export function location(t, { headingTag = 'h2', showHead = true } = {}) {
  const l = t.home.location;
  const tbc = tbcTag(l.tbcCenter);
  const phoneRows = ['radiology', 'lab', 'main']
    .map((k) => `<li><a class="loc__phone" href="tel:${phones[k].e164}"><span class="loc__phone-lbl">${t.phoneLabels[k]}</span><span class="loc__phone-num" dir="ltr">${phones[k].display}</span>${icon('phone')}</a></li>`)
    .join('');
  return `<section class="sec loc" id="location" aria-labelledby="loc-h">
  <div class="container">
    ${showHead ? secHead({ id: 'loc-h', eyebrow: l.eyebrow, title: l.h2 }) : `<h2 id="loc-h" class="sr-only">${l.h2}</h2>`}
    <div class="loc__grid">
      <div class="loc__card">
        <div class="loc__block">
          <h3 class="loc__h">${l.addressLabel}</h3>
          <p class="loc__addr">${t.address}</p>
          <p class="loc__note">${l.floorNote}</p>
        </div>
        <div class="loc__block">
          <h3 class="loc__h">${l.hoursLabel}</h3>
          <dl class="hours">
            <div><dt>${l.radiologyHours}</dt><dd>${l.opens} <strong>${l.radOpen}</strong> ${l.closes} ${tbc}</dd></div>
            <div><dt>${l.labHours}</dt><dd>${l.opens} <strong>${l.labOpen}</strong> ${l.closes} ${tbc}</dd></div>
            <div><dt>${l.days}</dt><dd>${tbc}</dd></div>
          </dl>
        </div>
        <div class="loc__block">
          <h3 class="loc__h">${l.phonesLabel}</h3>
          <ul class="loc__phones">${phoneRows}</ul>
        </div>
        <div class="loc__btns">
          <a class="btn btn--navy" href="${map.directions}" target="_blank" rel="noopener">${l.directions}</a>
          <a class="btn btn--primary" href="${wa(t.waMsg.general)}" target="_blank" rel="noopener">${icon('whatsapp')}${t.waShort}</a>
        </div>
      </div>
      <div class="loc__map">
        <iframe src="${map.embed}" title="${l.mapTitle}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </div>
  </div>
</section>`;
}
