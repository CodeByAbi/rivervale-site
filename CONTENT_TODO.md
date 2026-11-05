# Content TODO

Owner input needed (never invent). ON HOLD: owner is asking the owner of the house for the 4 items marked HOLD.
- [ ] HOLD: WhatsApp URL, email, phone, Airbnb listing URL (`src/content/site.ts` `contacts`; null hides the button)
- [ ] HOLD: Dining chair count (confirm, then recount from photos; copy currently says "A glass dining table.")
- [ ] HOLD: Bed size per room (`rooms[].bed`; null hides the row)
- [ ] Landscape originals for hero + 4 room covers (all current photos portrait, <=2048px)
- [ ] Is the Room 1 bathroom an ensuite? (copy says "A bathroom in the house")

Figma-only notes, kept out of the site (see CLAUDE.md):
- Privacy page: "Draft. To be reviewed before launch." and the "Contact details will be added before launch." line. Privacy copy needs legal review.
- "link pending" Airbnb state: only in the Button component set; the site hides the Airbnb button when airbnbUrl is null.

Copy rule: no talk about photos or process in guest-facing text (no "in the photos", "as it is today"). Write like a normal listing; claims still must be visible in a photo or owner-confirmed.

Note: with all HOLD items still null, the site renders the empty-contacts state (see DESIGN_HANDOFF.md, P2 update).

## Phase 1 additions (text taken from Figma, not from the original site.ts)
- Nav links: Rooms / The house / Plan your stay (Figma main frames say "Stay details" / "Location"; the later Empty-contacts frame says "Plan your stay", used here). Confirm with owner.
- Footer: tagline "Short stays in Rivervale, WA 6103."; Stay column "Check-in from 3 PM / Check-out by 10 AM / Location" (desktop only).
- Rooms section: "Choose a room." / "Common areas and four bedrooms" / "Swipe to see all five".
- CTA eyebrow "Get in touch". Contact labels WhatsApp / Email / Call.
- Map embed bbox (site.planYourStay.map.embed) is approximate for the suburb centre; check the framing, no marker.

## Phase 2 additions (room pages)
- Common areas fact cell: Figma replaces "Suburb" with "Shared: Kitchen, living, laundry" (site.rooms[0].locationFact). Text is Figma's as written; it omits dining. Confirm with owner.
- Common areas page cover is the living-room photo (site.rooms[0].pageCover), while its Home tile uses the kitchen. Both from Figma.
- Room page labels: "Ask about this room", "Photos", "Previous", "Next", "Rooms / <room>" breadcrumb (site.roomPage).
- Lightbox now holds every photo in each room folder (owner decision), so counts are 11 / 10 / 8 / 6 / 7 (Common areas, Room 1, 2, 4, 6). Figma shows 10 / 8 / 11 / 5 / 5 for some; those numbers are not matched on purpose.
- Bed size: still null for every room, so no "Bed" fact renders (roomFacts adds it automatically once filled).

## Phase 3 additions (utility)
- Still ON HOLD, owner will fill in later (placeholders stay null, site renders the empty-contacts state): WhatsApp URL, email, phone, Airbnb URL (`site.contacts`); bed size per room (`rooms[].bed`); dining chair count. With contacts null the sticky mobile bar, nav Contact button, menu buttons and footer Contact column are all absent.
- Mobile menu list: Home, the five rooms, "Plan your stay". Figma lists "Stay details" and "Location" separately; merged to match the nav link the owner confirmed.
- Lightbox copy (Figma): "Close", "Arrow keys to move  ·  Esc to close", "Swipe left or right  ·  swipe down to close". Photo caption = the photo's alt text from asset-manifest.json, as in Figma.
- Privacy page (`site.privacy`) is Figma's draft text and still needs owner / legal review. Left out on purpose, per CLAUDE.md: "Draft. To be reviewed before launch." and the sentence "Contact details will be added before launch." (the Questions section ends after "...buttons on this site.").
- 404 page copy is Figma's ("This room doesn’t exist." etc.) even though the 404 also covers non-room URLs. Owner may want neutral wording.
- Privacy and 404 have no mobile or tablet frame in Figma: they stack in one column.

## Phase 4 additions (motion)
- No new copy. Owner decisions applied: 404 title "This page doesn’t exist." (room URLs keep "This room doesn’t exist."), lightbox caption drops the "Room N:" prefix (alt text unchanged).

