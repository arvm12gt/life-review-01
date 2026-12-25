// Funniest One-Line Review of Your Own Life in 2026
// One line, star-rating review format, written for the judged-artifact gate.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ Mrs. Chen downstairs fed me 30 dumplings in 2026 and asked my salary exactly 30 times; I answered mouth-full every time, so she still thinks I'm thriving — the year's most honest performance.";

if ([...line].length < 1 || [...line].length > 200) {
  throw new Error(`entry length ${[...line].length} outside 1..200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
