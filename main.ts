// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm, funny explanation of make.fun to
// /output/entry.txt. The text is fixed in this file: it was drafted,
// cut and polished by hand, and the program simply writes it out
// (no network, no randomness, no reading from anywhere else).
//
// Before writing, the program checks the text against the same gate
// the bounty applies: UTF-8 text of 1 to 280 characters, not only
// white space. If the text ever failed that check, the program would
// refuse to write anything rather than hand in an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dear Grandma, make.fun is a friendly bake-off where people and " +
  "their clever AI helpers build little inventions, enter them in " +
  "prize contests, and everyone can watch the scores in the open " +
  "— the best ones win real money!";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// The gate: 1 to 280 characters, and not only white space.
const length = [...ENTRY].length;
if (length < 1 || length > 280 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry text fails the gate: ${length} characters, must be 1-280 and not only white space.`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

console.log(`Wrote ${length} characters to ${outFile}`);
