// Single source of truth for the client's facts.
// Anything marked TODO/placeholder is listed in PLACEHOLDERS.md.

// Build flags: `--url=https://...` sets the site address, `--preview` makes a private client preview
// (every page noindex, robots.txt blocks all crawlers). Example: npm run build:preview -- --url=https://lakouz-preview.netlify.app
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
export const PREVIEW = process.argv.includes('--preview');
export const SITE_URL = arg('url') || 'https://lakouz.example'; // TODO: replace with the real domain before launch (used in canonical, OG, sitemap)

export const features = {
  // Upsell card "Online results, coming soon". Off until the client buys it.
  onlineResultsTeaser: false,
};

export const phones = {
  main: { e164: '+201128772929', display: '0112 877 2929' },      // Facebook
  radiology: { e164: '+201066007782', display: '0106 600 7782' }, // Google Maps
  lab: { e164: '+201080641444', display: '0108 064 1444' },       // Google Maps
};

// WhatsApp uses the lab number unless the client says otherwise.
export const WHATSAPP_NUMBER = '201080641444';

export const email = 'lakouz.radiology@gmail.com';
export const facebook = 'https://www.facebook.com/LakouzRadCenter/';
export const instagram = 'https://www.instagram.com/lakouz_lab/';

export const address = {
  ar: '40 شارع الجلاء، بجوار مجلس المدينة، الزقازيق، الشرقية',
  en: '40 El Galaa St., next to the City Council, Zagazig, Sharqia',
  street: '40 شارع الجلاء، بجوار مجلس المدينة',
  locality: 'الزقازيق',
  region: 'الشرقية',
  country: 'EG',
};

// TODO: replace with the exact Google Maps place link once the client confirms the pin.
const mapQuery = 'مركز لكوظ للأشعة، 40 شارع الجلاء، الزقازيق، الشرقية';
export const map = {
  embed: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`,
};

export const hours = {
  radiologyOpens: '08:00',
  labOpens: '08:30',
  closes: null, // unknown: shown as [يتأكد من المركز]
  days: null,   // unknown: shown as [يتأكد من المركز]
};

export const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Pages: key -> slug. Home is ''.
export const pages = [
  { key: 'home', slug: '' },
  { key: 'about', slug: 'about' },
  { key: 'radiology', slug: 'radiology' },
  { key: 'lab', slug: 'lab-tests' },
  { key: 'packages', slug: 'packages' },
  { key: 'preparation', slug: 'preparation' },
  { key: 'team', slug: 'team' },
  { key: 'articles', slug: 'articles' },
  { key: 'faq', slug: 'faq' },
  { key: 'contact', slug: 'contact' },
];

// Only these go in sitemap.xml and are indexable this round.
export const indexable = ['home', 'contact'];
