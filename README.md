# Falcon & Houbara Conservation

Static website of Dr. Adil Abdel Rahman Ali Ismail (DVM, MSc, PhD), served free by GitHub Pages at https://adilx17.github.io.

Plain HTML and CSS, no build step. Every page lives at `<address>/index.html`, for example `health/index.html` is served at `/health`.

- `assets/site.css`: site styles. `assets/hero.js`: homepage species slideshow.
- `images/`: species photographs (Wikimedia Commons; credits shown on each page).
- `404.html`: page shown for unknown addresses.

## Adding an owner note
Open the page (for example `community/index.html`), find `No published comments yet.` and replace that paragraph with your note, e.g.
`<p><strong>13 Dec 2026</strong> · Your note here.</p>`. Commit, and the site updates within a minute or two.

## Custom domain (later)
Settings → Pages → Custom domain, enter the domain, then add the DNS records GitHub shows at your registrar. GitHub creates a `CNAME` file here automatically. All links on the site start with `/`, so they keep working on the new domain.

## Arabic version
Arabic pages live under `ar/` with the same structure (for example `ar/health/index.html` is served at `/ar/health`). Every page has an English | العربية switch in the top menu. When you change an English page, change its Arabic twin too.
