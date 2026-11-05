import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { actions, site } from "@/content/site";

// Figma: Home Hero (7:461 desktop 1440x900, 7:638 mobile 390x780). One photo field: site.hero.image.
// Layers (photo + scrims) are background fills, so they are inset-0; the copy is normal flow, bottom-aligned.
// Empty contacts: "Message us" is hidden and "See the rooms" takes the primary style (actions()).
export function Hero() {
  const h = site.hero;
  const a = actions();
  return (
    <section data-hero aria-labelledby="hero-title" className="relative isolate flex min-h-[780px] items-end bg-ink text-paper md:min-h-[900px]">
      <Photo id={h.image} sizes="100vw" aspect={null} square priority position={h.objectPosition} className="absolute inset-0 -z-20" />
      <div aria-hidden="true" className="hero-scrim-m absolute inset-0 -z-10 md:hidden" />
      <div aria-hidden="true" className="hero-scrim-d absolute inset-0 -z-10 hidden md:block" />
      <div aria-hidden="true" className="hero-scrim-nav absolute inset-x-0 top-0 -z-10 hidden h-[180px] md:block" />
      <div className="shell w-full pb-10 md:pb-24">
        <div className="flex max-w-[872px] flex-col gap-5 md:gap-7">
          <p className="text-label uppercase">{h.eyebrow}</p>
          {/* TODO(refactor): 88px between 768 and 1199 is a stand-in; Figma only draws 120px (1440) and 52px (390). */}
          <h1 id="hero-title" className="font-display text-h1-m md:text-[88px] xl:text-h1">
            {h.title}
          </h1>
          <p className="text-body-m md:text-body-lg">{h.sub}</p>
          <div className="flex flex-col gap-3 pt-2 md:flex-row md:pt-3">
            {a.primary && (
              <Button tone="dark" href={a.primary.href} className="w-full md:w-auto">
                {a.primary.label}
              </Button>
            )}
            <Button tone="dark" variant={a.primary ? "secondary" : "primary"} href={a.secondary.href} className="w-full md:w-auto">
              {a.secondary.label}
            </Button>
            {a.airbnb && (
              <Button tone="dark" variant="secondary" href={a.airbnb.href} className="w-full md:w-auto">
                {a.airbnb.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
