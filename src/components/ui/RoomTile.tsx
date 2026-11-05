import Link from "next/link";
import { Photo } from "./Photo";
import { cx } from "@/lib/cx";
import type { Room } from "@/content/site";

// Figma: RoomTile (7:242). Media 4:5. Hover: image 1.00 -> 1.04 over 0.8s, link nudges 8px and turns brass-text over 0.5s.
// Tailwind v4 `hover:` only fires under (hover: hover), so touch devices skip it. group-focus-visible mirrors it for keyboards.
// `wide` = the full-width Common areas tile on desktop Home: 1320:560 photo, note and link share one right-aligned line.
type Props = { room: Room; linkLabel: string; sizes: string; wide?: boolean; className?: string };

const img = "transition-transform duration-800 ease-out-expo group-hover:scale-[1.04] group-focus-visible:scale-[1.04]";
const nudge = "transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-brass-text group-focus-visible:translate-x-2 group-focus-visible:text-brass-text";

export function RoomTile({ room, linkLabel, sizes, wide, className }: Props) {
  return (
    <Link href={`/rooms/${room.slug}`} className={cx("group flex flex-col gap-4", className)}>
      <Photo id={room.cover} sizes={sizes} aspect={wide ? "1320 / 560" : "4 / 5"} position={room.coverPosition} imgClassName={img} />
      <span className="flex items-baseline justify-between gap-4">
        <span className="font-display text-h3 text-ink">{room.title}</span>
        {wide ? (
          <span className={cx("text-caption text-stone", nudge)}>
            {room.tileNote.replace(/\.$/, "")}
            {"  ·  "}
            {linkLabel}
          </span>
        ) : (
          <span className={cx("text-caption text-stone", nudge)}>
            {linkLabel}
            <span aria-hidden="true" className="hidden group-hover:inline group-focus-visible:inline">{"  →"}</span>
          </span>
        )}
      </span>
      {!wide && <span className="text-caption text-stone">{room.tileNote}</span>}
      {!wide && room.bed && <span className="text-caption text-stone">{room.bed}</span>}
    </Link>
  );
}
