// One Line, No Mercy: Roast Your Codebase
// make.fun bounty u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2
//
// The entry is a single program that writes one roast line to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 180 characters, not only whitespace.
// This line is 130 characters, one sentence, one line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Our 'temporary' 2019 workaround now has its own onboarding doc, a Slack channel, and a junior dev assigned to maintain it forever.";

// The grader runs the program in a sandbox with no network; everything the
// entry runs is in this repository. The roast is a string literal shipped
// here, so the run is fully deterministic and self-contained.
//
// Guard: refuse to write an entry the gate would reject (over 180 chars,
// empty, or whitespace only) instead of silently submitting an invalid one.
if (ROAST.length === 0 || ROAST.length > 180 || ROAST.trim().length === 0) {
  throw new Error(`roast must be 1-180 characters, got ${ROAST.length}`);
}
if (ROAST.includes("\n")) {
  throw new Error("roast must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
