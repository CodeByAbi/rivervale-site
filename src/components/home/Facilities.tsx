import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

// Figma: Home Highlights, now "Facilities" (7:534 / 7:702). Sand band. Desktop: kitchen 2/3 + two stacked small tiles 1/3, right column
// offset 96px. Mobile: stacked. Tile data (image, crop, copy) is site.facilities.tiles.
// TODO(refactor): frame aspects per tile are Figma pixel ratios kept here, in render order; move into site.ts if the tiles ever change.
const aspects = [
  { base: "7 / 6", md: "3 / 2" }, // kitchen 864x576
  { base: "7 / 6", md: "6 / 5" }, // living 432x360
  { base: "350 / 240", md: "432 / 280" }, // dining
] as const;

type Tile = (typeof site.facilities.tiles)[number];

function FacilityTile({ tile, i }: { tile: Tile; i: number }) {
  const large = tile.size === "large";
  return (
    <figure data-reveal="facilities" className="flex flex-col gap-3 md:gap-4">
      <Photo id={tile.image} crop={tile.crop} aspect={aspects[i]} sizes={large ? "(min-width:1200px) 864px, 100vw" : "(min-width:1200px) 432px, 100vw"} />
      <figcaption className="flex flex-col gap-1 pt-3">
        <span className="font-display text-h4-m md:text-h4">{tile.title}</span>
        <span className="text-caption text-stone">{tile.caption}</span>
      </figcaption>
    </figure>
  );
}

export function Facilities() {
  const f = site.facilities;
  const [large, ...small] = f.tiles;
  return (
    <section id="facilities" aria-labelledby="facilities-title" className="bg-sand py-20 text-ink md:py-40">
      <div className="shell flex flex-col gap-8 md:gap-14">
        <SectionHeading id="facilities-title" eyebrow={f.eyebrow} title={f.title} body={f.body} reveal="facilities-head" />
        <div className="flex flex-col gap-8 md:grid md:grid-cols-[2fr_1fr] md:items-start md:gap-6">
          <FacilityTile tile={large} i={0} />
          <div className="flex flex-col gap-8 md:gap-10 md:pt-24">
            {small.map((t, i) => (
              <FacilityTile key={t.title} tile={t} i={i + 1} />
            ))}
          </div>
        </div>
        <p data-reveal="facilities-also" className="max-w-[760px] text-body-m text-stone md:text-body">{f.also}</p>
      </div>
    </section>
  );
}
