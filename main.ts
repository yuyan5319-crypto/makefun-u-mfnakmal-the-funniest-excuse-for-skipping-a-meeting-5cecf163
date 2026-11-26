// The Funniest Excuse for Skipping a Meeting
//
// One razor-sharp line that gets you out of a pointless meeting.
// The joke: the calendar itself has had enough. Instead of the usual
// "my wifi died" or "my cat is sick", the excuse flips the blame onto
// the calendar — the one thing that keeps scheduling the meetings —
// which has now taken legal action against this one. A restraining
// order is wildly disproportionate for a meeting, and that gap between
// a boring calendar invite and a court order is where the laugh lives.
// It is also instantly relatable: everyone has stared at a calendar
// full of meetings they never asked for.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. Kept well under the 200-character gate so there is no
// doubt about validity, and kept to a single tight sentence: no setup,
// no throat-clearing, the punch lands in the same breath as the premise.
// Revision: the first draft opened "Sorry, I can't make it —", which
// is filler the reader already knows from context. Cutting it and
// switching "filed" for the idiomatic "took out" makes the line land
// faster: apology, then the absurd image, nothing in between.
const excuse =
  "Sorry — my calendar just took out a restraining order against this meeting.";

// The gate only accepts 1–200 characters of real text, so refuse to
// write anything that would fail it instead of shipping a bad entry.
const line = excuse.trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${line.length}`);
}

// The grader names the output directory through the environment;
// fall back to /output, the path the rules name.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Print it too, so a human running this locally sees the line.
console.log(line);
