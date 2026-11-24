import { RoomTile } from "@/components/ui/RoomTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { rooms, site, ui } from "@/content/site";
import { RoomRail } from "./RoomRail";

// Figma: Home Rooms (7:493 desktop, 7:661 mobile). Desktop: heading + aside, full-width Common areas tile (two 4:5 photos), then 5 bedroom tiles
// (5 across; 2 across on tablet). Mobile: horizontal snap rail with all six rooms.
// `flush` top padding: the Intro section above already supplies the 160/80px.
export function Rooms() {
  const r = site.roomsSection;
  const [common, ...bedrooms] = rooms;
  return (
    <section id="rooms" aria-labelledby="rooms-title" className="bg-paper pb-20 text-ink md:pb-40">
      <div className="shell">
        <div data-reveal="rooms-head" className="flex items-end justify-between gap-6">
          <div>
            <SectionHeading id="rooms-title" title={r.title} />
            <p className="mt-3 text-caption text-stone md:hidden">
              {r.swipeHint}
              <span aria-hidden="true">{"  →"}</span>
            </p>
          </div>
          <p className="hidden text-caption text-stone md:block">{r.aside}</p>
        </div>
      </div>

      {/* shortcut: rail and grid both render the tiles (one is display:none per breakpoint). Measured 2026-11-24: hidden copy is 52-68 of 345 page nodes, ~8 KB of 110 KB HTML,
          and its images never request (lazy + display:none). The two layouts differ in structure (Common areas is one photo in the rail, two in the grid), so one DOM would need
          a different tile component per breakpoint anyway. Revisit if the room count grows well past six. */}
      {/* mobile rail */}
      {/* The rail reveals as one block: staggering tiles inside a horizontal scroller would animate the ones off to the right for no reason. */}
      <div data-reveal="rooms-rail" className="mt-8 md:hidden">
        <RoomRail label={r.eyebrow}>
          {rooms.map((room) => (
            <div key={room.slug} style={{ width: ui.roomRail.tileWidth }} className="shrink-0 snap-start">
              <RoomTile room={room} linkLabel={r.tileLink} sizes="280px" />
            </div>
          ))}
        </RoomRail>
      </div>

      {/* desktop + tablet */}
      <div className="shell mt-12 hidden flex-col gap-12 md:flex">
        <RoomTile room={common} linkLabel={r.wideLink} sizes="(min-width:1440px) 648px, calc(50vw - 52px)" wide second="common-areas/03-fireplace-detail" reveal="rooms-wide" />
        {/* Tablet keeps 2 columns (CLAUDE.md); an odd last tile is centred so the row reads deliberate, not unfinished. */}
        <div className="grid grid-cols-2 gap-6 xl:grid-cols-5 max-xl:[&>:last-child:nth-child(odd)]:col-span-2 max-xl:[&>:last-child:nth-child(odd)]:w-[calc(50%-12px)] max-xl:[&>:last-child:nth-child(odd)]:justify-self-center">
          {bedrooms.map((room) => (
            <RoomTile key={room.slug} room={room} linkLabel={r.tileLink} sizes="(min-width:1200px) 245px, 50vw" reveal="rooms-tiles" />
          ))}
        </div>
      </div>
      <p className="shell mt-8 text-caption text-stone">{r.pendingNote}</p>
    </section>
  );
}
