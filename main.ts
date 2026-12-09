// ETH Tomorrow: Sharpest Price Call Wins (9 Dec 2026 call for 10 Dec).
// Deterministic, stdlib only: no network, no clock, no randomness.
// Writes one call (1-2 sentences, 1-240 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and self-checks the gate before writing.
//
// v2 (revised in-session): v1 failed its own sentence gate — it had 3
// sentences ("Invalidated..." stood alone) and named a second catalyst
// (Thursday's CPI) alongside the FOMC. v2 folds the invalidation into
// sentence 2 with an em-dash, keeps exactly ONE catalyst (the FOMC hike),
// and stays at 2 sentences. Target $1,490 (+4.0% from spot, above today's
// $1,464 high, in 0 of 824 titles); invalidation $1,407 = today's 24h low.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH rallies to $1,490 tomorrow. The expected 25bp FOMC hike is 93% priced in, so the decision clears event risk, trapped shorts cover, and ETH breaks through $1,464 — invalidated by a daily close below $1,407.";

// Gate: 1-240 chars, not only whitespace, 1-2 sentences.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 240) {
  throw new Error(`gate failed: entry is ${chars} chars (must be 1-240)`);
}
if (!ENTRY.trim()) {
  throw new Error("gate failed: entry is only whitespace");
}
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(
    `gate failed: entry has ${sentences.length} sentences (must be 1-2)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
