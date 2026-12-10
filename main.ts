// The Funniest One-Line Excuse for Being Late — u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
//
// Writes one line to /output/entry.txt: the funniest excuse for being late.
// The laugh comes from a one-minute tragedy — arriving a minute too late —
// and a second twist: the tie, not the person, is the one still commuting.
// The output is a fixed string, so every run writes the identical line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 1-120 characters, dry, specific, surprising.
const EXCUSE =
  "The train left at 8:17, I arrived at 8:16, and the doors closed on my tie, which is still commuting without me.";

// The sealed gate accepts 1-120 characters of non-whitespace UTF-8 text.
// Refuse to write anything outside it rather than ship an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} characters, outside the 1-120 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
