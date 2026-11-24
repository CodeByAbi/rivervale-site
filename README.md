# Rivervale Shared House

Marketing site for Rivervale Shared House, a short-stay shared house in Rivervale, WA 6103. Built for Menon Industries (company relationship: To be confirmed; the site currently contains no company content).

> **Status: early build.** Foundation, content model and asset pipeline exist. The page UI is still a placeholder (`src/app/page.tsx` renders only the title). Contact details are on hold, so no contact or booking channel is live.

## Overview

- **Purpose:** present the house and rooms honestly, build trust with prospective guests, and direct them to contact or booking channels.
- **Audience:** short-stay guests. Business partners: To be confirmed.
- **Business constraints:** no payment gateway; no on-site booking; no invented property facts, amenities or company claims; no stock or AI imagery presented as the property.
- **Source of truth:** Figma file `OBxqglUA3Dwhc13nj7X3pm`, summarised in [DESIGN_HANDOFF.md](DESIGN_HANDOFF.md). Build plan in [PLAN.md](PLAN.md).

## Features

### Implemented (verified in code)
- Next.js App Router project, TypeScript strict, Tailwind v4 design tokens (colours, fonts, radius, breakpoints, easing) in `src/app/globals.css`
- Typed content model with null-safe contact handling: `actions()` and `ctaCopy()` in `src/content/site.ts`, self-check via `npm run check:actions`
- Image pipeline: `figma-assets/` to resized WebP (480/768/1200/1500) in `public/img/` plus `src/generated/images.json`
- Security headers and `noindex` (headers, meta tag, `robots.txt`)
- Build-time denylist check for forbidden strings and contact/address patterns
- Fonts via `next/font` (Instrument Serif, Geist)

### In progress
- Home page sections (hero, intro, rooms, facilities, plan your stay, location, CTA). Copy and specs exist in `site.ts` and the handoff; components are not built.

### Planned
- Room pages `/rooms/[slug]` (5), lightbox gallery, `/privacy`, `not-found`
- Motion (hero reveal, section reveals, room tile hover, lightbox FLIP, route fade)
- Click-to-load map (CSP already allows openstreetmap.org)
- Sticky CTA bar, mobile nav, room rail
- Sitemap, JSON-LD, OG image, full accessibility and performance pass
- Contact and booking links (blocked on owner data)

## Tech stack

| Area | Tool | Purpose |
|---|---|---|
| Framework | Next.js 16.4.5, React 19.3 | App Router, static rendering |
| Language | TypeScript 5 (strict) | Typing |
| Styling | Tailwind CSS 4 (`@tailwindcss/turbopack`) | Tokens and utilities |
| Animation | `motion` 14 | Planned motion; not yet used in pages |
| Images | `sharp` | Resize, WebP, strip metadata |
| Lint | ESLint 9 + `eslint-config-next` | Linting |
| Browser tooling | `playwright` (dev) | Screenshots and QA |
| Hosting | Vercel | Deployment |

## Project structure

```
src/app/            layout, page, robots, globals.css (tokens)
src/content/site.ts all copy, contacts (nullable), rooms, actions()
src/generated/      images.json (generated; do not edit)
scripts/            process-images, grade-images, denylist-check, check-actions
public/img/         generated WebP (do not edit by hand)
figma-assets/       vetted source photos by room (input to the pipeline)
asset/              raw phone photos: untracked, never used on the site
asset-manifest.json alt text, role and quality per photo
DESIGN_HANDOFF.md   tokens, copy, layout, motion
PLAN.md PROGRESS.md DECISIONS.md CONTENT_TODO.md   working docs
```

## Getting started

**Prerequisites:** Node.js and npm (developed on Node 26, npm 11). Package manager is npm (`package-lock.json`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # runs images first, denylist after
npm start          # serve the production build
```

Other scripts: `npm run lint`, `npm run typecheck`, `npm run images`, `npm run grade` (colour-graded copies to `figma-assets-graded/`, gitignored), `npm run denylist` (add `-- --history` to scan git history), `npm run check:actions`.

No automated test suite exists yet.

## Environment variables

None are required or read by the code today. `.env*` is gitignored. If any are added later, document them here with placeholders only.

## Design direction

- Premium hospitality feel, clean modern layout, editorial typography (Instrument Serif display, Geist body)
- Palette: ink `#12182b`, paper `#f7f4ee`, sand `#e9e2d5`, stone `#635e53`, brass `#c98a2b`, brass-text `#8a5a12`. Brass is never used as text on light backgrounds.
- 2px image radius, 4:5 photo ratio
- Subtle motion only: `transform`/`opacity`/`clip-path`, 0.5/0.8/1.2s, honouring `prefers-reduced-motion`
- Responsive: mobile `<768`, tablet `768-1199`, desktop `>=1200`, content max 1320px
- Accessible: AA contrast (measured in the handoff), keyboard-operable lightbox (planned)

## Asset management

- Only photos in `figma-assets/<room>/` are used (common-areas, room-1, room-2, room-4, room-5, room-6; room 3 does not exist).
- To replace or add a photo: put it in `figma-assets/<room>/`, add its entry (alt text, role) to `asset-manifest.json`, run `npm run images`.
- `asset/` holds raw originals, including photos excluded for sensitivity. Never publish or reference them.
- All current photos are portrait and low resolution; landscape originals for the hero and room covers are wanted (see [CONTENT_TODO.md](CONTENT_TODO.md)).
- No stock or AI images. Logo: none (the wordmark is typographic).

## Security and privacy

Verified in the code:
- `next.config.ts` sets CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS and `X-Robots-Tag`; `poweredByHeader` is off.
- CSP uses `'unsafe-inline'` for scripts so pages stay static. A nonce or hash CSP is a future option.
- Site is `noindex` by meta, header and `robots.txt`.
- The street address is never published (suburb only).
- The build fails if the denylist finds forbidden strings or phone, email or street patterns.

Not applicable or not built: no forms, no analytics, no cookies, no stored visitor data. HTTPS is provided by Vercel. The privacy page does not exist yet, and its copy needs legal review.

## SEO and performance

Existing: pre-resized WebP at multiple widths, `next/image` with `unoptimized` (the pipeline does the work), static rendering, `lang="en-AU"`. Indexing is deliberately disabled.

Planned: `srcset` usage in components, sitemap, JSON-LD without a street address, OG image, Lighthouse pass. The working targets in [DECISIONS.md](DECISIONS.md) are mobile Performance >= 90, A11y/Best Practices/SEO >= 95, LCP < 2.5s, CLS < 0.1, TBT < 200ms. They are defaults, not a signed-off budget, and SEO scoring will conflict with `noindex`.

## Deployment

A skeleton is deployed to Vercel (`vercel deploy`; `.vercelignore` keeps raw folders out). Per [PROGRESS.md](PROGRESS.md) it was live at `rivervale-site.vercel.app`, noindex. Not re-verified here. Custom domain and production launch: Planned. The git repo has no remote.

## Roadmap

**Foundation**
- [x] Scaffold, tokens, fonts, security headers, noindex
- [x] Image pipeline, denylist check, content model

**UI/UX**
- [ ] Home sections, nav, footer, sticky CTA
- [ ] Room pages, lightbox, privacy, 404
- [ ] Motion and reduced-motion behaviour

**Content and assets**
- [ ] Owner: WhatsApp, email, phone, Airbnb URL (on hold)
- [ ] Owner: dining chair count, bed sizes, Room 1 bathroom type
- [ ] Landscape originals for hero and room covers
- [ ] Legal review of privacy copy

**Development**
- [ ] Wire `site.ts` into components
- [ ] Click-to-load map

**Testing and security**
- [ ] Playwright screenshots vs Figma at 390/768/1440
- [ ] Keyboard and screen-reader pass, Lighthouse, `npm audit`
- [ ] Denylist history scan decision (raw photos remain in git history)

**Deployment and launch**
- [ ] Remove `noindex`, add sitemap, domain, final review

## Contributing

- Read [CLAUDE.md](CLAUDE.md) and [AGENTS.md](AGENTS.md) first. This Next.js version differs from older releases; check `node_modules/next/dist/docs/`.
- Only claim what is visible in a photo or confirmed by the owner. Never invent or print contact details.
- Change copy and contacts in `src/content/site.ts` only. Components must use `actions()`, not raw nulls.
- Run `npm run lint && npm run typecheck && npm run build` before committing.
- Update PROGRESS, DECISIONS and CONTENT_TODO as work lands.
