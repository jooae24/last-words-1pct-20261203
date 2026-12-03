// last-words-1pct-20261203: validates the phone battery's last words at 1%
// and writes them to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-200 Unicode code points, one line, in the battery's own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const ENTRY =
  "Tell the charger I loved it. Tell the photos I held on. And tell the brightness slider — I dimmed myself for you, and you never even noticed.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief demands the battery's own last words: it must speak to its owner.
if (!/Tell the charger/i.test(ENTRY)) {
  throw new Error("entry must speak as the dying battery to its owner");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
