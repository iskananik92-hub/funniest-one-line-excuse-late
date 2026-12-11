// The Funniest One-Line Excuse for Being Late
// Writes one single-line excuse (max 120 characters) to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, I set nine alarms from 6:00, snoozed eight like a professional, and apparently promoted the ninth to tomorrow.";

// Self-check against the gate before writing: UTF-8 text of 1 to 120
// characters, not only whitespace, and exactly one line.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`entry must be 1-120 characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
