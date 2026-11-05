// Self-check for the null-contact states. Run: node --experimental-strip-types scripts/check-actions.mts
import assert from "node:assert/strict";
import { actions, contactLinks, ctaCopy, site } from "../src/content/site.ts";

const none = actions();
assert.equal(none.primary, null, "no WhatsApp => no Message us");
assert.equal(none.airbnb, null, "no Airbnb URL => no Airbnb button");
assert.equal(none.stickyBar, false, "no WhatsApp => no sticky bar");
assert.equal(none.navContact, false, "nothing to contact => no nav Contact");
assert.equal(none.secondary.href, "#rooms");
assert.equal(none.contactHref, null);
assert.equal(contactLinks().length, 0);
assert.equal(ctaCopy().rooms, true);

const wa = actions({ ...site.contacts, whatsappUrl: "https://example.invalid/wa" });
assert.equal(wa.primary?.label, "Message us");
assert.equal(wa.stickyBar, true);
assert.equal(wa.navContact, true);
assert.equal(wa.contactHref, "https://example.invalid/wa");
assert.equal(contactLinks({ ...site.contacts, email: "a@b.invalid" })[0].href, "mailto:a@b.invalid");
assert.equal(wa.airbnb, null, "Airbnb stays hidden until its own URL is set");

const bnb = actions({ ...site.contacts, airbnbUrl: "https://example.invalid/bnb" });
assert.equal(bnb.airbnb?.label, "View on Airbnb");
assert.equal(bnb.navContact, false, "Airbnb alone does not create a Contact button");
console.log("actions ok");
