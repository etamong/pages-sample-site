# pages-sample-site

A tiny static site used to test the **etamong-lab/pages × GitHub** source integration
(connect a repo → "Sync now" → served at `pages.etamong.com/<slug>/`).

- `index.html` — homepage
- `style.css` — root-level asset
- `assets/app.js`, `assets/logo.svg` — subfolder assets (verify nested paths survive the
  clone → deploy pipeline)

No build step — the folder is published as-is.
