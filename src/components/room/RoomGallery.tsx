import { Photo } from "@/components/ui/Photo";
import { site, type Room } from "@/content/site";
import { lightboxPhotos } from "@/lib/images";
import { GalleryLightbox } from "./GalleryLightbox";

// Figma: GalleryGrid. Desktop/tablet 3 cols gap 24 (the room's gallery photos), mobile 2 cols gap 8 (first four only). Photos are 4:5.
// Grid order is rooms[].gallery[].order, never filename order. Every photo is a button that opens the lightbox, which holds ALL of the
// room's photos (owner decision), so "N photos" and "View all N photos" count the full set, not the grid.
export function RoomGallery({ room }: { room: Room }) {
  const p = site.roomPage;
  const l = site.lightbox;
  const photos = lightboxPhotos(room);
  const grid = [...room.gallery].sort((a, b) => a.order - b.order);
  const thumbs = grid.map((g, i) => ({
    index: photos.findIndex((x) => x.id === g.id),
    mobileHidden: i >= 4,
    node: <Photo id={g.id} sizes="(min-width:1200px) 424px, (min-width:768px) 33vw, 50vw" />,
  }));
  return (
    <section aria-labelledby="gallery-title" className="pb-12 md:pb-24">
      <div className="shell flex flex-col gap-5 md:gap-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="gallery-title" className="font-display text-h2-m md:text-h2">
            {p.photosTitle}
          </h2>
          <p className="text-caption text-stone">
            {p.photoCount(photos.length)}
            <span className="hidden md:inline">
              {"  ·  "}
              {p.enlargeHint}
            </span>
          </p>
        </div>
        <GalleryLightbox
          label={room.title}
          dialogLabel={`${room.title} ${p.photosTitle.toLowerCase()}`}
          photos={photos}
          thumbs={thumbs.filter((t) => t.index >= 0)}
          copy={{ close: l.close, prev: l.prev, next: l.next, hintKeys: l.hintKeys, hintTouch: l.hintTouch, viewAll: p.viewAll, viewAllMobile: p.viewAllCount(photos.length) }}
        />
      </div>
    </section>
  );
}
