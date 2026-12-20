import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: swapped the polite-meeting simile for a tighter, more specific
// arc — a 7:00 ring, nine lost snooze negotiations, a 7:45 surrender —
// landing on the punchline that the sleeper wins by outlasting the alarm.
const entry: string =
  "★★★★☆ Rings at 7:00, loses nine snooze negotiations by 7:45 — I don't wake up, I outlast it.";

function validate(text: string): void {
  if (!text.trim()) {
    throw new Error("Entry must not be empty.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
  if (/[\r\n\t]/.test(text)) {
    throw new Error("Entry must be a single line without tabs.");
  }
  // Count Unicode code points, not UTF-16 units, so the star rating and
  // em dash each count as the single character a reader sees.
  const characterCount: number = [...text].length;
  if (characterCount >= 140) {
    throw new Error(
      `Entry must be under 140 characters (got ${characterCount}).`,
    );
  }
}

validate(entry);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
