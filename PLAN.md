# Rivervale site build — plan

## Context
Implement Rivervale Shared House site (Next.js) from finished Figma (file OBxqglUA3Dwhc13nj7X3pm). Repo: `rivervale-site`, git, no remote. Has only docs, `asset/` (55 raw), `figma-assets/` (42 processed), `asset-manifest.json`. No code, no `CLAUDE.md`, no `scripts/`, no `content/`. Node 26, npm 11. Vercel CLI not installed/authenticated.

## Decisions made
- **CLAUDE.md**: user will add it. Gate: do not start Phase A until it exists. Re-read it for HARD RULES, denylist, budgets, motion rules.
- **Raw `asset/`**: `git rm -r --cached asset/`, add `asset/` to `.gitignore`. Files stay on disk. History still holds them; user decides later on history rewrite / private repo. Phase D history scan will flag it; document.
- Priority: CLAUDE.md HARD RULES > Figma > DESIGN_HANDOFF.md.

## Step 0 (first action on approval)
1. Confirm CLAUDE.md present; read it + DESIGN_HANDOFF.md (already read; tokens, copy, layout, motion in §2–8).
2. Untrack `asset/`, add `.gitignore` (node_modules, .next, .vercel, asset/, .env*).
3. Replace root `PLAN.md` (old Figma-session plan) content with this build plan; add `PROGRESS.md`, `DECISIONS.md`, `CONTENT_TODO.md`.
4. Load `figma:figma-design-to-code` skill, then `create_session`, `get_variable_defs` (6:7), `get_motion_context` (7:11).

## Phases
**A Scaffold**: Next.js App Router, TS strict, Tailwind with tokens from Figma vars (ink/paper/sand/stone #635E53/brass/brass-text/hairline; spacing, radius 2/4), `motion` lib, `next/font` Instrument Serif + Geist, `sharp`. `scripts/process-images.mjs`: read `figma-assets/`, strip metadata, widths + WebP, blurDataURL, emit generated manifest (alt from `asset-manifest.json`). `scripts/denylist-check.mjs` (denylist from CLAUDE.md; scans src/out/public + git history). Security headers in `next.config` (CSP, X-Frame, Referrer, Permissions-Policy, nosniff), noindex (meta + `X-Robots-Tag` + robots.txt disallow). Skeleton deploy to Vercel: not authenticated → stop sub-step, give `npm i -g vercel`, `vercel login`, `vercel link`, `vercel deploy`; continue locally. Commit.

**B Build**: `content/site.ts` (copy from Figma; contacts nullable: whatsapp/email/phone/airbnbUrl; null → button hidden, Airbnb → disabled "link pending" state; never print numbers). Omit "Draft. To be reviewed before launch." and "Contact details will be added before launch."; log them + privacy copy in CONTENT_TODO (legal review); log 4 highlights facts (kitchen, laundry, air con, dining) as "confirm with owner". Order: shell/Nav/Footer → Hero, Intro, Rooms (desktop grid / mobile snap rail), Highlights, Stay details, Location (click-to-load map iframe, suburb only), CTA → `/rooms/[slug]` ×5 (generateStaticParams, gallery from manifest, prev/next, lightbox with aria-labelled ≥44px buttons, focus trap, ESC, arrows, swipe) → `/privacy`, `not-found`. Mobile for non-Home/Room 1 derived from tokens; log in DECISIONS. After each section: Playwright screenshot 390+1440 vs Figma `get_screenshot`; fix drift. **Checkpoint after Home**: side-by-side + 5-line summary to user. Commit per phase.

**C Motion**: only 4 moments (hero clip-path/scale + line mask; IO section reveals once; room tile hover, off under `(hover: none)`; lightbox FLIP) + 0.5s route fade. Easing `cubic-bezier(.22,1,.36,1)`, 0.5/0.8/1.2s; transform/opacity/clip-path only. Test reduced-motion, 4× CPU throttle, mobile viewport; remove jank.

**D Harden**: metadata, sitemap, robots (noindex stays), JSON-LD no street address, OG image, favicon, a11y pass (contrast, focus, skip link, landmarks), perf pass, `npm audit`, denylist green, git-history scan.

**E QA**: `npm run build && npm start`; Playwright screenshots every route at 390/768/1440; Lighthouse mobile on `/` and one room vs CLAUDE.md budgets; click-test links, button states, lightbox by keyboard.

**F Ship**: prod deploy to `*.vercel.app` (noindex) if authenticated, else exact commands. Write README, CONTENT_TODO, SECURITY, final report (URL, Lighthouse, honest weaknesses).

## Known risks
- Photos portrait, ≤2048px; hero soft at 1440 (handoff §11). Budgets may need documented exceptions.
- Room 4 gallery repeats cover (handoff §5/13).
- Vercel auth missing; push to origin not done unless asked (outward-facing).

## Verification
Per-section screenshots vs Figma; denylist script; Lighthouse; Playwright keyboard lightbox test; reduced-motion emulation; `npm audit`; grep output for the two forbidden strings, digits resembling phones, street address.
