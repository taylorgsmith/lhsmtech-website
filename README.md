# lhsmtech-website

Website for LHSM Technologies Limited (https://lhsmtech.com).

Plain static HTML, CSS and a little JavaScript. There is no build step.

## Structure

- `index.html`, `pcs.html`, `services.html`, `about.html`, `careers.html`, `contact.html`: main pages
- `privacy.html`, `terms.html`, `cookies.html`: legal pages (drafts, not solicitor-reviewed)
- `404.html`: not-found page
- `assets/site.css`, `assets/site.js`: shared styles and behaviour
- `assets/fonts/`: self-hosted DM Sans and Manrope (SIL Open Font License)
- `assets/img/`: optimised images
- `_headers`: Cloudflare Pages security and cache headers
- `sitemap.xml`, `robots.txt`: search engine files

## Notes

- The header and footer are repeated in each page. Change them in every file.
- Cloudflare Pages serves `/pcs.html` at `/pcs`, so links and canonicals use the extensionless URLs.
- Hosting: Cloudflare Pages deploys the `main` branch to production. Other branches get preview deployments.
- Company details in the footer and on the About page must match the Companies House record.
- Cloudflare Web Analytics is switched on in the Cloudflare dashboard, not in this repo. The Cookies page describes it.
