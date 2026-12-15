import { SITE_URL, phones, email, facebook, instagram, address, hours } from '../config.mjs';
import { url, absUrl } from '../lib.mjs';

// JSON-LD: MedicalOrganization (the center) + MedicalClinic (radiology) + DiagnosticLab (lab).
// No aggregateRating on purpose.
export function schema(t, { faq = false } = {}) {
  const base = SITE_URL.replace(/\/$/, '');
  const tbc = t.lang === 'ar' ? '[يتأكد من المركز]' : '[To confirm with the center]';
  const postal = {
    '@type': 'PostalAddress',
    streetAddress: t.lang === 'ar' ? address.street : '40 El Galaa St., next to the City Council',
    addressLocality: t.lang === 'ar' ? address.locality : 'Zagazig',
    addressRegion: t.lang === 'ar' ? address.region : 'Sharqia',
    addressCountry: address.country,
  };
  const hoursSpec = (opens) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: hours.days ?? tbc,       // TODO: replace placeholder with real days
    opens,
    closes: hours.closes ?? tbc,        // TODO: replace placeholder with real closing time
  });
  const home = absUrl(url(t.lang, 'home'));

  const graph = [
    {
      '@type': 'MedicalOrganization',
      '@id': `${base}/#organization`,
      name: t.name,
      alternateName: t.lang === 'ar' ? ['Lakouz Scan & Lab', 'مركز لكوظ'] : ['مركز لكوظ للأشعة والتحاليل الطبية', 'Lakouz'],
      description: t.footer.about,
      url: home,
      logo: absUrl('/assets/img/logo.png'),
      image: absUrl('/assets/img/og-image.png'),
      email,
      telephone: phones.main.e164,
      address: postal,
      areaServed: { '@type': 'City', name: t.lang === 'ar' ? 'الزقازيق' : 'Zagazig' },
      sameAs: [facebook, instagram],
      contactPoint: [
        { '@type': 'ContactPoint', contactType: 'customer service', name: t.phoneLabels.main, telephone: phones.main.e164, availableLanguage: ['ar', 'en'] },
        { '@type': 'ContactPoint', contactType: 'customer service', name: t.phoneLabels.radiology, telephone: phones.radiology.e164, availableLanguage: ['ar'] },
        { '@type': 'ContactPoint', contactType: 'customer service', name: t.phoneLabels.lab, telephone: phones.lab.e164, availableLanguage: ['ar'] },
      ],
      department: [{ '@id': `${base}/#radiology` }, { '@id': `${base}/#lab` }],
    },
    {
      '@type': 'MedicalClinic',
      '@id': `${base}/#radiology`,
      name: t.radiologyName,
      medicalSpecialty: 'Radiography',
      url: home,
      telephone: phones.radiology.e164,
      email,
      address: postal,
      parentOrganization: { '@id': `${base}/#organization` },
      openingHoursSpecification: [hoursSpec(hours.radiologyOpens)],
    },
    {
      '@type': 'DiagnosticLab',
      '@id': `${base}/#lab`,
      name: t.labName,
      medicalSpecialty: ['Hematologic', 'Pathology'],
      url: home,
      telephone: phones.lab.e164,
      email,
      address: postal,
      parentOrganization: { '@id': `${base}/#organization` },
      openingHoursSpecification: [hoursSpec(hours.labOpens)],
    },
  ];
  if (faq) {
    // Only answers that contain no placeholders go into the FAQPage schema.
    graph.push({
      '@type': 'FAQPage',
      '@id': `${home}#faq`,
      mainEntity: t.home.faq.items.filter((it) => it.schema).map((it) => ({
        '@type': 'Question',
        name: it.q,
        acceptedAnswer: { '@type': 'Answer', text: it.a },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}
