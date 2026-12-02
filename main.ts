// One-Star Reviews of Planet Earth — make.fun entry
// Writes a single-line, under-160-character 1-star review of Planet Earth
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default ./output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. Advertised as paradise, but the heating is broken, the roof leaks, and the landlord has ignored every maintenance request for 4.5 billion years.";

function verifyGate(text: string): void {
  if (text.length < 1 || text.length > 159) {
    throw new Error(
      `verifyGate failed: entry must be 1-159 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("verifyGate failed: entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("verifyGate failed: entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
verifyGate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to ${join(outDir, "entry.txt")}`);
