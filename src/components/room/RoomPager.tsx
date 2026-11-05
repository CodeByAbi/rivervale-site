import Link from "next/link";
import { site, type Room } from "@/content/site";

// Figma: Prev / next bar. Hairlines top and bottom, "Previous" left, "Next" right (wraps around the five rooms).
export function RoomPager({ prev, next }: { prev: Room; next: Room }) {
  const p = site.roomPage;
  const name = "font-display text-h4-m md:text-h3";
  return (
    <nav aria-label="Previous and next room" className="border-y border-hairline">
      <div className="shell flex items-start justify-between gap-4 py-6 md:gap-6 md:py-10">
        <Link href={`/rooms/${prev.slug}`} className="flex flex-col gap-1.5 py-1 md:gap-2 md:py-2">
          <span className="text-label uppercase text-stone">{p.previous}</span>
          <span className={name}>
            <span aria-hidden="true">{"←  "}</span>
            {prev.title}
          </span>
        </Link>
        <Link href={`/rooms/${next.slug}`} className="flex flex-col items-end gap-1.5 py-1 text-right md:gap-2 md:py-2">
          <span className="text-label uppercase text-stone">{p.next}</span>
          <span className={name}>
            {next.title}
            <span aria-hidden="true">{"  →"}</span>
          </span>
        </Link>
      </div>
    </nav>
  );
}
