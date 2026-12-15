# Lakouz Scan & Lab: website prompt for Claude Code

Copy everything between the two lines into Claude Code. Attach the 4 screenshots of the red Al Mokhtabar website together with it.

---

You are building the website for a real medical lab and radiology center in Zagazig, Egypt. In this round, build:

1. **The full homepage**, finished and polished.
2. **Every other page of the site** as a real page with its own URL, header and footer, but with a "coming soon" message in the body.

The client will review the homepage first. Once he approves it, we will fill the other pages.

### The client

- **Name (use exactly):** مركز لكوظ للأشعة والتحاليل الطبية
- **English name:** Lakouz Scan & Lab
- **Two units in one building:**
  - **Lakouz Radiology Center (مركز لكوظ للأشعة):** X-ray and CT scans are mentioned by patients. For the rest of the radiology services, use placeholders.
  - **Lakouz Lab (معمل لكوظ للتحاليل الطبية وأمراض الدم والمناعة):** medical tests, blood diseases (hematology) and immunology. It is on the floor above the radiology center.
- **About them (from their Facebook intro, rewrite it, don't copy):** the center brings together a group of professors and university faculty members from across Egypt to give patients the best care.
- **Address:** 40 شارع الجلاء، بجوار مجلس المدينة، الزقازيق، الشرقية. The lab is above the radiology center in the same building.
- **Phones:**
  - Main (Facebook): +20 11 28772929
  - Radiology (Google Maps): +20 10 66007782
  - Lab (Google Maps): +20 10 80641444
  Show all three clearly labeled. Use the lab number for the WhatsApp button unless I say otherwise.
- **Email:** lakouz.radiology@gmail.com
- **Facebook:** https://www.facebook.com/LakouzRadCenter/ (28K followers)
- **Hours:** the radiology center opens at 8:00 AM and the lab opens at 8:30 AM. Closing times are unknown, so use `[يتأكد من المركز]`.

Anything not listed above is unknown. Do not invent doctors' names, prices, test counts, years, branch counts, patient numbers or accreditations. Use clear placeholders like `[يضاف لاحقًا: ...]`.

**Do not show the Google rating.** The radiology center is rated 3.0 on Google and the lab has no reviews yet, so a rating would hurt. Leave reviews out of the homepage completely.

**What the client asked for and what he didn't:**
- He wants the center presented professionally and found first on Google and ChatGPT when people search in Arabic for "best medical lab in Zagazig" or "medical lab in Zagazig".
- He did **not** ask for online booking, an online results portal, or results sent to doctors.
  - Do not build a "view my results" login like the reference site has.
  - Every action is WhatsApp or a phone call.
  - You may add one small "Online results, coming soon" card, hidden behind a config flag, so we can offer it later as an upgrade.

### Brand: take it from the client's Facebook logo

The logo is the word "لكوظ" in bold navy Arabic calligraphy, with a small "مركز" above it, inside a circle with a sky blue swoosh. The Facebook cover uses the same two blues on white, with lab and microscope imagery.

- **Primary:** deep navy, around `#232A6B`, for the logo, headings and footer
- **Secondary:** bright sky blue or cyan, around `#2BA8E0`, for buttons, icons and highlights
- **Light tint:** very soft blue, around `#EAF6FC`, for section backgrounds
- **White** for the main background
- **No red.** The reference site is red, but Lakouz must use its own blue identity.

Make a clean SVG text logo placeholder in this style that is easy to swap for the real logo file. Check that all text passes WCAG AA contrast.

### Design reference: the 4 attached screenshots

The attached screenshots are the homepage of **Al Mokhtabar** (almokhtabar.com), Egypt's biggest lab chain and a competitor with a branch in Zagazig. Use them as the reference for **layout quality and section structure**: a calm modern hero with a stats row, clean cards, generous white space, rounded corners, a mobile layout with big tappable buttons, a strong colored call to action band, and a tidy footer.

Do **not** copy its text, photos, logo, red colors or exact layout. Lakouz has to look like its own brand, in navy and sky blue.

Other competitor sites to glance at for the bar we must meet (do not copy them either):
- https://alfalaboratory.com/
- https://cairoscan.com.eg/
- https://alfascan.com/
- https://nilescanandlabs.net/en/

### This site must look different from my other two clinic sites

I recently built two clinic sites, for Dr. Hatem El Nady (purple and magenta, dermatology) and Dr. Adham Hegazy (royal blue, dentist, a single doctor's clinic). Lakouz must not look like a recolor of those:

- **It's a diagnostic center, not one doctor's clinic.** The feel should be institutional, trustworthy and modern, like a medical brand, not a personal doctor page.
- **The hero** should lead with the two services side by side (الأشعة and التحاليل), not with one doctor's photo.
- **Use a different Arabic font** from those two sites. Try IBM Plex Sans Arabic or Noto Kufi Arabic for headings with a clean body font.
- **Use different section shapes:**
  - a split "two departments" block
  - a horizontal scrolling row of test categories on mobile
  - a "before your test" preparation strip
  - a full width call to action band

### Site map (build all of these pages)

Arabic is the default at `/` and English is at `/en/`. Build every page in both languages. The header language switch takes you to the same page in the other language.

| Page | Arabic path | Content this round |
|---|---|---|
| Home | `/` | Full design |
| About | `/about/` | Coming soon |
| Radiology | `/radiology/` | Coming soon |
| Lab tests | `/lab-tests/` | Coming soon |
| Health packages | `/packages/` | Coming soon |
| Test preparation guide | `/preparation/` | Coming soon |
| Doctors and team | `/team/` | Coming soon |
| Health articles | `/articles/` | Coming soon |
| FAQ | `/faq/` | Coming soon |
| Contact | `/contact/` | Coming soon, but show the address, phones, map and WhatsApp |

Every "coming soon" page uses one shared template:
- the real header and footer
- the page title
- one line, "الصفحة دي هتكون متاحة قريبًا"
- one line about what the page will contain
- a WhatsApp button and a back-to-home link

Keep it nicely designed, not an empty error page. Add `noindex` to coming soon pages so Google doesn't index empty pages.

### Homepage sections (in this order)

1. **Top bar:** the three phone numbers and the language switch.
2. **Header:**
   - logo
   - nav: الرئيسية، الأشعة، التحاليل، الباقات، تعليمات التحاليل، عن المركز، تواصل معنا
   - a "تواصل على واتساب" button
   - sticky on mobile with a burger menu
3. **Hero:**
   - an Arabic headline about accurate diagnosis in one place in Zagazig, written fresh by you
   - one supporting line about radiology and lab tests under one roof with a team of professors
   - two buttons: "احجز على واتساب" and "اتصل بنا"
   - an image placeholder showing lab and imaging equipment
4. **Trust row:** نخبة من الأساتذة، أشعة وتحاليل في مكان واحد، قلب الزقازيق بجوار مجلس المدينة، [رقم يضاف لاحقًا]. Use only real facts. The fourth is a placeholder.
5. **Two departments block:** a large card for الأشعة and a large card for التحاليل الطبية. Each has a short description, 4 to 6 service chips and a button to its (coming soon) page.
   - Radiology chips: X-ray, CT, plus `[يتأكد]` placeholders for ultrasound, MRI, mammography and DEXA
   - Lab chips: blood tests, hematology, immunology, hormones, vitamins, plus `[يتأكد]` placeholders
6. **Popular tests:** a horizontally scrollable row of 6 to 8 common test categories (صورة دم كاملة، سكر تراكمي، وظائف كبد، وظائف كلى، فيتامين د، غدة درقية). Each opens WhatsApp with the test name in the message. No prices.
7. **Before your test:** 4 short preparation tips, such as fasting for some tests, bringing the doctor's referral, previous results and an ID. Mark them `[يتأكد من المعمل]` and link to the preparation page.
8. **Health packages teaser:** 3 placeholder package cards with no names or prices, and a "قريبًا" badge linking to `/packages/`.
9. **Call to action band:** full width navy band with one line and a big WhatsApp button.
10. **Location and hours:** address, embedded Google Map, directions button, the hours with placeholders for closing times, and a note that the lab is on the floor above the radiology center.
11. **Footer:** logo, short about line, links to all pages, three phones, email, Facebook, copyright.
12. **Floating WhatsApp button** on every page, bottom left (RTL), opening `https://wa.me/201080641444?text=` with a short prefilled message like "السلام عليكم، عايز أستفسر عن تحليل في مركز لكوظ".

### SEO and AI search (this is the main thing the client is paying for)

- **Homepage `<title>` (Arabic):** about the best medical lab and radiology center in Zagazig. Write it naturally.
- **Meta description:** targets "أفضل معمل تحاليل في الزقازيق" and "معمل تحاليل الزقازيق".
- **Use those phrases naturally** in the H1, the intro and the departments block, with no keyword stuffing.
- **Headings:** one `<h1>` per page and logical `<h2>`s.
- **JSON-LD:** a `MedicalOrganization` for the center, plus `MedicalClinic` (or `DiagnosticLab`) entries for the lab and the radiology center. Include name, address, the three phone numbers, email, sameAs (Facebook), and opening hours with placeholders. No aggregateRating.
- **Social and search tags:** Open Graph and Twitter tags with an absolute image URL, `hreflang` between Arabic and English, and a `sitemap.xml` and `robots.txt` that include only the homepage and contact page for now.
- **Speed:** fast on mobile data, with no heavy libraries and lazy loaded images.
- **Accessibility:** alt text on every image, visible focus states, tap targets of at least 44px.

### Medical content rules

- No guarantees like "100% accurate" or "fastest results in Egypt".
- No prices or offers until I confirm them.
- No patient photos and no fake reviews.

### Technical

- Plain HTML, CSS and a little vanilla JS (or Tailwind via CDN). One shared CSS file and shared header and footer partials, so every page stays consistent. Build each section as a clean block so it can become a WordPress theme later.
- Image placeholders should be soft blue gradient blocks with a label. No stock photos of real people.
- Mobile first. Design at 375px, then make it look great at 1440px.

### Deliverables

1. The full site folder (Arabic at `/`, English at `/en/`, all pages above).
2. `PLACEHOLDERS.md` listing everything we need from the client:
   - the logo file
   - photos of the building, devices and team
   - closing hours
   - the full radiology and lab service list
   - doctors' names and titles
   - packages
   - preparation rules
   - which phone should be on WhatsApp
3. Screenshots of the homepage at 375px and 1440px, plus one coming soon page.

Then stop and wait for my review.

---
