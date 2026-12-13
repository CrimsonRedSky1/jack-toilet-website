# TNE odour care — second design direction

## References studied

The research covered One Page Love's current service listings, hero, hero-banner and call-to-action collections, with a focused review of the candidates below. It was a selection from the catalogue, not an exhaustive review of every archived website.

- [Mouldgone](https://mouldgone.com/): primary section reference. Announcement strip, service positioning, residential/commercial split, four-step journey, deeper treatment explanation, customer proof, FAQs and final enquiry. The live DOM exposes fade-up animations with staggered delays and parallax background containers. Its preloader remained visible in the inspection browser, so the full page's rendered motion could not be visually verified.
- [Marsden Lite](https://onepagelove.com/marsden-lite) and its [live demo](https://marsden-lite.vercel.app/): selected hero reference. A full-width trade-related photograph, large benefit-led headline, accent colour, primary quote action and direct phone contact. The TNE implementation uses original markup and CSS, not the template's code or photography.
- [Manna](https://onepagelove.com/manna): restrained typography and editorial spacing.
- [GEOFORM](https://onepagelove.com/geoform): considered its large typographic direction; rejected the fragmented lettering as too abstract for a local service.
- [Northeast Tomato](https://onepagelove.com/northeast-tomato): considered bold branding and motion; its illustrative food identity is not a fit for the service.
- [SafeStep hero](https://onepagelove.com/section/hero-lead-capture/safestep): considered a lead-capture approach; kept the full enquiry lower on the page to let the bathroom and service proposition lead.
- [Select26 hero](https://onepagelove.com/section/hero-lead-capture/select26): rejected its technical conference styling.
- [Soma hero](https://onepagelove.com/section/hero-banner/soma): considered a calmer direction; the product-oriented imagery is less relevant than a full bathroom photograph.
- [SUPORTE hero](https://onepagelove.com/section/hero-banner/suporte): considered the editorial typography; chose a more approachable local-service composition.

## Signature treatment

Deep teal (#093e42), pale aqua (#b7eae3) and white. DM Sans with selective DM Serif Display italic emphasis. Full-bleed photography, open editorial sections, a continuous four-step journey and a professional Phosphor duotone icon system.

The sequence follows the reference's service narrative without copying its statistics, awards, claims, warranties or treatment methods. The three customer reviews (WY Chong, keok choon seah and babablacksheep) are reproduced verbatim from the manually selected Google review set in the supplied local TNE Plumbing project's scripts/main.js. That project's review component displays five stars. They are attributed to Thong Nian Engineering's wider services and linked to its Google listing; they are not fetched through an API or independently reverified against Google in this revision. The former case study and equipment imagery have been removed to keep the service positioning distinct.

## Motion and interactions

- Looping announcement strip; the visible pause control and decorative hero seal were removed in the subsequent revision.
- Staggered hero entrance and one-time scroll reveals using IntersectionObserver.
- Gentle desktop hero parallax, scheduled with requestAnimationFrame.
- Image zoom on service-card hover.
- Native accessible service and FAQ disclosures; service panels update the adjacent image.
- Mobile menu closes on navigation and Escape; Escape restores focus.
- Home/commercial and service actions now lead to dedicated service pages, whose enquiry forms preselect the relevant property or issue.
- System `prefers-reduced-motion` takes priority without a visible motion control. Without JavaScript the content stays visible, native disclosures work and direct contact links remain available.
- WhatsApp form assembles a URL locally and navigates in the same tab to avoid popup blockers. It does not send a message automatically or store the enquiry.

## Image provenance

`assets/bathroom-hero.jpg` is illustrative AI-generated architectural photography, created with the built-in Image Generation tool, then encoded as a 334 KB JPEG for the website. It is not presented as a completed client job. The source PNG remains in the local Codex generated-images directory. All other photographs and the company logo are reused from the original local TNE Plumbing project.

Final image-generation prompt:

> Create a photorealistic architectural editorial photograph, a wide landscape 16:9 website hero image for a Singapore toilet and drain odour servicing company. Premium but believable modern Singapore condominium bathroom, immaculate white oval toilet clearly visible at right, pale cool grey stone wall and floor tiles, slim glass shower enclosure at far right with square stainless steel floor drain visible on floor, elegant floating oak vanity with white basin on right middle, one leafy green plant and soft daylight from a high frosted window. The LEFT HALF is deliberately quiet shadowed dark teal stone wall with generous empty space for white headline overlay added later in HTML; all fixtures composed mainly in the RIGHT HALF. Camera at bathroom doorway, wide 24mm architectural photography, natural straight vertical lines, tactile stone, clean atmospheric light, subtle cyan reflections, luxurious calm but realistic residential scale. No text, no letters, no logos, no people, no watermark, no split screen or UI. High resolution landscape composition.

## Deployment

Source stays at the repository root (`index.html`, `styles.css`, `scripts/main.js`, `assets/`), matching the plumbing project. No framework, build process, nested checkout or Sites publication was added for this revision. The earlier private Sites preview is not updated by these local changes.

## Service-page expansion

The residential and commercial subpages of Mouldgone informed the service-led structure: clear service introduction, symptoms or property context, scope, preparation, FAQs and enquiry. The copy, imagery, company details and claims are TNE-specific. Five static service pages now include unique SEO metadata and structured data; see README.md for the deployment URL configuration. Phosphor icons replace the initial hand-drawn shapes, and the existing Thong Nian favicon replaces the decorative browser icon.

## December 2026 navigation and ticker fix

The header navigation has its own stacking layer above the non-interactive scroll-progress line. The ticker has two identical, non-shrinking groups, each at least as wide as its container, so the 50% translation ends at the matching start of the second group. Hover and focus no longer pause it; the system reduced-motion preference remains supported. Desktop (1440px) and mobile (390px) previews were checked, including the service dropdown and drain-cleaning page.
