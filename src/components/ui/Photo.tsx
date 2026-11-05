import { getImage, imageSrcSet, imageUrl } from "@/lib/images";
import type { ImageId } from "@/content/site";
import { cx } from "@/lib/cx";

// Every photo on the site goes through here: alt from asset-manifest, 2px radius, blur placeholder, srcset.
// Wrapper owns the aspect ratio (default 4:5) so the img is plain object-fit, no absolute positioning.
type Crop = readonly [number, number, number, number]; // fractions of the source: x0, y0, x1, y1
type Aspect = string | { base: string; md: string } | null;

type Props = {
  id: ImageId;
  sizes: string;
  aspect?: Aspect; // "4 / 5", or {base, md} for a different ratio from 768px up. null = caller sizes the wrapper (hero background)
  position?: string; // object-position, e.g. "50% 70%"
  crop?: Crop; // show only this box of the source (site.ts crop data); wins over `position`
  priority?: boolean; // above-the-fold: eager + high fetch priority
  square?: boolean; // full-bleed photos: no radius
  alt?: string; // override only when a slot needs different wording than the manifest
  className?: string; // wrapper
  imgClassName?: string; // img, e.g. hover scale
  reveal?: string; // scroll-reveal group (data-reveal, see RevealObserver)
};

// Exact crop: size the img so the crop box spans the frame width, then pull it into place with margins.
// Margin % is relative to the wrapper WIDTH, hence the H/W factor on the vertical offset.
function cropStyle(crop: Crop, w: number, h: number) {
  const [x0, y0, x1] = crop;
  const span = x1 - x0;
  return {
    width: `${100 / span}%`,
    maxWidth: "none",
    height: "auto",
    marginLeft: `${(-100 * x0) / span}%`,
    marginTop: `${((-100 * y0) / span) * (h / w)}%`,
  };
}

export function Photo({ id, sizes, aspect = "4 / 5", position, crop, priority, square, alt, className, imgClassName, reveal }: Props) {
  const m = getImage(id);
  // Full-width crops (site.ts facilities tiles) only choose a vertical focus; cover + object-position does that without margin maths.
  if (crop && crop[0] <= 0.001 && crop[2] >= 0.999) {
    position = `50% ${((crop[1] + crop[3]) / 2) * 100}%`;
    crop = undefined;
  }
  const responsive = aspect && typeof aspect === "object";
  const wrapStyle: Record<string, string> = { backgroundImage: `url(${m.blurDataURL})` };
  if (typeof aspect === "string") wrapStyle.aspectRatio = aspect;
  if (responsive) {
    wrapStyle["--ar"] = aspect.base;
    wrapStyle["--ar-md"] = aspect.md;
  }
  // <span class="block">, not <div>: valid inside a <button> (gallery thumbnails open the lightbox).
  return (
    <span
      className={cx("block overflow-hidden bg-sand bg-cover", !square && "rounded-image", responsive && "aspect-(--ar) md:aspect-(--ar-md)", className)}
      style={wrapStyle}
      data-reveal={reveal}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- images are pre-sized by scripts/process-images.mjs; next/image would drop the srcset (images.unoptimized) */}
      <img
        src={imageUrl(m, m.widths[Math.min(1, m.widths.length - 1)])}
        srcSet={imageSrcSet(m)}
        sizes={sizes}
        alt={alt ?? m.alt}
        width={m.width}
        height={m.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        style={crop ? cropStyle(crop, m.width, m.height) : position ? { objectPosition: position } : undefined}
        className={cx("block", crop ? "max-w-none" : "h-full w-full object-cover", imgClassName)}
      />
    </span>
  );
}
