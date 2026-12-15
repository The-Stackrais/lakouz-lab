# What we still need from the client

Everything below is shown on the site as an amber `[يتأكد]` / `[يضاف لاحقًا: …]` tag or a soft-blue image block, so nothing is invented. Once the client sends it, update `src/config.mjs` (facts) or `src/content.mjs` (text) and run `npm run build`.

## 1. Brand
- [x] **Logo**: received. The source is `brand/logo-source.png` (logo on white). `npm run logo` makes `logo.webp/png`, `favicon.png` and `apple-touch-icon.png`, and `npm run og` re-renders the share image. A vector (SVG/AI/PDF) from the client would make it sharper.

## 2. Photos (no patient photos)
The site currently uses **temporary stock photos** from Unsplash (free license, no attribution needed) of generic labs and equipment, with no identifiable people. They are **not the client's center**, so we should swap them for real photos before launch. Replace the files in `src/assets/img/photos/`, keeping the same names (two widths each, WebP):

| File | Where it shows | Real photo we need |
|---|---|---|
| `hero-*.webp` | Homepage hero background | Inside the lab, wide shot |
| `about-*.webp` | About section | Reception / entrance of the center |
| `radiology-*.webp` | Radiology card, radiology page | Their CT / X-ray room |
| `lab-*.webp` | Lab card, lab page | Lab bench / analysers |
| `xray-*.webp` | Faint texture in "before your test" | Any X-ray film (optional) |
| `pkg-1/2/3-*.webp` | Package cards | Package visuals (optional) |
| `art-1/2/3-*.webp` | Health article cards on the homepage | One picture per article (CT room, blood sample, lab tubes). For now they are copies of xray, pkg-3 and lab. |
| `cta-*.webp` | WhatsApp band background | Any lab close-up (optional) |

- [ ] Building front and entrance
- [ ] Team photos, if they want them on the Team page

## 3. Hours
- [ ] **Closing time** of the radiology center (it opens at 8:00 AM)
- [ ] **Closing time** of the lab (it opens at 8:30 AM)
- [ ] **Working days.** Is the center open on Friday? Are there any days off?
- These also need to be filled in the JSON-LD (`hours.closes` and `hours.days` in `src/config.mjs`). Until then, Google will show a warning on the structured data.

## 4. Services
- [ ] **Full radiology list.** Confirm or remove: ultrasound (سونار), MRI (رنين), mammography (ماموجرام), DEXA. X-ray and CT are confirmed.
- [ ] **Full lab test list.** Confirm: urine and stool tests, plus anything else (hormones and vitamins are shown as available; please confirm).
- [ ] Confirm that the 8 "popular tests" are all done in-house: CBC, HbA1c, liver, kidney, vitamin D, TSH, lipids, ferritin.

## 5. Team
- [ ] Doctors' names, titles and universities (for the Team page and for SEO)
- [ ] Head of radiology and head of the lab

## 6. Packages
- [ ] Package names, what each one includes, and prices (only if the client wants prices shown)

## 7. Preparation rules (from the lab)
- [ ] Fasting: which tests need it, and for how many hours
- [ ] What to bring: referral, previous results, ID. Confirm this list.
- [ ] Any radiology preparation (contrast CT, etc.)
- [ ] **Health articles.** The homepage shows three article teasers (contrast CT prep, CBC, fasting before a test). They are drafts. A doctor at the center should review each one before the full articles are written and published.

## 7b. Results
- [ ] **How patients receive results**: paper pickup, WhatsApp, or both? And roughly when? This is step 4 of the "your visit" timeline on the homepage.

## 8. Contact
- [ ] **Which number should be on WhatsApp?** The site currently uses the lab number **0108 064 1444** (`WHATSAPP_NUMBER` in `src/config.mjs`).
- [ ] **The exact Google Maps pin.** The map currently searches by name and address. A share link to the right place would be better.

## 9. Trust row
- [ ] One real number for the 4th trust card, for example years of experience or tests performed. If there's no reliable number, we'll replace the card with another fact.

## 10. Before launch (our side)
- [ ] Real domain. Replace `SITE_URL` in `src/config.mjs` (currently `https://lakouz.example`), rebuild, then submit `sitemap.xml` in Google Search Console.
- [ ] Create or claim both Google Business profiles (radiology and lab) and make sure the name, address and phone match the site exactly.
- [ ] When a page is filled in, add its key to `indexable` in `src/config.mjs` so it drops `noindex` and enters the sitemap.

## Optional upsell
- "Online results, coming soon" card: built but hidden. Turn it on with `features.onlineResultsTeaser = true` in `src/config.mjs`.
