// Light colour pass: white balance + exposure only. No retouching, no content changes.
// Reads figma-assets/<room>/*.jpg (originals, never modified), writes figma-assets-graded/<room>/*.jpg.
// ponytail: no vertical straightening. Real perspective correction needs a homography (not in sharp);
//           do it in Lightroom/Photoshop on the originals, or request landscape originals.
import sharp from "sharp";
import { readdir, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const IN = "figma-assets", OUT = "figma-assets-graded";
const TARGET_LUMA = 128;        // mid exposure
const TARGET_WARMTH = 1.03;     // R/B ratio: a touch warm, same for every room
const MAX_GAIN = 0.10;          // channel gain clamp: stay natural
const MAX_EXPOSURE = 0.14;      // exposure change clamp (+-14%)
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

await rm(OUT, { recursive: true, force: true });
const report = [];
for (const room of await readdir(IN)) {
  for (const f of (await readdir(path.join(IN, room))).filter((n) => n.endsWith(".jpg"))) {
    const src = path.join(IN, room, f);
    const { channels } = await sharp(src).rotate().resize(256).stats();
    const [r, g, b] = channels.slice(0, 3).map((c) => c.mean);
    // gray-world gains toward G, then bias to the shared warmth target
    let gr = g / r, gb = g / b;
    const warm = (r * gr) / (b * gb);
    gr *= Math.sqrt(TARGET_WARMTH / warm); gb /= Math.sqrt(TARGET_WARMTH / warm);
    gr = clamp(gr, 1 - MAX_GAIN, 1 + MAX_GAIN); gb = clamp(gb, 1 - MAX_GAIN, 1 + MAX_GAIN);
    const luma = 0.2126 * r * gr + 0.7152 * g + 0.0722 * b * gb;
    const exp = clamp(TARGET_LUMA / luma, 1 - MAX_EXPOSURE, 1 + MAX_EXPOSURE);
    await mkdir(path.join(OUT, room), { recursive: true });
    await sharp(src).rotate()
      .recomb([[gr * exp, 0, 0], [0, exp, 0], [0, 0, gb * exp]])
      .jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(OUT, room, f)); // metadata dropped by default
    const after = await sharp(path.join(OUT, room, f)).resize(256).stats();
    const [r2, g2, b2] = after.channels.slice(0, 3).map((c) => c.mean);
    report.push({ room, f, before: { warmth: +(r / b).toFixed(3), luma: +(0.2126 * r + 0.7152 * g + 0.0722 * b).toFixed(0) },
      after: { warmth: +(r2 / b2).toFixed(3), luma: +(0.2126 * r2 + 0.7152 * g2 + 0.0722 * b2).toFixed(0) } });
  }
}
const byRoom = {};
for (const x of report) (byRoom[x.room] ??= []).push(x);
const avg = (a, k, s) => +(a.reduce((t, x) => t + x[s][k], 0) / a.length).toFixed(3);
for (const [room, a] of Object.entries(byRoom))
  console.log(room.padEnd(13), `warmth ${avg(a, "warmth", "before")} -> ${avg(a, "warmth", "after")}`, `| luma ${avg(a, "luma", "before")} -> ${avg(a, "luma", "after")}`);
await writeFile(path.join(OUT, "grade-report.json"), JSON.stringify(report, null, 1));
console.log(`${report.length} graded -> ${OUT}/ (originals untouched)`);
