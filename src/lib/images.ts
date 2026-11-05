import manifest from "@/generated/images.json";
import type { ImageId } from "@/content/site";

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
