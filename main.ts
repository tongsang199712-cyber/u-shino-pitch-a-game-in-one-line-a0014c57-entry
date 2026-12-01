// Pitch a Game in One Line: UNDO — the undo button is a character who
// remembers every timeline you erased, and hates you for it.
// Writes the pitch to /output/entry.txt, exactly 1-140 chars, no newline.
// The gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space — so the program validates the line's
// length and single-line shape before writing it out.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "UNDO: a puzzle game where every move rewinds time \u2014 but the undo button is a character who remembers everything, and hates you for it.";

const chars = [...PITCH].length;
if (chars < 1 || chars > 140) {
  throw new Error(`pitch is ${chars} characters, must be 1 to 140`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch is only white space");
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("pitch must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
