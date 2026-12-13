# TNEdraincare

A static six-page website for toilet odour, floor trap and drain servicing, using the same folder structure as the TNE Plumbing project.

## Open locally

Open `index.html` in a browser. No build step or package installation is required.

For a local server, run from this project folder:

```sh
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Contents

- `index.html` — website structure and content
- `styles.css` — responsive styling
- `scripts/main.js` — mobile navigation and WhatsApp enquiry flow
- `assets/` — original TNE logo, service photographs and an illustrative generated hero photograph
- `DESIGN-NOTES.md` — reference research, visual direction and image provenance
- `.nojekyll` — serves the files directly on GitHub Pages

## GitHub Pages

Commit and push this project to `CrimsonRedSky1/jack-toilet-website`.
Configure GitHub Pages to deploy from the `main` branch and `/ (root)` folder. No build command or `dist` directory is needed.

No custom domain is configured. Add the new site's domain once it has been confirmed; do not reuse the existing plumbing site's domain.

## Contacts and content

- Telephone: +65 6980 8000
- WhatsApp: +65 8503 7300 (from the original plumbing project)
- Email: plumbing@thongnian.com
- The enquiry form opens a prefilled WhatsApp message; it does not store data or send messages automatically.
- Pricing is quotation-based; no new warranties or testimonials have been invented.
- Fonts load from Google Fonts with system fallbacks.
- Motion includes a marquee, staggered entrances, scroll reveals and subtle desktop parallax. System reduced-motion preferences take priority. The visible motion control has been removed.
- Service accordions update their supporting photograph. Service links open dedicated pages with relevant enquiry defaults.

## References

- Client brief: separate TNE website for toilet odours, floor traps and drains.
- https://mouldgone.com/: specialist-service positioning and enquiry-led structure.
- https://tneplumbing.com/: company identity and contacts.

The original `jack-plumbing-website` project is unchanged. This repository is now the source for GitHub deployment; the earlier private Sites preview is a separate snapshot.

## Service pages and SEO

Five distinct, directly served pages are linked from the homepage, service menu, footer and related-service sections:

- `floor-trap-servicing-singapore/`
- `toilet-odour-removal-singapore/`
- `drain-cleaning-singapore/`
- `residential-toilet-odour-services/`
- `commercial-toilet-odour-services/`

Each has a unique title, description, H1, canonical URL, social metadata, service-specific content and FAQs, plus Service, BreadcrumbList and FAQPage structured data. The homepage includes the company’s Plumber and WebSite data. No ratings or prices are fabricated. Structured data does not guarantee enhanced search results or rankings.

`site-config.json` currently uses the repository’s expected GitHub Pages URL, `https://crimsonredsky1.github.io/jack-toilet-website/`. This is deployment configuration, not confirmation that the site is published. When a custom domain is chosen, update that URL and run:

```sh
python3 scripts/build-service-pages.py
```

This refreshes the static pages, homepage metadata, `sitemap.xml` and `robots.txt`. It uses only Python's standard library. GitHub Pages serves the generated HTML as-is; no build command is needed for deployment. Edit service copy in `scripts/service-pages.json`; the generator reuses the homepage header, icons, footer and enquiry form.

Submit the deployed sitemap through Search Console. A project-level `robots.txt` is not the host-root robots file on GitHub Pages; it becomes applicable at the domain root when deployed on a custom domain. The pages themselves contain no indexing restrictions.

## Icons

Phosphor duotone SVG assets are stored locally in `assets/icons/`, with their MIT license in `assets/icons/LICENSE`. Shared inline symbols use these assets without a third-party runtime. The browser and touch icons reuse the Thong Nian image from the original plumbing project.

## Brand architecture

TNEdraincare is the toilet, drain and mould-care service website operated by Thong Nian Engineering. TNEplumbing is its separate plumbing-services website, not the parent company. The shared company logo, contact details and existing plumbing review attributions remain intact. Detailed mould service pages and treatment claims have not been added; the current five service pages cover the established toilet and drain scope. The repository name and deployment URL are unchanged.

Reviews are manually selected entries reused from the TNE Plumbing project, attributed to Thong Nian Engineering and linked to Google. They do not use a live Google API. See DESIGN-NOTES.md for provenance.
