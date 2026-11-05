# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## State of the repo

Next.js 16 App Router site (TypeScript strict, Tailwind v4, `motion`, `next/font`, `sharp`). No git remote. Commands: `npm run dev`, `npm run build` (runs `images` first, `denylist` after), `npm run lint`, `npm run typecheck`, `npm run denylist` (add `-- --history` to scan git history), `npm run images` (figma-assets to public/img + src/generated/images.json). Deployed with `vercel deploy`; `.vercelignore` keeps raw folders out.

## Read first

- [PLAN.md](PLAN.md): phased build plan (A scaffold → B build → C motion → D harden → E QA → F ship), decisions, known risks.
- [DESIGN_HANDOFF.md](DESIGN_HANDOFF.md): source of truth for tokens, breakpoints, components, final copy, image→slot mapping, motion spec, and what is deliberately unknown.
- Working logs to keep current: [PROGRESS.md](PROGRESS.md), [DECISIONS.md](DECISIONS.md), [CONTENT_TODO.md](CONTENT_TODO.md).

Priority on conflict: this file's hard rules > Figma > DESIGN_HANDOFF.md. Figma is reachable via the Figma MCP (`get_variable_defs` on `6:7`, `get_motion_context` on `7:11`, node IDs in handoff §1).

## Assets

- `asset/`: raw phone photos. **Untracked and gitignored** (staged deletions in git are intentional). Contains images excluded for sensitivity (door signage, wall notices with possible contact details). Never read from, copy, or reference `asset/` in site output; it still lives in git history, so owner decides on history rewrite.
- `figma-assets/<room>/`: the 42 vetted, metadata-stripped photos the site may use (`common-areas`, `room-1`, `room-2`, `room-4`, `room-6`). Rooms 3 and 5 do not exist by design.
- [asset-manifest.json](asset-manifest.json): per-image `alt`, role, source, quality. Alt text for the site comes from here. Planned `scripts/process-images.mjs` reads `figma-assets/` + this manifest and emits resized WebP + blur placeholders + a generated manifest.
- [ASSET_REPORT.md](ASSET_REPORT.md): hero/cover picks and quality caveats. All photos are portrait and low-res; wide slots are centre crops.

## Content and privacy rules

- Only claim what is visible in photos. Handoff §9 lists unverified facts (prices, Wi-Fi, parking, ensuite, capacity, distances); do not invent them.
- Street address is never published; location is suburb-level only (Rivervale, WA 6103). Map iframe loads only on click.
- Contacts (WhatsApp, email, phone, Airbnb URL) are not yet known. Plan: nullable fields in `content/site.ts`; null hides the button; Airbnb null renders the disabled "link pending" state (`aria-disabled`). Never print or invent numbers/emails.
- Omit the Figma-only notes "Draft. To be reviewed before launch." and "Contact details will be added before launch." from the site; log them and the privacy copy (needs legal review) in CONTENT_TODO.
- Site is `noindex` (meta tag, `X-Robots-Tag`, robots.txt disallow) until launch.

## Design constraints that span many files

- Brass `#C98A2B` is for large elements, labels on ink, hover fills only. Never as text on light (2.67:1). Use `brass-text` `#8A5A12` on paper/sand. Secondary text is stone `#635E53` (the earlier `#6F6A5E` failed AA).
- Radius is 2px for photos, buttons, map. Photo aspect 4:5.
- Breakpoints: `<768` mobile, `768–1199` tablet (desktop layout, 40px margins, 2-col room tiles), `≥1200` desktop; content max 1320, centred.
- Motion: ease `cubic-bezier(0.22, 1, 0.36, 1)`; durations only 0.5/0.8/1.2s; animate `transform`/`opacity`/`clip-path` only. Four moments only (hero, once-only IO section reveals, room tile hover disabled under `(hover: none)`, lightbox FLIP) plus 0.5s route fade. Honour `prefers-reduced-motion`. No scroll hijack, mobile parallax, autoplay, or counters.
- Lightbox: ink background, `object-fit: contain`, focus trap and return, Esc/arrows/swipe, ≥44px labelled buttons.
- Routes planned: `/`, `/rooms/[slug]` ×5 (`generateStaticParams`), `/privacy`, `not-found`.
