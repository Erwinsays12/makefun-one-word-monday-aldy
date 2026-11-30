// One Word Monday — entry program.
//
// The competition asks for exactly one word (or one emoji) that sums up
// a Monday, judged head-to-head on how sharply it lands the feeling.
// After a 12-candidate internal tournament scored against the published
// rubric (instant Monday feeling first, then freshness, then wit), the
// champion word is "Buffering": the brain still loading on a Monday
// morning, a feeling every reader recognises at once.
//
// This program is fully deterministic: it writes that one word, and
// nothing else, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Buffering";

// The gate requires 1-16 UTF-8 characters, not only whitespace.
if (WORD.length < 1 || WORD.length > 16 || WORD.trim().length === 0) {
  throw new Error("entry word fails the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// Verify exactly what the judge will read: the word, and nothing else.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== WORD) {
  throw new Error("entry.txt does not hold exactly the chosen word");
}
