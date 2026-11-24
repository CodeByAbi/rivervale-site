// Single source of truth for site copy and config. Image ids are keys of src/generated/images.json.
// Rules: only claim what is visible in photos; null contact => button hidden (see CLAUDE.md).

export type ImageId = string;

export const site = {
  name: "Rivervale Shared House",
  suburb: "Rivervale, WA 6103",
  checkIn: "From 3 PM",
  checkOut: "By 10 AM",

  // Contacts: owner to supply. null hides the button; never print placeholders.
  // WhatsApp supplied by the owner. Any new contact value must also be approved in scripts/denylist-check.mjs (APPROVED).
  contacts: {
    whatsappUrl: "https://wa.me/639167078230" as string | null,
    email: null as string | null,
    phone: null as string | null,
    airbnbUrl: null as string | null, // null => no Airbnb button in hero/CTA; "link pending" state only in dev/component docs
  },

  contactLabels: { whatsapp: "WhatsApp", email: "Email", phone: "Call", airbnb: "View on Airbnb" },

  nav: {
    // Owner confirmed "Plan your stay" (the merged Stay details + Location section). Figma's mobile menu lists those as two items; merged here too.
    links: [
      { label: "Rooms", href: "/#rooms" },
      { label: "The house", href: "/#house" },
      { label: "Plan your stay", href: "/#plan" },
    ],
    contact: "Contact",
    menu: "Menu",
    menuClose: "Close",
    menuHome: "Home", // first item of the mobile menu; the rest are the rooms, then Plan your stay
  },

  // ONE field controls the hero photo. Lead switched to candidate B (living room + fireplace). A/C kept only for a quick re-test.
  hero: {
    image: "common-areas/01-living-fireplace" as ImageId, // candidate B
    objectPosition: "50% 38%", // Figma places the 1440x1920 photo at y -384 in the 900px frame => 384/1020
    candidates: {
      A: "common-areas/04-kitchen",
      B: "common-areas/01-living-fireplace", // crop so the TV is not dominant; remote/newspaper still in frame
      C: "common-areas/06-dining-warm",
    } as Record<string, ImageId>,
    eyebrow: "Rivervale, Western Australia",
    // One entry per headline line (Figma breaks it after "in" at 1440 and 390): the entrance animation masks each line, so the break is data, not measured.
    title: ["A shared house in", "Rivervale."],
    sub: "Private bedrooms, a shared kitchen and living room, short stays.",
    primaryCta: "Message us", // WhatsApp; hidden when whatsappUrl is null
    secondaryCta: "See the rooms", // scrolls to #rooms
  },

  intro: {
    // Dining table + sofa. Crop boxes are fractions of the 3:4 photo: [x0, y0, x1, y1]. Near-full-frame to keep resolution; tune after visual check.
    image: "common-areas/05-dining-lounge" as ImageId,
    crop: [0, 0.03, 1, 0.97] as const, // ~4:5
    cropMobile: [0, 0.2, 1, 0.84] as const, // ~7:6
    title: "Your own room. The rest of the house is shared.",
    body: [
      "Each bedroom is private. The kitchen, living room, dining area and laundry are shared with other guests.",
      "The living room has a fireplace and a wall-mounted TV; the kitchen has a gas cooktop and a dishwasher.",
    ],
  },

  roomsSection: {
    eyebrow: "Rooms",
    title: "Choose a room.",
    aside: "Common areas and four bedrooms", // desktop only
        pendingNote: "Two more rooms are coming. Ask us about availability.",
    tileLink: "View room",swipeHint: "Swipe to see all six", // mobile rail only
    wideLink: "View", // label on the full-width Common areas tile (desktop)
  },

  // Replaces the 6-row text list: 3 detail photos in an asymmetric grid (large + 2 stacked, right column offset 96px) + one line.
  facilities: {
    eyebrow: "Facilities",
    title: "What the house has.",
    body: "Ask us if there is something specific you need.",
    tiles: [
      { size: "large", image: "common-areas/04-kitchen" as ImageId, crop: [0, 0.2, 1, 0.8], title: "Kitchen", caption: "Cook on the gas cooktop, prep at the island, load the dishwasher." },
      { size: "small", image: "common-areas/02-living-window" as ImageId, crop: [0, 0.1, 1, 0.9], title: "Living room", caption: "Sink into the leather sofas by the stacked-stone fireplace." },
      // TODO(owner): confirm dining chair count, then recount from photos. Photos show more than four chairs in places.
      { size: "small", image: "common-areas/06-dining-warm" as ImageId, crop: [0, 0.25, 1, 0.75], title: "Dining", caption: "Eat together at the glass dining table." },
    ],
    // One text line instead of photo tiles.
    also: "Also: laundry with washer and dryer, bathroom with bath and shower.",
  },

  // One section replaces the old "Stay details" + "Location": facts left, map right (desktop); stacked on mobile.
  planYourStay: {
    title: "Plan your stay.",
    body: "If your travel times don’t line up with check-in and check-out, message us before you book.",
    facts: [
      { label: "Check-in", value: "From 3 PM" },
      { label: "Check-out", value: "By 10 AM" },
      { label: "Suburb", value: "Rivervale, WA 6103" },
    ],
    map: {
      title: "Rivervale",
      button: "Load map",
      note: "Loads from OpenStreetMap.",
      iframeTitle: "Map of Rivervale, WA 6103",
      // Suburb-level bbox, no marker. TODO(owner): sanity-check the framing; coordinates are approximate for the suburb centre.
      embed: "https://www.openstreetmap.org/export/embed.html?bbox=115.88%2C-31.975%2C115.92%2C-31.94&layer=mapnik",
    },
  },

  cta: {
    eyebrow: "Get in touch",
    title: "Ask about a room.",
    body: "Include your dates and number of guests. Questions welcome.",
  },

  // Room pages (/rooms/[slug]). Facts come from planYourStay.facts + the room (see roomFacts()).
  roomPage: {
    breadcrumbRoot: "Rooms",
    ask: "Ask about this room", // primary button; hidden when there is nothing to contact
    photosTitle: "Photos",
    photoCount: (n: number) => `${n} photos`,
    enlargeHint: "select to enlarge", // desktop only, after the count
    viewAll: "View all photos", // desktop
    viewAllCount: (n: number) => `View all ${n} photos`, // mobile
    previous: "Previous",
    next: "Next",
  },

  // Lightbox (Figma Utility page). Opens on every photo in the room's folder, not just the grid (owner decision).
  lightbox: {
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    hintKeys: "Arrow keys to move  ·  Esc to close",
    hintTouch: "Swipe left or right  ·  swipe down to close",
  },

  // Privacy page copy is Figma's, still needs owner/legal review (see CONTENT_TODO.md).
  // Figma placeholder notes are left out on purpose (CLAUDE.md).
  privacy: {
    title: "Privacy",
    sections: [
      { title: "What this site collects", body: "This site has no accounts or payments. We do not ask you for personal details here. The availability search asks only for dates and number of guests." },
      { title: "Availability search", body: "The search on the home page and the search page is provided by Hostex, our booking software. When those pages load, your browser connects to Hostex and Hostex receives your IP address. Your dates and guest numbers are sent to Hostex to find available stays. The results page also loads Google Maps and Google Fonts, so Google receives your IP address too. These providers may set their own cookies. Their privacy policies apply to what they collect." },
      { title: "When you contact us", body: "If you message, email or call us, we use what you send only to answer you and arrange your stay. We do not sell or share it." },
      { title: "Maps", body: "The map is loaded from OpenStreetMap only after you choose to show it. The map provider may set its own cookies." },
      { title: "Booking through Airbnb", body: "Bookings made on Airbnb are covered by Airbnb’s own privacy policy." },
      { title: "Questions", body: "Contact us through any of the buttons on this site." },
    ],
  },

  // /search: always rendered under the Hostex results, so it also covers blocked scripts and empty results. Not in Figma.
  search: {
    fallback: "Not seeing results? Browse the rooms, or message us to ask about dates.",
    noscript: "The availability search needs JavaScript.",
    rooms: "See the rooms",
  },

  // Owner decision: neutral title for any unknown URL; Figma's "This room doesn't exist." only for an invalid room URL.
  notFound: {
    eyebrow: "Page not found",
    title: "This page doesn’t exist.",
    roomTitle: "This room doesn’t exist.",
    body: "The link may be old, or the address mistyped. The rooms that do exist are one click away.",
    rooms: "See the rooms",
    home: "Back to home",
    image: "common-areas/08-hallway" as ImageId,
  },

  footer: {
    tagline: "Short stays in Rivervale, WA 6103.",
    roomsLabel: "Rooms",
    stayLabel: "Stay", // column is desktop only
    contactLabel: "Contact",
    stay: [
      { label: "Plan your stay", href: "/#plan" },
    ],
    privacy: "Privacy",
  },
} as const;

// ---- Behaviour config (P2). Motion values must stay within CLAUDE.md: ease cubic-bezier(.22,1,.36,1), 0.5/0.8/1.2s only. ----
export const ui = {
  // Desktop nav: transparent over the hero, solid paper + hairline once the hero is passed. No hide-on-scroll.
  nav: { solidAfter: "hero-bottom-minus-nav", navHeight: 88, fadeSeconds: 0.5 },
  // Mobile sticky bar: "Message us" slides up after the hero leaves the viewport. Needs contacts.whatsappUrl.
  stickyBar: { enabled: true, showAfter: "hero-bottom", slideSeconds: 0.5, hideWhen: ["menu-open", "lightbox-open"], safeArea: "padding-bottom: max(12px, env(safe-area-inset-bottom))" },
  // Mobile room rail: 280px tiles, 12px gap, 20px side padding => next tile peeks 78px. Scroll-snap, dots + "n / 5".
  roomRail: { tileWidth: 280, gap: 12, sidePadding: 20, snap: "x mandatory", indicator: "dots-and-count" },
} as const;

type Contacts = typeof site.contacts;
export type Actions = {
  hasPrimary: boolean; // WhatsApp present
  hasAnyContact: boolean; // any of whatsapp/email/phone/airbnb present
  primary: { label: string; href: string } | null; // hero primary (Message us)
  secondary: { label: string; href: string }; // See the rooms, always renders
  airbnb: { label: string; href: string } | null; // null => no Airbnb button
  stickyBar: boolean; // render the mobile bar only when WhatsApp exists
  navContact: boolean; // nav "Contact" button only when something to contact
  contactHref: string | null; // where nav "Contact" points: first of WhatsApp, email, phone
};

// WhatsApp / email / phone as ready-to-render links, only the ones that exist. Used by the CTA block and footer.
export type ContactLink = { key: "whatsapp" | "email" | "phone"; label: string; href: string };
export function contactLinks(c: Contacts = site.contacts): ContactLink[] {
  const l = site.contactLabels;
  const out: ContactLink[] = [];
  if (c.whatsappUrl) out.push({ key: "whatsapp", label: l.whatsapp, href: c.whatsappUrl });
  if (c.email) out.push({ key: "email", label: l.email, href: `mailto:${c.email}` });
  if (c.phone) out.push({ key: "phone", label: l.phone, href: `tel:${c.phone}` });
  return out;
}

// One place that decides what renders when contacts are null (Figma: "Empty contacts state").
export function actions(c: Contacts = site.contacts): Actions {
  const wa = c.whatsappUrl, mail = c.email, tel = c.phone, bnb = c.airbnbUrl;
  const hasPrimary = !!wa;
  return {
    hasPrimary,
    hasAnyContact: !!(wa || mail || tel || bnb),
    primary: wa ? { label: site.hero.primaryCta, href: wa } : null,
    secondary: { label: site.hero.secondaryCta, href: "/#rooms" }, // "/#" so it also works from room pages (CTA block)
    airbnb: bnb ? { label: "View on Airbnb", href: bnb } : null,
    stickyBar: ui.stickyBar.enabled && hasPrimary,
    navContact: !!(wa || mail || tel),
    contactHref: contactLinks(c)[0]?.href ?? null,
  };
}

// CTA block copy changes when there is nothing to contact yet, so it never shows an empty gap.
export const ctaCopy = (c: Contacts = site.contacts) =>
  actions(c).hasAnyContact
    ? { body: site.cta.body, rooms: false }
    : { body: "Booking details are on the way. Browse the rooms in the meantime.", rooms: true };

export type Room = {
  slug: string;
  title: string;
  cover: ImageId;
  pageCover: ImageId | null; // room-page cover when it differs from the Home tile photo (Figma: Common areas); null => cover
  coverPosition: string; // object-position, keeps the bed in a 4:5 tile crop
  tileNote: string;
  description: string;
  bed: string | null; // owner-confirmed bed size; null => RoomTile "Bed" line and the room-page fact are not rendered
  locationFact: { label: string; value: string } | null; // replaces the default "Suburb" fact on this room's page (Figma: Common areas shows "Shared"); null => default
  gallery: { id: ImageId; order: number }[]; // explicit order: best wide first, then detail (not filename order)
};

const g = (...ids: ImageId[]) => ids.map((id, i) => ({ id, order: i + 1 }));

export const rooms: Room[] = [
  {
    slug: "common-areas",
    title: "Common areas",
    cover: "common-areas/04-kitchen",
    pageCover: "common-areas/01-living-fireplace",
    coverPosition: "50% 50%",
    tileNote: "Kitchen, living, dining and laundry.",
    locationFact: { label: "Shared", value: "Kitchen, living, laundry" },
    description:
      "The kitchen has a stone island benchtop, gas cooktop and dishwasher, and opens onto the dining table and living room. A second lounge sits off the hallway, with the laundry beside it.",
    bed: null,
    gallery: g(
      "common-areas/04-kitchen",
      "common-areas/02-living-window",
      "common-areas/06-dining-warm",
      "common-areas/09-second-lounge",
      "common-areas/08-hallway",
      "common-areas/11-laundry",
    ),
  },
  {
    slug: "room-1",
    title: "Room 1",
    cover: "room-1/01-bedroom-lamps",
    pageCover: null,
    coverPosition: "50% 65%",
    tileNote: "Pendant lamps either side of the bed.",
    locationFact: null,
    description:
      "A bed with a dark headboard sits under draped curtains, with a pendant lamp on each side. A bathroom in the house has a bath with shower, a vanity and a toilet.",
    bed: null,
    gallery: g(
      "room-1/02-bedroom",
      "room-1/03-bedroom-wide",
      "room-1/04-bathroom-vanity",
      "room-1/05-bathroom-toilet",
      "room-1/06-bathroom-shower",
      "room-1/10-bathtub",
    ),
  },
  {
    slug: "room-2",
    title: "Room 2",
    cover: "room-2/01-bedroom",
    pageCover: null,
    coverPosition: "50% 70%",
    tileNote: "Floral curtains and matching bedside lamps.",
    locationFact: null,
    description:
      "A bed with a pink patterned quilt and faux-fur cushion, matching bedside tables and lamps, and floral curtains. A TV is mounted on the wall opposite.",
    bed: null,
    gallery: g(
      "room-2/04-bedroom-wide",
      "room-2/02-bed-detail",
      "room-2/03-bed-angle",
      "room-2/05-cushions",
      "room-2/06-door-tv",
      "room-2/07-tv",
    ),
  },
  {
    slug: "room-4",
    title: "Room 4",
    cover: "room-4/01-bedroom",
    pageCover: null,
    coverPosition: "50% 70%",
    tileNote: "Two windows and a split-system air conditioner.",
    locationFact: null,
    description:
      "A bed with a grey quilted cover and mustard cushions between two windows with timber-look blinds. There is a split-system air conditioner, a floor lamp, a clothes rack and a wall-mounted TV.",
    bed: null,
    gallery: g(
      "room-4/03-bedroom-long",
      "room-4/02-bedroom-close",
      "room-4/04-cushions",
      "room-4/05-door-rack",
      "room-4/06-rack-tv",
    ),
  },
  {
    slug: "room-5",
    title: "Room 5",
    cover: "room-5/01-bedroom-wide",
    pageCover: null,
    coverPosition: "35% 70%",
    tileNote: "Built-in cupboards and a TV with soundbar.",
    locationFact: null,
    description:
      "A bed with a charcoal lattice quilt and mustard cushions sits under a window with white blinds, beside a glass side table and floor lamp. White built-in cupboards run along one wall, with a TV and soundbar on the benchtop and a split-system air conditioner above the window.",
    bed: null,
    gallery: g(
      "room-5/03-bedroom-angle",
      "room-5/02-bedroom-cabinets",
      "room-5/05-bed-window",
      "room-5/04-tv-cabinets",
      "room-5/06-bed-window-2",
    ),
  },
  {
    slug: "room-6",
    title: "Room 6",
    cover: "room-6/01-bedroom-wide",
    pageCover: null,
    coverPosition: "30% 70%",
    tileNote: "Black metal bedhead, side table and wardrobe.",
    locationFact: null,
    description:
      "A bed with a black metal bedhead and charcoal lattice quilt, a pale timber side table and a double-door wardrobe. A TV sits on a white cube shelf.",
    bed: null,
    gallery: g(
      "room-6/02-bedroom",
      "room-6/03-bedroom-angle",
      "room-6/04-bed-detail",
      "room-6/05-tv-shelf",
      "room-6/06-wardrobe",
    ),
  },
];

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);

// Previous / next wrap around: Common areas <- Room 6 ... Room 6 -> Common areas (Figma).
export function roomNeighbours(slug: string) {
  const i = rooms.findIndex((r) => r.slug === slug);
  return { prev: rooms[(i - 1 + rooms.length) % rooms.length], next: rooms[(i + 1) % rooms.length] };
}

// Lightbox order for a room: its page cover first, then the grid in gallery order, then every other photo in the room's
// folder in filename order. `folderIds` = every image id under that room (room slug === image folder name).
export function roomPhotoIds(room: Room, folderIds: readonly string[]): ImageId[] {
  const grid = [...room.gallery].sort((a, b) => a.order - b.order).map((p) => p.id);
  const rest = [...folderIds].sort();
  return [...new Set([room.pageCover ?? room.cover, ...grid, ...rest])].filter((id) => folderIds.includes(id));
}

// Visible lightbox caption: the photo's alt without the "Room 2:" prefix the manifest adds for screen readers (the alt itself stays whole).
export const captionFromAlt = (alt: string) => alt.replace(/^Room \d+:\s*/, "").replace(/^./, (c) => c.toUpperCase());

// Fact cells for a room page. Bed only when owner-confirmed; locationFact swaps the Suburb cell.
export function roomFacts(room: Room): { label: string; value: string }[] {
  const base = site.planYourStay.facts.map((f) => (f.label === "Suburb" && room.locationFact ? room.locationFact : f));
  return room.bed ? [{ label: "Bed", value: room.bed }, ...base] : [...base];
}
