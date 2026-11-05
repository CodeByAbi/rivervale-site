// Self-check for the null-contact states. Run: node --experimental-strip-types scripts/check-actions.mts
import assert from "node:assert/strict";
import { staggerDelay } from "../src/lib/reveal.ts";
import { actions, captionFromAlt, contactLinks, ctaCopy, getRoom, roomFacts, roomNeighbours, roomPhotoIds, rooms, site } from "../src/content/site.ts";

// The null-contact states are tested against explicit nulls, not site.contacts, so filling in real contacts never breaks this check.
const nullContacts = { whatsappUrl: null, email: null, phone: null, airbnbUrl: null };
const none = actions(nullContacts);
assert.equal(none.primary, null, "no WhatsApp => no Message us");
assert.equal(none.airbnb, null, "no Airbnb URL => no Airbnb button");
assert.equal(none.stickyBar, false, "no WhatsApp => no sticky bar");
assert.equal(none.navContact, false, "nothing to contact => no nav Contact");
assert.equal(none.secondary.href, "/#rooms");
assert.equal(none.contactHref, null);
assert.equal(contactLinks(nullContacts).length, 0);
assert.equal(ctaCopy(nullContacts).rooms, true);

const wa = actions({ ...nullContacts, whatsappUrl: "https://example.invalid/wa" });
assert.equal(wa.primary?.label, "Message us");
assert.equal(wa.stickyBar, true);
assert.equal(wa.navContact, true);
assert.equal(wa.contactHref, "https://example.invalid/wa");
assert.equal(contactLinks({ ...nullContacts, email: "a@b.invalid" })[0].href, "mailto:a@b.invalid");
assert.equal(wa.airbnb, null, "Airbnb stays hidden until its own URL is set");

const bnb = actions({ ...nullContacts, airbnbUrl: "https://example.invalid/bnb" });
assert.equal(bnb.airbnb?.label, "View on Airbnb");
assert.equal(bnb.navContact, false, "Airbnb alone does not create a Contact button");
// Room helpers: wrap-around neighbours, optional bed fact, Suburb swap.
const slugs = rooms.map((r) => r.slug);
assert.equal(roomNeighbours(slugs[0]).prev.slug, slugs.at(-1), "first room wraps back to the last");
assert.equal(roomNeighbours(slugs.at(-1)!).next.slug, slugs[0], "last room wraps forward to the first");
assert.equal(roomNeighbours("room-2").prev.slug, "room-1");
const [common, r1] = rooms;
assert.equal(roomFacts(r1).some((f) => f.label === "Bed"), false, "bed null => no Bed fact");
assert.equal(roomFacts({ ...r1, bed: "Queen" })[0].label, "Bed");
assert.equal(roomFacts(r1).length, 4);
assert.equal(roomFacts(common).some((f) => f.label === "Suburb"), false, "Common areas swaps Suburb for Shared");
assert.equal(roomFacts(common).length, 4);
assert.equal(getRoom("nope"), undefined);

// Lightbox order: cover first, then grid order, then the rest of the folder by filename; no duplicates, nothing outside the folder.
const folder1 = ["room-1/10-bathtub", "room-1/09-bathroom-mirror", "room-1/01-bedroom-lamps", "room-1/02-bedroom", "room-1/03-bedroom-wide", "room-1/04-bathroom-vanity", "room-1/05-bathroom-toilet", "room-1/06-bathroom-shower"];
const ids1 = roomPhotoIds(r1, folder1);
assert.equal(ids1[0], r1.cover, "page cover leads the lightbox");
assert.equal(ids1.length, folder1.length, "every folder photo, once");
assert.equal(new Set(ids1).size, ids1.length);
assert.deepEqual(ids1.slice(1, 6), r1.gallery.slice(0, 5).map((p) => p.id), "grid order kept after the cover");
assert.equal(ids1.at(-1), "room-1/09-bathroom-mirror", "photos outside the grid come last, by filename");
assert.equal(roomPhotoIds(common, ["common-areas/04-kitchen"]).length, 1, "ids missing from the folder are dropped");
// Lightbox caption: the manifest's "Room N:" prefix is dropped from what is shown, nothing else changes.
assert.equal(captionFromAlt("Room 2: bed with a pink quilt."), "Bed with a pink quilt.");
assert.equal(captionFromAlt("Living room with leather sofas."), "Living room with leather sofas.");
// Reveal stagger (Figma Motion spec 02): 60ms per DOM-order step, at most 6 staggered items (the 7th+ appear with the 6th).
assert.deepEqual([0, 1, 2, 5].map(staggerDelay), [0, 60, 120, 300]);
assert.equal(staggerDelay(6), staggerDelay(5), "7th item shares the 6th's delay");
assert.equal(staggerDelay(40), 300);
assert.equal(site.hero.title.join(" "), "A shared house in Rivervale.", "hero title lines still read as the Figma sentence");
console.log("actions ok");
