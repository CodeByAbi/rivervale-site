import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

// Figma: Home Highlights, now "Facilities" (7:534 / 7:702). Sand band. Desktop: three 4:5 tiles, middle one offset 96px (was kitchen 2/3 + two
// stacked 1/3; the 864px kitchen frame upscaled the 1200px source, three 432px frames stay under 1x). Mobile: stacked.
// Tile data (image, crop, copy) is site.facilities.tiles.
// TODO(refactor): mobile frame aspects are Figma pixel ratios kept here, in render order; move into site.ts if the tiles ever change.
const aspects = [
  { base: "7 / 6", md: "4 / 5" },
  { base: "7 / 6", md: "4 / 5" },
  { base: "350 / 240", md: "4 / 5" },
] as const;

type Tile = (typeof site.facilities.tiles)[number];

function FacilityTile({ tile, i }: { tile: Tile; i: number }) {
  return (
    <figure data-reveal="facilities" className="flex flex-col gap-3 md:gap-4">
      <Photo id={tile.image} crop={tile.crop} aspect={aspects[i]} sizes="(min-width:1200px) 432px, (min-width:768px) 33vw, 100vw" />
      <figcaption className="flex flex-col gap-1 pt-3">
        <span className="font-display text-h4-m md:text-h4">{tile.title}</span>
        <span className="text-caption text-stone">{tile.caption}</span>
      </figcaption>
    </figure>
  );
}

export function Facilities() {
  const f = site.facilities;
  return (
    <section id="facilities" aria-labelledby="facilities-title" className="bg-sand py-20 text-ink md:py-40">
      <div className="shell flex flex-col gap-8 md:gap-14">
        <SectionHeading id="facilities-title" title={f.title} body={f.body} reveal="facilities-head" />
        <div className="flex flex-col gap-8 md:grid md:grid-cols-3 md:items-start md:gap-6">
          {f.tiles.map((t, i) => (
            <div key={t.title} className={i === 1 ? "md:pt-24" : undefined}>
              <FacilityTile tile={t} i={i} />
            </div>
          ))}
        </div>
        <p data-reveal="facilities-also" className="text-body-m text-stone md:text-body">{f.also}</p>
      </div>
    </section>
  );
}
