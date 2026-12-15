import { phones, email, facebook, instagram, wa, map } from '../config.mjs';
import { url } from '../lib.mjs';
import { icon } from '../icons.mjs';
import { logo } from './logo.mjs';

const MAIN = ['home', 'radiology', 'lab', 'packages', 'preparation'];
const MORE = ['about', 'team', 'articles', 'faq', 'contact'];
const CREDIT_URL = 'https://stackrais.com';

// Dark mesh footer: brand + social buttons, two link columns, contact column, credit bar.
// Only the channels the center actually uses are listed (Facebook, Instagram, WhatsApp, email).
export function footer(t) {
  const links = (keys) => keys.map((k) => `<li><a href="${url(t.lang, k)}">${t.nav[k]}</a></li>`).join('');
  const phoneItems = ['radiology', 'lab', 'main']
    .map((k) => `<li><a class="footer__phone" href="tel:${phones[k].e164}"><span>${t.phoneLabels[k]}</span><strong dir="ltr">${phones[k].display}</strong></a></li>`)
    .join('');
  const social = [
    [facebook, 'facebook', t.footer.facebook, true],
    [instagram, 'instagram', 'Instagram', true],
    [wa(t.waMsg.general), 'whatsapp', t.waShort, true],
    [`mailto:${email}`, 'mail', t.footer.email, false],
  ]
    .map(([href, ic, label, ext]) => `<li><a class="social" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''} aria-label="${label}">${icon(ic)}</a></li>`)
    .join('');
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="footer__bg" aria-hidden="true"><span class="dots"></span><img class="footer__mark" src="/assets/img/logo.webp" alt="" width="240" height="224" loading="lazy"></div>
  <div class="container footer__grid">
    <div class="footer__brand">
      ${logo(t, url(t.lang, 'home'), 'brand--light')}
      <p class="footer__about">${t.footer.about}</p>
      <p class="footer__label">${t.footer.follow}</p>
      <ul class="socials">${social}</ul>
    </div>
    <nav class="footer__col" aria-label="${t.footer.pages}">
      <h2 class="footer__h">${t.footer.pages}</h2>
      <ul class="footer__links">${links(MAIN)}</ul>
    </nav>
    <nav class="footer__col" aria-label="${t.footer.more}">
      <h2 class="footer__h">${t.footer.more}</h2>
      <ul class="footer__links">${links(MORE)}</ul>
    </nav>
    <div class="footer__col footer__contact">
      <h2 class="footer__h">${t.footer.contact}</h2>
      <ul class="footer__phones">${phoneItems}</ul>
      <a class="footer__addr" href="${map.directions}" target="_blank" rel="noopener"><span>${t.footer.address}</span>${t.address}</a>
      <a class="footer__mail" href="mailto:${email}" dir="ltr">${email}</a>
    </div>
  </div>
  <div class="container">
    <div class="footer__bottom">
      <p>© ${year} ${t.name}. ${t.footer.rights}</p>
      <p class="credit">${t.footer.credit} <a href="${CREDIT_URL}" target="_blank" rel="noopener" title="stackrais.com">Stackrais</a></p>
    </div>
  </div>
</footer>
<a class="wa-float" href="${wa(t.waMsg.general)}" target="_blank" rel="noopener" aria-label="${t.waFloat}">${icon('whatsapp')}</a>`;
}
