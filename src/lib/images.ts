import manifest from "@/generated/images.json";
import { captionFromAlt, roomPhotoIds, type ImageId, type Room } from "@/content/site";

export type ImageMeta = {
  id: string; room: string; name: string; alt: string; role: string;
  width: number; height: number; widths: number[]; blurDataURL: string;
};

// Throws on an unknown id so a typo in site.ts fails the build, not the page.
export function getImage(id: ImageId): ImageMeta {
  const m = (manifest as Record<string, ImageMeta>)[id];
  if (!m) throw new Error(`Unknown image id: ${id}`);
  return m;
}

export const imageUrl = (m: ImageMeta, w: number) => `/img/${m.room}/${m.name}-${w}.webp`;
export const imageSrcSet = (m: ImageMeta) => m.widths.map((w) => `${imageUrl(m, w)} ${w}w`).join(", ");

// Everything the lightbox needs, serialisable so a server page can hand it to the client component.
export type LightboxPhoto = { id: string; alt: string; caption: string; src: string; srcSet: string; width: number; height: number };

export function lightboxPhotos(room: Room): LightboxPhoto[] {
  const folder = Object.keys(manifest).filter((id) => id.startsWith(`${room.slug}/`));
  return roomPhotoIds(room, folder).map((id) => {
    const m = getImage(id);
    return { id, alt: m.alt, caption: captionFromAlt(m.alt), src: imageUrl(m, m.widths[m.widths.length - 1]), srcSet: imageSrcSet(m), width: m.width, height: m.height };
  });
}
