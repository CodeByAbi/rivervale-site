// Fails if forbidden strings/patterns appear in shipped sources or build output, or sensitive paths in git history.
// Usage: node scripts/denylist-check.mjs [--history]
import { readFile, readdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";

const STRINGS = [
  "Draft. To be reviewed before launch",
  "Contact details will be added before launch",
  "lorem ipsum",
];

// Private terms (owner/company/raw filenames) live in the gitignored, vercelignored `.denylist`, one per line.
// Local: missing file is an error. Vercel: visible warning, built-in checks still run.
let privateTerms = [];
try {
  privateTerms = (await readFile(".denylist", "utf8")).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  STRINGS.push(...privateTerms);
} catch {
  const msg = "no .denylist file: private-term checks SKIPPED (built-in strings and patterns only)";
  if (process.env.VERCEL) console.warn(`\n!!! DENYLIST WARNING: ${msg} !!!\n`);
  else {
    console.error(`DENYLIST FAIL: ${msg}. Create .denylist (one term per line).`);
    process.exit(1);
  }
}
const PATTERNS = [
  [/(?:\+?61|\b0)[\s-]?4\d{2}[\s-]?\d{3}[\s-]?\d{3}\b/, "AU mobile number"],
  [/(?:\+\d{1,3}[\s-]?)?\(?\d{2,4}\)?[\s-]\d{3,4}[\s-]\d{3,4}\b/, "phone-like number"],
  // Domain labels exclude "_": Turbopack chunk names like "node_modules_@swc_helpers_cjs_..." are not emails.
  [/[\w.+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/, "email address"],
  [/\bwa\.me\/\d+/, "wa.me number link"],
  [/\b\d{1,4}[A-Za-z]?\s+[A-Z][a-z]+\s+(?:Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Drive|Dr|Terrace|Tce)\b/, "street address"],
];
// Contact values the owner has explicitly supplied for publication. Removed from the text before the PATTERNS scan, so ONLY these exact
// strings pass; any other number, email or wa.me link still fails the build. Add a value here only when the owner hands it over.
const APPROVED = ["https://wa.me/639167078230"];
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
    const scanned = APPROVED.reduce((t, a) => t.split(a).join(""), text);
    for (const [re, label] of PATTERNS) {
      const m = scanned.match(re);
      if (m) hits.push(`${f}: ${label} -> ${m[0].slice(0, 40)}`);
    }
  }

if (process.argv.includes("--history")) {
  const names = execFileSync("git", ["log", "--all", "--name-only", "--pretty=format:"], { encoding: "utf8", maxBuffer: 1 << 28 })
    .split("\n").filter((n) => /^asset\//.test(n));
  for (const t of privateTerms) {
    // -F fixed string, -i, -I skip binary; searches every commit's tree content and every commit message.
    const out = execFileSync("git", ["log", "--all", "-i", "-F", `--grep=${t}`, "--format=%h"], { encoding: "utf8" }).trim();
    if (out) hits.push(`git history: commit message contains private term "${t}"`);
    const revs = execFileSync("git", ["rev-list", "--all"], { encoding: "utf8" }).split("\n").filter(Boolean);
    if (revs.length) {
      try {
        const g = execFileSync("git", ["grep", "-l", "-i", "-I", "-F", "-e", t, ...revs, "--", ".", ":!scripts/denylist-check.mjs"], { encoding: "utf8", maxBuffer: 1 << 28 });
        if (g.trim()) hits.push(`git history: tracked content contains private term "${t}" (${g.trim().split("\n").length} file(s))`);
      } catch { /* exit 1 = no match */ }
    }
  }
  if (names.length) hits.push(`git history contains ${new Set(names).size} raw asset/ files (owner decision: rewrite history or keep repo private)`);
}

if (hits.length) {
  console.error("DENYLIST FAIL\n" + hits.join("\n"));
  process.exit(1);
}
console.log("denylist ok");
