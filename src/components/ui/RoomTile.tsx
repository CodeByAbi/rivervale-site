import Link from "next/link";
import { Photo } from "./Photo";
import { cx } from "@/lib/cx";
import type { Room } from "@/content/site";

// Figma: RoomTile (7:242). Media 4:5. Hover/focus motion lives in globals.css (.tile-*): image 1.00 -> 1.04 over 0.8s, title and link states over 0.5s,
// none of it on touch (hover: none) and colour-only under reduced motion.
// `wide` = the full-width Common areas tile on desktop Home: 1320:560 photo, note and link share one right-aligned line (no arrow).
type Props = { room: Room; linkLabel: string; sizes: string; wide?: boolean; reveal?: string; className?: string };

export function RoomTile({ room, linkLabel, sizes, wide, reveal, className }: Props) {
  return (
    <Link href={`/rooms/${room.slug}`} data-reveal={reveal} className={cx("tile flex flex-col gap-4", className)}>
      <Photo id={room.cover} sizes={sizes} aspect={wide ? "1320 / 560" : "4 / 5"} position={room.coverPosition} imgClassName="tile-img" />
      <span className="flex items-baseline justify-between gap-4">
        <span className="tile-title font-display text-h3 text-ink">{room.title}</span>
        {wide ? (
          <span className="tile-link text-caption text-stone">
            {room.tileNote.replace(/\.$/, "")}
            {"  ·  "}
            {linkLabel}
          </span>
        ) : (
          <span className="tile-link tile-link--arrow text-caption text-stone">
            {linkLabel}
            <span aria-hidden="true" className="tile-arrow">
              →
            </span>
          </span>
        )}
      </span>
      {!wide && <span className="text-caption text-stone">{room.tileNote}</span>}
      {!wide && room.bed && <span className="text-caption text-stone">{room.bed}</span>}
    </Link>
  );
}
