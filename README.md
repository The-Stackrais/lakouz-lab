# Lakouz Scan & Lab website

A static site in plain HTML, CSS and vanilla JS, with no frameworks and no npm dependencies. Arabic is at `/` and English at `/en/`.

```
npm run build   # generate ./site from ./src
npm run serve   # preview at http://localhost:4173
npm run shots   # screenshots into ./screenshots (needs Chrome or Edge)
npm run og      # re-render the social share image from tools/og.html
npm run logo    # rebuild logo.webp/png, favicon and app icon from brand/logo-source.png
npm run resize  # make smaller WebP photos: npm run resize -- brand/photo-src/hero-1920.webp 1200 0.78 src/assets/img/photos/hero-1200.webp
```

`./site` is the deployable folder. Upload it as is.

The pages use root paths (`/assets/...`, `/en/`), so they must be served with `./site` as the web root. Opening `index.html` by double-click (`file://`) won't load the styles. VS Code's Live Server ("Go Live") is already set up for this in `.vscode/settings.json`.

## Where things live
| What | File |
|---|---|
| Client facts (phones, address, hours, WhatsApp number, domain, feature flags) | `src/config.mjs` |
| All text, Arabic and English | `src/content.mjs` |
| Shared `<head>`, header, footer, JSON-LD | `src/partials/` |
| Homepage blocks (one file per section) | `src/sections/` |
| Styles / JS | `src/assets/css/style.css`, `src/assets/js/main.js` |

Every section is a self-contained function that returns HTML. For WordPress, each one maps to a `template-parts/*.php` file, and `config.mjs` / `content.mjs` map to theme options or ACF fields.

Open items for the client are listed in [PLACEHOLDERS.md](PLACEHOLDERS.md).

## Sharing a preview link with the client

1. `npm run build:preview -- --url=https://YOUR-PREVIEW-ADDRESS`
   This marks every page `noindex` and makes `robots.txt` block all crawlers, so the preview never shows up on Google.
2. Upload the `site` folder to a static host, for example Netlify Drop (https://app.netlify.com/drop, drag the folder in) or Cloudflare Pages.
3. All links in the built pages are relative, so `site` works from a domain root, from a subfolder, or from GitHub Pages (`the-stackrais.github.io/lakouz-lab/`).
4. Before the real launch, run the normal `npm run build` with the real domain in `SITE_URL` (or `--url=`).

### GitHub Pages

1. `npm run build:preview -- --url=https://the-stackrais.github.io/lakouz-lab`
2. Commit and push `site/` to `main`. The workflow in `.github/workflows/pages.yml` publishes the folder as it is, with no build step.
3. One time only, in the repo on GitHub: Settings, Pages, Source, choose **GitHub Actions**.
