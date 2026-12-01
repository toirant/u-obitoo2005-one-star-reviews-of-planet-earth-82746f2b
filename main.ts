// One-Star Reviews of Planet Earth — make.fun entry.
//
// The task: write the funniest one-line 1-star review of Planet Earth that
// fits in a single line under 160 characters. This program writes exactly
// that line to /output/entry.txt, nothing else.
//
// The joke, in one sentence: Earth reviewed as a bad rental. It looks
// great in the listing photos (from space), but up close the heating is
// broken, the ice caps are melting, the landlord never answers, and the
// neighbours keep starting wars. Four concrete, recognisable complaints
// in one breath, and the "landlord" turn is the angle most reviews miss.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space. The line below is 156 characters, so it passes
// with room to spare. It is written with no trailing newline, so the file
// holds exactly the review and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** The review, exactly as it will be judged. */
const REVIEW =
  "★☆☆☆☆ Beautiful from space, a disaster up close. Heating is broken, ice caps are melting, the landlord never replies, and the neighbours keep starting wars.";

// The grader mounts /output and runs this program unprivileged, so the
// output directory itself is never removed or recreated — only ensured to
// exist, then written into. ENTRY_OUTPUT exists only so the same check
// can run locally without touching /output.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function main(): void {
  const text = REVIEW.trim();

  // The gate, checked before anything is written.
  if (text.length < 1 || text.length > 159) {
    throw new Error(`review must be 1-159 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("review must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("review must be a single line");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");

  // Read back what was written and confirm the gate still holds, so a
  // failed or altered write can never silently pass as a valid entry.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== text) {
    throw new Error("written entry does not match the review");
  }
}

main();
