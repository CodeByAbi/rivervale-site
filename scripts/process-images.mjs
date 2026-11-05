// Reads figma-assets/<room>/NN-name.jpg + asset-manifest.json (alt text).
// Emits public/img/<room>/NN-name-<w>.webp (no metadata, no upscaling) and src/generated/images.json.
import sharp from "sharp";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { existsSync } from "node:fs";

const WIDTHS = [480, 768, 1200, 1536, 1920, 2400];
const HERO = "common-areas/01-living-fireplace"; // keep in sync with site.hero.image; higher quality for the full-bleed photo
const src = JSON.parse(await readFile("asset-manifest.json", "utf8"));
await rm("public/img", { recursive: true, force: true });

const out = {};
for (const m of src) {
  if (!m.output) continue; // excluded for sensitivity: never read m.source
  const [, room, base] = m.output.match(/^figma-assets\/([^/]+)\/(.+)\.jpg$/);
  // Prefer the colour-graded copy (npm run grade); originals in figma-assets/ are never modified.
  const graded = `figma-assets-graded/${room}/${base}.jpg`;
  const file = existsSync(graded) ? graded : m.output;
  const meta = await sharp(file).metadata();
  const widths = WIDTHS.filter((w) => w <= meta.width);
  if (!widths.includes(meta.width) && meta.width < WIDTHS.at(-1)) widths.push(meta.width);
  await mkdir(`public/img/${room}`, { recursive: true });
  for (const w of widths) {
    // sharp drops EXIF/ICC/XMP by default (no withMetadata call).
    await sharp(file).rotate().resize({ width: w }).webp({ quality: `${room}/${base}` === HERO ? 85 : 78 }).toFile(`public/img/${room}/${base}-${w}.webp`);
  }
  const blur = await sharp(file).rotate().resize(16).blur(1).webp({ quality: 40 }).toBuffer();
  const id = `${room}/${base}`;
  out[id] = {
    id,
    room,
    name: base,
    alt: m.alt,
    role: m.role,
    width: meta.width,
    height: meta.height,
    widths,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}
await mkdir("src/generated", { recursive: true });
await writeFile("src/generated/images.json", JSON.stringify(out, null, 1) + "\n");

// Verify: no EXIF/ICC/XMP in any output.
for (const e of Object.values(out))
  for (const w of e.widths) {
    const md = await sharp(`public/img/${e.room}/${e.name}-${w}.webp`).metadata();
    if (md.exif || md.icc || md.xmp) throw new Error(`metadata left in ${e.id}-${w}`);
  }
console.log(`${Object.keys(out).length} images processed, metadata clean`);
