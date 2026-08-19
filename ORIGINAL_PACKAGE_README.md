# United Social Services Inc. (USS) Fundraising Website

Visual-enhanced final package prepared August 19, 2026.

Live website: https://uss-fundraising.lewissteve552686.chatgpt.site

## This revision

- Restores the full-bleed hero photograph and carousel layer on every page.
- Keeps image rotation, progress, arrows, dots and content reveal motion enabled across device motion settings.
- Adds stronger card, panel, image, campaign and button hover feedback without a heavy animation library.
- Preserves the larger official transparent logo and proportional organization heading/subheading.
- Keeps carousel delivery lightweight by rendering one active image and preloading only the next image.
- Rechecks all 15 public routes, Mission, Vision, Core Values, the Safe–Supported–Stable motto and the $4,000,000 campaign language.
- Rechecks the Zeffy donation, registry, social, email, telephone and address destinations.

## Package contents

- `website-source/` — complete production source, optimized local images and automated tests.
- `brand-assets/USS_Official_Logo_Transparent.svg` — client-supplied transparent SVG logo.
- `documentation/` — source PDFs, approved content, link map, implementation checklist, photo sources and QA notes.

## Run and verify

Requires Node.js 22.13 or newer and npm.

```bash
cd website-source
npm ci
npm test
npm run dev
```
