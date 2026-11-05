# Progress

- [x] Step 0: CLAUDE.md present, asset/ untracked, origin removed
- [x] Phase A scaffold: Next 16, TS strict, Tailwind v4 tokens, motion, sharp, fonts, process-images, denylist-check, security headers, noindex. Build + denylist green.
- [x] Phase A: Vercel skeleton live at https://rivervale-site.vercel.app (noindex, headers verified)
- [ ] Phase B: build from Figma (next: content/site.ts, shell, Home sections)
- [x] P0 content sync: src/content/site.ts created (nullable contacts, hero field, explicit gallery order, bed nullable). P1/P2 critique items pending (colour grading, intro photo, merge stay+location, highlights, tile crops, sticky CTA/nav, rail peek).
- [x] P1 sync: grade pipeline (scripts/grade-images.mjs, npm run grade), intro photo, Facilities grid, Plan your stay, tile crops + optional bed line. site.ts updated (facilities.tiles, planYourStay, intro, rooms[].coverPosition).
- [x] Hero A locked. Figma: 'link pending' Airbnb button removed from page masters (kept only in the Button component set); room galleries reordered to match site.ts (best wide first); Room 4 and Room 6 show 5 photos. P2 next (sticky CTA/nav, rail peek, contact-null states).
- [x] P2 sync: ui config + actions()/ctaCopy() in site.ts (null-safe contacts), check:actions self-check, sticky bar/nav/rail specs in Figma and handoff. 'link pending' removed from all page frames. Remaining: build the real UI (Phase B/C) from these specs; contacts/dining/bed are on HOLD.
- [x] Phase 1 (Home) built from Figma via figma-console bridge (official MCP rate-limited): Nav, Hero, Intro, Rooms (+mobile rail), Facilities, PlanYourStay (+click-to-load map), CTA, Footer. Primitives in src/components/ui. Verified desktop 1440 + mobile 390 side by side against Figma (refs in gitignored .figma-ref/). Next: Phase 2 Rooms pages.
