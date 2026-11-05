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
