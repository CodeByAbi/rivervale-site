// Fails if forbidden strings/patterns appear in shipped sources or build output, or sensitive paths in git history.
// Usage: node scripts/denylist-check.mjs [--history]
import { readFile, readdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";

const STRINGS = [
  "Draft. To be reviewed before launch",
  "Contact details will be added before launch",
  "Menon",
  "Trevor",
  "CozyMenon",
  "CodeByAbi",
  "IMG-2026",
  "lorem ipsum",
];
const PATTERNS = [
  [/(?:\+?61|\b0)[\s-]?4\d{2}[\s-]?\d{3}[\s-]?\d{3}\b/, "AU mobile number"],
  [/(?:\+\d{1,3}[\s-]?)?\(?\d{2,4}\)?[\s-]\d{3,4}[\s-]\d{3,4}\b/, "phone-like number"],
  [/[\w.+-]+@[\w-]+\.[\w.-]+/, "email address"],
  [/\bwa\.me\/\d+/, "wa.me number link"],
  [/\b\d{1,4}[A-Za-z]?\s+[A-Z][a-z]+\s+(?:Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Drive|Dr|Terrace|Tce)\b/, "street address"],
];
const SELF = new Set(["scripts/denylist-check.mjs"]);
const ROOTS = ["src", "content", "public", ".next/server/app"];
const SKIP_EXT = /\.(webp|jpg|jpeg|png|ico|woff2?|map|json\.gz|rsc|meta)$/i;
const ALLOW_FILES = [/^src\/generated\/images\.json$/]; // base64 blur data would trip digit pattern

async function* walk(dir) {
  let ents;
  try { ents = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const p = path.posix.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const hits = [];
for (const root of ROOTS)
  for await (const f of walk(root)) {
    if (SKIP_EXT.test(f) || SELF.has(f) || ALLOW_FILES.some((r) => r.test(f))) continue;
    const text = await readFile(f, "utf8").catch(() => "");
    for (const s of STRINGS) if (text.toLowerCase().includes(s.toLowerCase())) hits.push(`${f}: "${s}"`);
    for (const [re, label] of PATTERNS) {
      const m = text.match(re);
      if (m) hits.push(`${f}: ${label} -> ${m[0].slice(0, 40)}`);
    }
  }

if (process.argv.includes("--history")) {
  const names = execFileSync("git", ["log", "--all", "--name-only", "--pretty=format:"], { encoding: "utf8", maxBuffer: 1 << 28 })
    .split("\n").filter((n) => /^asset\//.test(n));
  if (names.length) hits.push(`git history contains ${new Set(names).size} raw asset/ files (owner decision: rewrite history or keep repo private)`);
}

if (hits.length) {
  console.error("DENYLIST FAIL\n" + hits.join("\n"));
  process.exit(1);
}
console.log("denylist ok");
