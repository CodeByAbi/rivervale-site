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
