// One consistent section header: small label, h2, optional lead and a plain "view all" link.
export function secHead({ id, eyebrow, title, lead = '', link = null, light = false, center = false }) {
  const cls = ['sec__head', link ? 'sec__head--row' : '', center ? 'sec__head--center' : ''].filter(Boolean).join(' ');
  return `<div class="${cls}">
      <div class="sec__head-main">
        <p class="eyebrow${light ? ' eyebrow--light' : ''}">${eyebrow}</p>
        <h2 id="${id}" class="sec__title">${title}</h2>
        ${lead ? `<p class="sec__lead">${lead}</p>` : ''}
      </div>
      ${link ? `<a class="text-link${light ? ' text-link--light' : ''}" href="${link.href}">${link.text}</a>` : ''}
    </div>`;
}
