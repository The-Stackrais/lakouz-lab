import { phones, wa } from '../config.mjs';
import { url } from '../lib.mjs';
import { icon } from '../icons.mjs';
import { logo } from './logo.mjs';

const PHONE_ORDER = ['radiology', 'lab', 'main'];
const current = (k, key) => (k === key ? ' aria-current="page"' : '');

const LANGS = { ar: { name: 'العربية', code: 'ع', flag: 'eg' }, en: { name: 'English', code: 'EN', flag: 'gb' } };
const flag = (l) => `<img class="flag" src="/assets/img/flags/${LANGS[l].flag}.svg" alt="" width="22" height="15">`;
const CHEV = '<span class="chev" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M3 4.5 6 7.5 9 4.5"/></svg></span>';

// Language dropdown with flags (uses the same [data-dd] behaviour as the nav dropdowns).
function langSwitch(t, key) {
  const cur = LANGS[t.lang];
  const items = ['ar', 'en']
    .map((l) => `<li><a class="langdd__opt" href="${url(l, key)}" hreflang="${l}" lang="${l}"${l === t.lang ? ' aria-current="true"' : ''}>${flag(l)}<span>${LANGS[l].name}</span></a></li>`)
    .join('');
  return `<div class="langdd" data-dd>
      <button class="langdd__btn" type="button" aria-expanded="false" aria-controls="langdd-menu" aria-label="${cur.name}, ${t.langSwitchLabel}">${flag(t.lang)}<span class="langdd__name">${cur.name}</span><span class="langdd__code">${cur.code}</span>${CHEV}</button>
      <div class="langdd__menu" id="langdd-menu"><ul>${items}</ul></div>
    </div>`;
}

function topbar(t, key) {
  const phonesHtml = PHONE_ORDER.map((k) => {
    const p = phones[k];
    return `<li><a class="topbar__phone" href="tel:${p.e164}" aria-label="${t.callLabel(t.phoneLabels[k])} ${p.display}">${icon('phone')}<span class="topbar__lbl">${t.phoneShort[k]}</span><span class="topbar__num" dir="ltr">${p.display}</span></a></li>`;
  }).join('');
  return `<div class="topbar">
  <div class="container topbar__inner">
    <ul class="topbar__phones">${phonesHtml}</ul>
    ${langSwitch(t, key)}
  </div>
</div>`;
}

// Off-canvas drawer for mobile/tablet. Lives outside <header> (fixed positioning).
// --i on each item staggers the entrance animation.
function offcanvas(t, key, waHref) {
  let i = 0;
  const link = (k) => `<li style="--i:${i++}"><a href="${url(t.lang, k)}"${current(k, key)}>${t.nav[k]}</a></li>`;
  const links = t.navMenu
    .map((m) => (m.key ? link(m.key) : `<li class="oc__group"><p class="oc__group-h" style="--i:${i++}">${m.label}</p><ul>${m.items.map(([k]) => link(k)).join('')}</ul></li>`))
    .join('');
  const phoneRows = PHONE_ORDER.map((k) => {
    const p = phones[k];
    return `<li><a class="oc__phone" href="tel:${p.e164}">${icon('phone')}<span>${t.phoneLabels[k]}</span><span class="oc__num" dir="ltr">${p.display}</span></a></li>`;
  }).join('');
  const other = t.lang === 'ar' ? 'en' : 'ar';
  return `<div class="oc" id="mobile-menu" data-menu>
  <div class="oc__overlay" data-menu-close></div>
  <div class="oc__panel" role="dialog" aria-modal="true" aria-label="${t.menu}">
    <div class="oc__head">
      ${logo(t, url(t.lang, 'home'))}
      <button class="oc__close" type="button" data-menu-close aria-label="${t.closeMenu}">${icon('close')}</button>
    </div>
    <nav class="oc__nav" aria-label="${t.mainNav}"><ul class="oc__list">${links}</ul></nav>
    <div class="oc__block">
      <p class="oc__label">${t.home.location.phonesLabel}</p>
      <ul class="oc__phones">${phoneRows}</ul>
    </div>
    <div class="oc__foot">
      <a class="btn btn--primary btn--block" href="${waHref}" target="_blank" rel="noopener">${icon('whatsapp')}${t.waHeader}</a>
      <a class="oc__lang" href="${url(other, key)}" hreflang="${other}" lang="${other}">${flag(other)}<span>${t.otherLangName}</span></a>
    </div>
  </div>
</div>`;
}

// Floating glass bar. The first section of <main> slides up underneath it (see .site-header in CSS).
export function header(t, key) {
  const waHref = wa(t.waMsg.general);
  const nav = t.navMenu
    .map((m, n) => {
      if (m.key) return `<li class="nav__item"><a class="nav__top" href="${url(t.lang, m.key)}"${current(m.key, key)}>${t.nav[m.key]}</a></li>`;
      const on = m.items.some(([k]) => k === key);
      const items = m.items
        .map(([k, d, ic]) => `<li><a class="dd__link" href="${url(t.lang, k)}"${current(k, key)}><span class="dd__ico">${icon(ic)}</span><span class="dd__txt"><strong>${t.nav[k]}</strong><span>${d}</span></span></a></li>`)
        .join('');
      return `<li class="nav__item nav__item--dd" data-dd>
        <button class="nav__top${on ? ' is-current' : ''}" type="button" aria-expanded="false" aria-controls="dd-${n}">${m.label}${CHEV}</button>
        <div class="dd" id="dd-${n}"><ul class="dd__list">${items}</ul></div>
      </li>`;
    })
    .join('');
  return `<a class="skip" href="#main">${t.skip}</a>
${topbar(t, key)}
<header class="site-header" data-header>
  <div class="container">
    <div class="header__bar">
      ${logo(t, url(t.lang, 'home'))}
      <nav class="nav" aria-label="${t.mainNav}"><ul class="nav__list">${nav}</ul></nav>
      <div class="header__actions">
        <a class="btn btn--primary header__wa" href="${waHref}" target="_blank" rel="noopener">${icon('whatsapp')}<span class="header__wa-long">${t.waHeader}</span><span class="header__wa-short">${t.waShort}</span></a>
        <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="${t.menu}" data-burger><span class="burger__lines" aria-hidden="true"><span></span><span></span></span></button>
      </div>
    </div>
  </div>
</header>
${offcanvas(t, key, waHref)}`;
}
