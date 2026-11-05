# Decisions

- Raw asset/ untracked + gitignored (contains 12 images excluded for sensitivity). Still in git history of origin; owner decides on history rewrite / private repo.
- No `cacheComponents`: scaffold default dropped. Nonce CSP forces dynamic rendering; static CSP (script-src unsafe-inline) keeps all routes static. Activity-preserved routes would also fight the route fade.
- `next/image` `unoptimized`: images pre-processed by scripts/process-images.mjs (WebP at 480/768/1200/1536, no upscale, no metadata).
- CLAUDE.md has no denylist or Lighthouse budgets. Defaults used: denylist = the two forbidden Figma strings, owner/path names, phone/email/street patterns; Lighthouse mobile Perf>=90, A11y/BP/SEO>=95, LCP<2.5s, CLS<0.1, TBT<200ms.
- Map CSP `frame-src` allows only openstreetmap.org (map loads on click).

- P0 sync from Figma critique: hero = one field (`site.hero.image`) with candidates A/B/C; hero buttons Message us + See the rooms; Airbnb button hidden when airbnbUrl null; meta-copy removed; dining claim neutral. Figma stays the design source; contact/hero values are owner decisions.

- Colour grade is a separate output (figma-assets-graded/, gitignored). Clamped to +-10% channel gain and +-14% exposure so it stays natural; Room 2/6 stay a little warmer than others by design of the clamp. Vertical straightening deferred: not feasible in sharp without per-photo homography.

- Hero = candidate A (kitchen), decided by owner. Figma hero frames B/C stay on the Home page for reference only. Contacts, dining chair count and bed sizes are on HOLD (owner asking the house owner); site.ts keeps them null / neutral, so nothing renders broken.

- Contact-null behaviour lives in ONE function, actions() in src/content/site.ts, so components never branch on raw nulls. scripts/ is excluded from tsc (check-actions.mts imports a .ts path for node's strip-types runner).

- Room tile media stays 4:5 (CLAUDE.md rule kept). Checked in Figma via the bridge: the RoomTile component is 420x525 desktop / 350x438 mobile (both exactly 4:5), and every deliberate photo frame is 4:5 (room covers 648x810 and 390x488, gallery photos 424x530 and 171x214). The Home instances are taller only because the tile was resized (312 / 280 wide) while the media height stayed FIXED: 312x525 = 0.594 and 280x438 = 0.639, two different ratios, so it is resize drift and not a design choice. No Figma note or handoff text asks for taller. Result: the Home Rooms section is ~135px shorter than the Figma frame on desktop, ~80px on mobile.
- Room page "View all photos" button and the "select to enlarge" hint wait for the lightbox (Phase 3, Utility). Photo count shows the grid size from site.ts, not Figma's 10/8/11 (those imply a lightbox set that site.ts does not define yet).

- Lightbox = native modal <dialog> (focus trap, Esc, inert page from the platform) + our FLIP (0.8s transform + clip-path from the grid thumbnail, backdrop and controls fade 0.5s). Mobile menu is also a modal <dialog>. Both sit in the top layer, so they cover the sticky mobile bar without extra "hide when" wiring. Reduced motion: no flight, 0.5s fades only. Page scroll is locked by src/lib/scrollLock.ts (overflow hidden + padding-right for the scrollbar width; scrollbar-gutter was tried and left a paper strip).
- Nav turns solid with an IntersectionObserver on the hero (`data-hero`), not a scroll listener. Desktop nav is fixed over the hero on Home and sticky elsewhere; the mobile bar scrolls with the page (Figma only specifies the desktop nav as sticky). The mobile sticky bar is Home-only: Figma says "after the hero", and room pages have no hero.
