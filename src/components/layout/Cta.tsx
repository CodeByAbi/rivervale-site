import { Button } from "@/components/ui/Button";
import { actions, contactLinks, ctaCopy, site } from "@/content/site";

// Figma: CTA block (7:356) + "Empty contacts state" (29:2020). Ink. Buttons render only for contacts that exist;
// with nothing to contact, one line of copy + a "See the rooms" button replace them (ctaCopy), so there is never an empty gap.
export function Cta() {
  const c = site.cta;
  const copy = ctaCopy();
  const links = contactLinks();
  const a = actions();
  return (
    <section aria-labelledby="cta-title" className="bg-ink text-paper">
      <div className="shell flex flex-col gap-8 py-16 md:py-30 xl:flex-row xl:items-end xl:gap-16">
        <div data-reveal="cta" className="flex max-w-[736px] flex-col gap-5">
          <p className="text-label uppercase text-brass">{c.eyebrow}</p>
          {/* TODO(refactor): 88px (Figma desktop) is only drawn at 1440; 72px below 1200 is a stand-in. */}
          <h2 id="cta-title" className="font-display text-h2-m md:text-h2 xl:text-cta">
            {c.title}
          </h2>
          <p className="text-body-m md:text-body-lg">{copy.body}</p>
        </div>
        <div data-reveal="cta" className="flex flex-col gap-3 md:flex-row md:flex-wrap">
          {links.map((l, i) => (
            <Button key={l.key} tone="dark" variant={i === 0 ? "primary" : "secondary"} href={l.href} className="w-full md:w-auto">
              {l.label}
            </Button>
          ))}
          {a.airbnb && (
            <Button tone="dark" variant="secondary" href={a.airbnb.href} className="w-full md:w-auto">
              {a.airbnb.label}
            </Button>
          )}
          {copy.rooms && (
            <Button tone="dark" variant="secondary" href={a.secondary.href} className="w-full md:w-auto">
              {a.secondary.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
