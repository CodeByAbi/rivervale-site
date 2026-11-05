# Rivervale Shared House — Design handoff (v1 draft)

Figma file: https://www.figma.com/design/OBxqglUA3Dwhc13nj7X3pm
File key `OBxqglUA3Dwhc13nj7X3pm`. **File name still shows "Untitled"**: the plugin API rename did not persist. Rename manually to "Rivervale Shared House — Web".

## 1. Frame / node index

| Page | Frame | Node ID |
|---|---|---|
| Cover | Cover | `7:1739` |
| Design System | Components (all component sets) | `7:127` |
| Design System | Photo library (42 photos, named `photo/<room>/<file>`) | `7:84` |
| Home | Home — Desktop 1440 | `7:460` |
| Home | Home — Mobile 390 | `7:637` |
| Rooms | Room page / Desktop (**component**) | `7:792` |
| Rooms | Room — Common areas — Desktop | `7:892` |
| Rooms | Room — Room 1 — Desktop | `7:992` |
| Rooms | Room — Room 2 — Desktop | `7:1092` |
| Rooms | Room — Room 4 — Desktop | `7:1192` |
| Rooms | Room — Room 6 — Desktop | `7:1292` |
| Rooms | Room — Room 1 — Mobile 390 | `7:1392` |
| Utility | Lightbox — Desktop 1440 | `7:1479` |
| Utility | Lightbox — Mobile 390 | `7:1491` |
| Utility | Mobile nav — open | `7:1499` |
| Utility | Privacy — Desktop 1440 | `7:1534` |
| Utility | 404 — Desktop 1440 | `7:1593` |
| Motion spec | Motion spec | `7:1643` |

Component sets: Button `7:164`, SectionHeading `7:181`, FactRow `7:208`, RoomTile `7:242`, GalleryGrid `7:255`, Nav `7:325`, CTA block `7:356`, Footer `7:406`.

## 2. Tokens (Figma collection "Rivervale tokens")

### Colour
| Token | Hex | Use |
|---|---|---|
| `color/ink` | #12182B | Text, dark sections, primary button |
| `color/paper` | #F7F4EE | Page background, text on ink |
| `color/sand` | #E9E2D5 | Alternate section band, map frame |
| `color/stone` | **#635E53** | Secondary text (changed, see below) |
| `color/brass` | #C98A2B | Accent: **large elements, labels on ink, hover fill only** |
| `color/brass-text` | #8A5A12 | Accent text on paper/sand |
| `color/hairline` | #DCD5C7 | 1px dividers on light |
| `color/hairline-on-ink` | #2A3045 | 1px dividers on ink |
| `color/scrim` | #12182B | Gradient overlays on photos |

**Palette change log:** stone #6F6A5E → **#635E53**. Original was 4.18:1 on sand (fails AA); new is 5.01:1 on sand, 5.87:1 on paper. All other starting colours kept; they sit well against the hero's warm whites and charcoal leather.

Measured contrast: ink/paper 16.06 · ink/sand 13.69 · brass-text/paper 5.39 · brass-text/sand 4.59 · brass/ink 6.01 · brass/paper **2.67, never use brass for text on light**.

### Spacing (`space/*`, px)
0, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128, 160.
Section padding desktop: 160 top/bottom, 60 sides. Mobile: 80 top/bottom, 20 sides.

### Radius
`radius/image` 2 (all photos, buttons, map) · `radius/image-lg` 4 (reserve) · `radius/none` 0.

### Type styles
Display = **Instrument Serif**, body/UI = **Geist**. Both were available in Figma; no substitution.

| Style | Font | Size / line-height / tracking |
|---|---|---|
| Display/H1 Desktop | Instrument Serif Regular | 120 / 95% / -2% |
| Display/H1 Mobile | Instrument Serif Regular | 52 / 95% / -1% |
| Display/H2 Desktop | Instrument Serif Regular | 72 / 100% / -1% |
| Display/H2 Mobile | Instrument Serif Regular | 40 / 105% / -0.5% |
| Display/H3 | Instrument Serif Regular | 32 / 115% |
| Display/Italic Accent | Instrument Serif Italic | 32 / 115% (wordmark "Shared House") |
| Body/Large | Geist Regular | 20 / 160% |
| Body/Default | Geist Regular | 18 / 160% |
| Body/Mobile | Geist Regular | 17 / 160% |
| UI/Label | Geist Medium | 13 / 140% / +8%, UPPERCASE |
| UI/Button | Geist Medium | 16 / 100% |
| UI/Nav | Geist Regular | 15 / 100% |
| UI/Caption | Geist Regular | 14 / 150% |
| UI/Fact Value | Instrument Serif Regular | 40 / 100% |

Body copy max width 560–640px (≈ 60–65ch at 18px).

## 3. Grid and breakpoints
- Desktop 1440: 12 columns, 88px column, 24px gutter, 60px margins → 1320 content max-width.
- Mobile 390: 4 columns, 16px gutter, 20px margins.
- Breakpoints for build: `< 768` mobile layout, `768–1199` tablet (desktop layout, 40px margins, 2-column room tiles), `≥ 1200` desktop. Content capped at 1320 and centred above 1440.
- Wordmark is typographic: "Rivervale" Regular + "Shared House" Italic, 28px desktop / 24px mobile.

## 4. Components
| Component | Variants | Notes |
|---|---|---|
| Button | Style (Primary/Secondary) × Tone (Light/Dark) × State (Default/Hover/Disabled/**Pending**) | 52px tall, 28px side padding, radius 2. `Pending` = "View on Airbnb · link pending", dashed border, not clickable (`aria-disabled="true"`). Text prop `Label`. |
| Nav | Desktop · Desktop over image · Mobile closed · Mobile closed over image · Mobile open | Desktop 88px tall, mobile 64px. Mobile open = full-screen ink sheet, room list in serif 28px, 4 contact buttons pinned bottom. |
| SectionHeading | Size (Desktop/Mobile) × Tone (Light/Dark) | Props: Eyebrow, Title, Body, Show body. |
| FactRow | Desktop (4 cells in a row, hairline dividers) · Mobile (stacked label/value rows) | 4 label/value text props. |
| RoomTile | Size × State (Default/Hover) | Media 4:5, radius 2. Hover = image scale 1.04, link turns brass-text with arrow. |
| GalleryGrid | Desktop (3 cols × 2, gap 24) · Mobile (2 cols × 2, gap 8) | Photos 4:5, radius 2. |
| CTA block | Desktop · Mobile | Ink background. WhatsApp (primary), Email, Call, Airbnb (pending). |
| Footer | Desktop · Mobile | Ink, hairline-on-ink dividers. Mobile drops the "Stay" column. |
| Room page / Desktop | Main component | Props: Breadcrumb, Title, Description, Photo count, Previous room, Next room. Cover + gallery fills are overridden per instance. |

## 5. Layout notes per section

**Home (`7:460` / `7:637`)**
1. **Hero**: desktop 1440×900 full-bleed photo (kitchen, candidate A; B living room and C dining kept as Figma frames and in `site.hero.candidates`) with two lighter scrims (bottom 0→78% ink, left 38%→0 across 50%) and a top 180px nav scrim. Copy bottom-left, 872px max, 96px from bottom. Mobile 390×780: same photo (portrait, so it suits mobile better), stronger bottom scrim, full-width stacked buttons.
2. **Intro**: desktop is copy on the left (heading + 2 short paragraphs) with a 424×530 photo aligned to the bottom on the right. Mobile is text only, so it reads before the photos.
3. **Rooms**: desktop has a full-width Common areas tile (1320×560, kitchen photo), then 4 bedroom tiles in a row. Mobile has a horizontal snap-scroll rail of 296px tiles, all 5 rooms, with the hint "Swipe to see all five".
4. **Highlights** (sand band): a numbered editorial list, not cards. Desktop has the photo on the left (536×670) and the list on the right. Mobile has a full-width photo, then the list.
5. **Stay details**: SectionHeading + FactRow.
6. **Location**: suburb heading on the left; on the right a sand map frame labelled "Map loads on click" with a "Show map" button. **No map iframe until the user clicks** (privacy + performance).
7. **CTA block** → **Footer**.

**Room pages**: the nav sits on paper, not over an image. Header is copy on the left and a 648×810 cover on the right. Below: FactRow, then "Photos" heading with a 3×2 gallery and "View all photos", then a Prev/next bar (hairlines top and bottom), CTA, footer. Mobile puts the cover first (390×488), then copy, stacked facts, a 2×2 gallery and full-width buttons.

**Lightbox**: ink at 100% (no blur). Image uses `object-fit: contain`. Top bar has the counter and Close (112×48). Arrow buttons are 48×48 and centred vertically, 60px in. The caption is the alt text. Mobile has no arrows; it shows a swipe hint instead.

**Privacy**: title on the left (3 columns), article on the right (640px), sections divided by hairlines. Marked "Draft. To be reviewed before launch."

**404**: copy and two buttons on the left, hallway photo on the right.

## 6. Final copy

**Nav**: Rooms · The house · Stay details · Location · [Contact]
Mobile menu: Home · Common areas · Room 1 · Room 2 · Room 4 · Room 6 · Stay details · Location

**Hero**
- Eyebrow: RIVERVALE, WESTERN AUSTRALIA
- H1: A shared house in Rivervale.
- Sub: Private bedrooms, a shared kitchen and living room, short stays.
- Buttons: Message us (primary, WhatsApp; hidden if no URL) · See the rooms (secondary, scrolls to #rooms). Nav keeps one "Contact" button. Airbnb button only if airbnbUrl is set.

**Intro**
- Eyebrow: THE HOUSE
- H2: Your own room. The rest of the house is shared.
- P1: Each bedroom is private. The kitchen, living room, dining area and laundry are shared with other guests.
- P2: The living room has a fireplace and a wall-mounted TV; the kitchen has a gas cooktop and a dishwasher.

**Rooms**
- Eyebrow: ROOMS · H2: Choose a room. · Aside: Common areas and four bedrooms
- Common areas: Kitchen, living, dining and laundry · View
- Room 1: Pendant lamps either side of the bed.
- Room 2: Floral curtains and matching bedside lamps.
- Room 4: Two windows and a split-system air conditioner.
- Room 6: Black metal bedhead, side table and wardrobe.

**Highlights**
- Eyebrow: FACILITIES · H2: What the house has. · Body: Ask us if there is something specific you need.
- 01 Kitchen: Stone island benchtop, gas cooktop, dishwasher and fridge.
- 02 Living room: Leather sofas, a shag rug and a stacked-stone fireplace.
- 03 Dining: A glass dining table. (TODO owner: confirm chair count)
- 04 Laundry: Washing machine and dryer, stacked.
- 05 Air con: Wall-mounted units in the living room and Room 4.
- 06 Bathroom: Bath with shower, vanity and toilet.

**Stay details**
- Eyebrow: STAY DETAILS · H2: Arriving and leaving.
- Body: Check-in from 3 PM, check-out by 10 AM. If your travel times don’t line up, message us before you book.
- Facts: Check-in / From 3 PM · Check-out / By 10 AM · Suburb / Rivervale, WA 6103 · Booking / Message us or Airbnb

**Location**
- Eyebrow: LOCATION · H2: Rivervale, WA 6103.
- Body: A suburb of Perth, Western Australia.
- Map frame: Rivervale · [Show map] · Map loads on click. Suburb-level view only.

**CTA block**
- Eyebrow: GET IN TOUCH · H2: Ask about a room.
- Body: Message us with your dates and any questions.
- Buttons: WhatsApp · Email · Call · View on Airbnb · link pending

**Footer**: Rivervale Shared House · Short stays in Rivervale, WA 6103. · Rooms / Stay / Contact columns · © Rivervale Shared House · Privacy

**Room descriptions** (2 sentences each)
- Common areas: The kitchen has a stone island benchtop, gas cooktop and dishwasher, and opens onto the dining table and living room. A second lounge sits off the hallway, with the laundry beside it.
- Room 1: A bed with a dark headboard sits under draped curtains, with a pendant lamp on each side. A bathroom in the house has a bath with shower, a vanity and a toilet.
- Room 2: A bed with a pink patterned quilt and faux-fur cushion, matching bedside tables and lamps, and floral curtains. A TV is mounted on the wall opposite.
- Room 4: A bed with a grey quilted cover and mustard cushions between two windows with timber-look blinds. There is a split-system air conditioner, a floor lamp, a clothes rack and a wall-mounted TV.
- Room 6: A bed with a black metal bedhead and charcoal lattice quilt, a pale timber side table and a double-door wardrobe. A TV sits on a white cube shelf.
- Room page buttons: Ask about this room · View on Airbnb (pending)

**404**: PAGE NOT FOUND · This room doesn’t exist. · The link may be old, or the address mistyped. The rooms that do exist are one click away. · [See the rooms] [Back to home]

**Privacy (draft)**: see frame `7:1534`. It has 5 short sections: what the site collects (nothing), when you contact us, maps, Airbnb, questions.

## 7. Image → slot mapping and alt text

Files are in `figma-assets/<room>/`. Full per-image alt text is in `asset-manifest.json` (`alt` field).

| Slot | File | Alt |
|---|---|---|
| Home hero (desktop + mobile), Common areas cover, Cover page | `common-areas/01-living-fireplace.jpg` | Living room with charcoal leather sofas, a grey shag rug, round glass coffee table and a white stone fireplace beneath a wall-mounted TV. |
| Home intro | `common-areas/09-second-lounge.jpg` | Second lounge with leather sofas and a sculptural white floor lamp, French window with sheer curtains. |
| Home rooms: Common areas tile | `common-areas/04-kitchen.jpg` | Kitchen with white stone island benchtop, gas cooktop, dishwasher and pendant lights, window over the sink. |
| Home highlights | `common-areas/06-dining-warm.jpg` | Dining area in warm afternoon light, glass table with four black upholstered chairs. |
| Room 1 tile + cover | `room-1/01-bedroom-lamps.jpg` | Room 1: bed with patterned quilt and rolled towels, dark headboard, pendant lamps either side of a curtained window. |
| Room 2 tile + cover | `room-2/01-bedroom.jpg` | Room 2: bed with pink patterned quilt, faux-fur cushion, matching bedside tables and lamps, floral curtains. |
| Room 4 tile + cover | `room-4/01-bedroom.jpg` | Room 4: bed with grey quilted cover and mustard cushions between two windows with timber blinds, split-system air conditioner above. |
| Room 6 tile + cover | `room-6/01-bedroom-wide.jpg` | Room 6: bed with charcoal lattice-pattern quilt, black metal bedhead and a pale timber side table. |
| 404 | `common-areas/08-hallway.jpg` | Hallway with dark timber floor leading to a second lounge. |
| Motion spec #3 / #4 | `room-1/01`, `room-1/02` | (spec only) |
| Room galleries | first 6 non-cover files per room, in filename order (Room 4: 5 + cover repeated) | per manifest |

Hero crop focal point: the fireplace and armchair (centre-right). Keep the left 45% for the copy and scrim.

## 8. Motion spec (summary; full spec on page `7:1643`)
Global: ease `cubic-bezier(0.22, 1, 0.36, 1)`; durations **0.5s / 0.8s / 1.2s only**; animate `transform`, `opacity` and `clip-path` only; route change = 0.5s fade; no scroll hijacking, no mobile parallax, no autoplay, no bounce, no counters; `prefers-reduced-motion` → final state instantly, lightbox fades only.
1. **Hero**: image `clip-path: inset(12% 8%) → inset(0)` + `scale(1.08 → 1)` over 1.2s. Headline line-mask (translateY 105% → 0), 0.8s, 60ms per line, starts at 0.3s. Eyebrow/sub fade-up at 0.5s. CTAs fade-up 0.5s at 0.8s.
2. **Section reveals**: IntersectionObserver at 0.15 threshold, once only. opacity + translateY 24 → 0 over 0.8s, 60ms stagger, max 6 items.
3. **Room tiles**: image scale 1.00 → 1.04 over 0.8s; caption link moves 8px and turns brass-text over 0.5s; the same on `:focus-visible`; disabled under `(hover: none)`.
4. **Lightbox**: FLIP shared-element open/close over 0.8s, backdrop fades over 0.5s, ←/→ keys, swipe, Esc / backdrop / Close button, focus trap and focus return.

Figma prototype interactions were **not** added: the 10-minute timebox went into fixing bridge disconnects.

## 9. Unknown or unverified (omitted from the design)
- Prices, minimum stay, bed sizes, guest capacity, number of bathrooms and which rooms share them.
- Whether Room 1 has an ensuite. The bathroom photos were filed with Room 1, so the copy says "the bathroom photographed with this room", not "ensuite".
- Wi-Fi, parking, transport, distances to the city, airport or river: none are visible in the photos, so none are claimed.
- House rules, pets, smoking, cleaning, linen. Towels are visible on beds, but no claim is made about supply.
- Whether the split system shown in the living room photos serves the whole house. The copy only says where units are visible.
- Room 3 and Room 5 are not part of the brief; the numbering gap is deliberate and unexplained on the site.
- Privacy page text is a draft and needs owner/legal review.

## 10. Contacts still to fill in
WhatsApp number, email address, phone number, Airbnb listing URL. Every CTA is a labelled button; no numbers or addresses appear anywhere in the file. The Airbnb button uses the `Pending` variant until the URL exists.

## 11. Photos needing higher-res originals
**All 42.** Sources are 1200×1600 (common areas) and 1536×2048 (rooms), all portrait. The desktop hero (1440×900, and 2880 wide at 2×) crops a portrait image into landscape and upscales it, so it is visibly soft.
Priority order:
1. `common-areas/01-living-fireplace` (hero), preferably a **landscape** shot.
2. The 4 room covers.
3. `common-areas/04-kitchen`, which is shown 1320 wide.

## 12. Excluded for sensitivity (generic)
13 raw photos were not uploaded. 12 of them were excluded for sensitivity: 3 close-ups of printed door signage; 2 with door signage visible in the background; 6 with a printed wall notice that may carry contact details; 1 with papers on an appliance whose content couldn't be verified. 1 more was a cluttered duplicate. No exterior, street, letterbox, keypad or face photos were in the supplied set. Files outside `asset/` in the parent folder were never opened. All uploaded images were re-encoded with no EXIF/GPS/ICC data (checked by script).

## 13. Honest weaknesses
1. **Image quality is the biggest risk.** Phone wide-angle shots have leaning verticals, mixed white balance (warm room photos, cool kitchen) and soft detail at hero size. The design is premium; the photos are not yet.
2. **No landscape photos exist**, so every wide slot is a centre crop of a portrait image. The kitchen tile at 1320×560 loses most of the frame.
3. Room 4 has only 6 photos, so its gallery repeats the cover. Room 6's gallery includes two near-identical wardrobe shots.
4. Highlights is limited to what is visible. It is honest but thin; real amenities (Wi-Fi, parking, linen) would make it more useful.
5. The location section is a placeholder with no transport or neighbourhood content, because nothing about the area could be verified.
6. Text over the hero relies on a heavy scrim (up to 88% ink). It reads well, but darkens the best photo; a better-lit original would allow a lighter scrim.
7. Mobile is designed for Home and Room 1 only; Privacy and 404 have no mobile frames. They are simple single-column stacks, but untested.
8. There is no tablet frame; the tablet behaviour above is a written rule, not a drawn layout.
9. No Figma prototype links were added for hover or lightbox; the motion is documented, not demonstrated.
10. The Figma file name did not change through the plugin and must be renamed by hand.

## P1 update (critique sync)
- **Photo grade:** `npm run grade` writes `figma-assets-graded/` (white balance + exposure only, clamped; originals in `figma-assets/` untouched). `npm run images` prefers the graded copy. Vertical straightening is not done: it needs perspective correction on the originals (see script note).
- **Intro photo:** `common-areas/10-second-lounge-window`, cropped to window + second sofa (no floor lamp).
- **Highlights → "Facilities":** 3 detail photos in an asymmetric grid (kitchen large 2/3, living + dining stacked 1/3, right column offset 96px desktop; stacked on mobile) with short captions, plus one "Also: ..." line for laundry, air con and bathroom. Data: `site.facilities`.
- **"Plan your stay":** replaces Stay details + Location. Desktop: heading, body and 4 fact rows left (472px), click-to-load map frame right (752x520). Mobile: stacked. Data: `site.planYourStay`.
- **Room tiles:** 4:5, image crop focused on the bed via `rooms[].coverPosition` (CSS `object-position`). RoomTile has an optional `Bed` line (`Show bed` = false by default); `rooms[].bed = null` hides it.
- **Open in Figma:** hero is candidate A (kitchen); B and C are frames above the Home page.
- **Hero decided:** A (kitchen). **Airbnb:** page frames no longer draw the 'link pending' button; it exists only in the Button component set. The site renders an Airbnb button only when `contacts.airbnbUrl` is set.
- **Galleries:** order follows `rooms[].gallery[].order` (best wide first). Room 4 and Room 6 have 5 photos, Room 1 and Room 2 have 6 in the grid, Common areas has 6 (11 total in the lightbox).

## P2 update (critique sync)
- **Sticky mobile bar** (Figma `27:2004`): full-width "Message us" on paper with a hairline top. Slides up 0.5s once the hero has left the viewport. Hidden while the menu or lightbox is open. Bottom padding is `max(12px, env(safe-area-inset-bottom))`. Not rendered when `contacts.whatsappUrl` is null.
- **Sticky desktop nav** (Figma `27:2008`): transparent over the hero, switches to the paper state with a hairline once the hero is passed (0.5s background fade). It never hides on scroll.
- **Mobile room rail:** tiles are 280px, gap 12px, side padding 20px, so the next tile peeks 78px. Scroll-snap. Under the rail: 5 dots (active dot is 24px wide ink) plus "1 / 5".
- **Gallery order:** explicit `rooms[].gallery[].order`, best wide first, then detail. Never filename order.
- **Empty contacts** (Figma Utility page, "Empty contacts state"): nothing renders as disabled or broken. Hero primary "Message us" is hidden and "See the rooms" takes the primary style. The CTA block swaps its body for "Booking details are on the way. Browse the rooms in the meantime." plus a "See the rooms" button. The nav "Contact" button and the footer Contact column are hidden, and the sticky bar is not rendered. The Airbnb button renders only when `airbnbUrl` is set. All of this is decided in one place: `actions()` and `ctaCopy()` in `src/content/site.ts`, covered by `npm run check:actions`.
- **"link pending":** removed from every page frame in Figma. It exists only in the Button component set.
