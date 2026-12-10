# TNE Toilet & Drain Odour Care

A standalone static website for toilet odour, floor trap and drain servicing, using the same folder structure as the TNE Plumbing project.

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
- Motion includes a pausable marquee, staggered entrances, scroll reveals and subtle desktop parallax. System reduced-motion preferences take priority.
- Service accordions update their supporting photograph. Home and commercial links preselect the enquiry property type.

## References

- Client brief: separate TNE website for toilet odours, floor traps and drains.
- https://mouldgone.com/: specialist-service positioning and enquiry-led structure.
- https://tneplumbing.com/: company identity, contacts and drain-odour case study.

The original `jack-plumbing-website` project is unchanged. This repository is now the source for GitHub deployment; the earlier private Sites preview is a separate snapshot.
