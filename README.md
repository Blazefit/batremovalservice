# Bat Removal Service

Directory site for bat removal and bat exclusion companies. Built from the [Blazefit/directory-template](https://github.com/Blazefit/directory-template) (Eleventy + `site.config.json` + `listings.json`).

**Live (GitHub Pages):** https://blazefit.github.io/batremovalservice/

**Future custom domain:** https://batremovalservice.com (not live yet; do not add a `CNAME` file until the domain is owned)

## Quick Start

```bash
npm install
npm run build
npm run serve
```

Build output is in `_site/`.

## Configuration

Edit `site.config.json`:

| Field | Purpose |
| --- | --- |
| `siteName` / `serviceName` / `servicePlural` | Brand and copy |
| `niche` / `serviceTypes` | Niche label and common services shown on the home/about pages |
| `domain` + `basePath` | Canonical URL, sitemap, robots and form redirect URLs. Live site is `https://blazefit.github.io/batremovalservice/` |
| `contactEmail` | Address shown for corrections and the footer. Currently `directorylistingsdesk@outlook.com` until the bat domain is ready. The build refuses an empty address or one that contains `PLACEHOLDER`. |
| `forms` | Web3Forms endpoint, public access key, from-name and email subjects |
| `colors` | CSS variables injected in the base layout |
| `isDemo` | When `true`, shows the demo banner (keep `false` for this site) |

### Switching from GitHub Pages path to custom domain

When `batremovalservice.com` is ready, change **only** `site.config.json` (then rebuild/redeploy):

```json
{
  "domain": "https://batremovalservice.com",
  "basePath": ""
}
```

Optionally add a `CNAME` file with `batremovalservice.com` for GitHub Pages custom-domain DNS. **Do not add CNAME until the domain is owned.**

Current GitHub Pages settings:

```json
{
  "domain": "https://blazefit.github.io",
  "basePath": "/batremovalservice"
}
```

## Listings

Put real businesses in `listings.json` (JSON array). Ship with `[]` until data arrives. The build only generates state, city, and listing pages when listings exist, so empty data produces no empty location pages.

Each listing should include `services` (comma-separated), `source`, and `last_verified` so listing pages can show services offered, attribution, and verification date.

Example shape:

```json
[
  {
    "id": "acme-bat-removal-austin",
    "name": "Acme Bat Removal",
    "services": "Bat removal, Bat exclusion, Guano cleanup",
    "address": "123 Main St",
    "city": "Austin",
    "state": "TX",
    "zip": "78701",
    "phone": "(512) 555-0100",
    "website": "https://example.com",
    "description": "Local bat exclusion and cleanup.",
    "featured": false,
    "claimed": false,
    "source": "Google Maps",
    "source_url": "",
    "last_verified": "2026-03-01"
  }
]
```

## Forms

Claim listing, Get Featured and new-listing forms use [Web3Forms](https://web3forms.com/). Settings live in `site.config.json` → `forms`. Each form includes a `botcheck` honeypot and redirects to `https://blazefit.github.io/batremovalservice/thank-you/?type=featured|claim|listing`.

## Deploy

GitHub Actions builds on every push/PR to `main` and deploys to GitHub Pages on pushes to `main` (source: GitHub Actions).

```bash
npm run build
git add .
git commit -m "Update directory content"
git push origin main
```

## Project Structure

```
├── .github/workflows/deploy.yml
├── site.config.json
├── listings.json
├── build.js
├── .eleventy.js
└── src/
    ├── index.njk
    ├── _layouts/
    ├── _data/
    ├── css/
    ├── js/
    └── pages/
```

## License

MIT (same as the shared directory template)
