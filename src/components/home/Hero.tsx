import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { actions, site } from "@/content/site";

// Figma: Home Hero (7:461 desktop 1440x900, 7:638 mobile 390x780). One photo field: site.hero.image.
// Layers (photo + scrims) are background fills, so they are inset-0; the copy is normal flow, bottom-aligned.
// Empty contacts: "Message us" is hidden and "See the rooms" takes the primary style (actions()).
// Entrance (Figma Motion spec 01) is CSS only, see .hero-* in globals.css: a late or failed bundle can never leave the hero hidden.
export function Hero() {
  const h = site.hero;
  const a = actions();
  return (
    <section data-hero aria-labelledby="hero-title" className="relative isolate flex min-h-[780px] items-end bg-ink text-paper md:min-h-[900px]">
      <Photo id={h.image} sizes="100vw" aspect={null} square priority position={h.objectPosition} className="hero-clip absolute inset-0 -z-20" imgClassName="hero-zoom" />
      <div aria-hidden="true" className="hero-scrim-m absolute inset-0 -z-10 md:hidden" />
      <div aria-hidden="true" className="hero-scrim-d absolute inset-0 -z-10 hidden md:block" />
      <div aria-hidden="true" className="hero-scrim-nav absolute inset-x-0 top-0 -z-10 hidden h-[200px] md:block" />
      <div className="shell w-full pb-10 md:pb-24">
        <div className="flex max-w-[872px] flex-col gap-5 md:gap-7">
          <p className="hero-rise-eyebrow text-label uppercase">{h.eyebrow}</p>
          {/* TODO(refactor): 88px between 768 and 1199 is a stand-in; Figma only draws 120px (1440) and 52px (390). */}
          {/* Each line is an overflow:hidden inline-block (so the masks sit side by side and wrap like plain text) with an inner span that slides up. */}
          <h1 id="hero-title" className="font-display text-h1-m md:text-[88px] xl:text-h1">
            {h.title.map((line, i) => (
              <span key={line}>
                {i > 0 && " "}
                {/* pb/-mb 0.12em: the mask is one 0.95 line box tall, which would shave descenders and serif overshoot; the margin gives them room without moving the layout */}
                <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
                  <span className="hero-line block" style={{ "--i": i } as CSSProperties}>
                    {line}
                  </span>
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-rise-eyebrow text-body-m md:text-body-lg">{h.sub}</p>
          <div className="hero-rise-cta flex flex-col gap-3 pt-2 md:flex-row md:pt-3">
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
