// The client's logo, generated from brand/logo-source.png by `npm run logo`
// (src/assets/img/logo.webp + logo.png, transparent outside the mark).
export function logoMark(cls = '') {
  return `<img class="logo-mark${cls ? ' ' + cls : ''}" src="/assets/img/logo.webp" alt="" width="240" height="224" decoding="async">`;
}

export function logo(t, href, cls = '') {
  return `<a class="brand${cls ? ' ' + cls : ''}" href="${href}" aria-label="${t.name}, ${t.nav.home}">
  ${logoMark()}
  <span class="brand__text"><span class="brand__l1">${t.logoLine1}</span><span class="brand__l2">${t.logoLine2}</span></span>
</a>`;
}
