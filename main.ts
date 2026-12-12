import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, I waved back at a stranger for six minutes because, by then, stopping felt ruder than being late.";

// Self-check against the bounty gate before writing anything:
// single line, 1-120 characters, not only whitespace, no control characters.
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  const charCount = [...text].length;
  if (charCount > 120) {
    throw new Error(`entry is ${charCount} characters; the limit is 120`);
  }
  // Reject newline, carriage return, tab, and any other C0/C1 control character.
  if (/[\u0000-\u001F\u007F-\u009F]/.test(text)) {
    throw new Error("entry must be a single line with no control characters");
  }
}

validateEntry(entry);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.trim() !== ""
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
mkdirSync(outputDir, { recursive: true });
// Write the excuse exactly, with no trailing newline, so entry.txt is one line.
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
