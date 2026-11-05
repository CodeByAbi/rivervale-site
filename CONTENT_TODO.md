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
