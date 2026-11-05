import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { actions, site, type Room } from "@/content/site";

// Figma: room page Header (desktop 1440x970, mobile cover 390x488 + 355px copy block).
// xl+: copy left (bottom-aligned to the cover) + 648x810 cover right. Below xl: cover full-bleed on top, copy under it (mobile frame).
// Buttons only render for contacts that exist; with none, the whole block is dropped so there is no gap (Figma "Empty contacts state").
// TODO(refactor): 768-1199 has no Figma frame. Stacked like mobile with a 3:2 cover and h2-sized title as a stand-in.
export function RoomHeader({ room }: { room: Room }) {
  const p = site.roomPage;
  const a = actions();
  return (
    <section aria-labelledby="room-title" className="xl:shell xl:grid xl:grid-cols-[minmax(0,560fr)_minmax(0,648fr)] xl:items-end xl:gap-x-28 xl:pt-16 xl:pb-24">
      <Photo
        id={room.pageCover ?? room.cover}
        aspect={null}
        priority
        position={room.coverPosition}
        sizes="(min-width:1200px) 648px, 100vw"
        className="aspect-[4/5] max-xl:rounded-none md:aspect-[3/2] xl:order-2 xl:aspect-[4/5]"
      />
      <div className="shell flex flex-col gap-4 pt-8 pb-10 md:gap-7 xl:order-1 xl:max-w-[560px] xl:p-0">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-label uppercase text-stone">
            <li>
              <Link href="/#rooms" className="hover:text-ink">
                {p.breadcrumbRoot}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{room.title}</li>
          </ol>
        </nav>
        <h1 id="room-title" className="font-display text-h1-m md:text-h2 xl:text-h1">
          {room.title}
        </h1>
        <p className="text-body-m text-stone md:text-body-lg">{room.description}</p>
        {(a.contactHref || a.airbnb) && (
          <div className="flex flex-col gap-3 pt-2 md:flex-row md:pt-3">
            {a.contactHref && (
              <Button href={a.contactHref} className="w-full md:w-auto">
                {p.ask}
              </Button>
            )}
            {a.airbnb && (
              <Button variant="secondary" href={a.airbnb.href} className="w-full md:w-auto">
                {a.airbnb.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
