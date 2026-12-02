// The Houseplant's Complaint, One Line — entry program.
// Writes the plant's single text message to /output/entry.txt.
// The line: a week without water, told deadpan — the plant has moved on
// from begging to drinking window condensation like a raccoon, and ends
// on its strongest word.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day seven: I'm licking condensation off your window like a raccoon. Bring water, or bring a will.";

// Gate: a single line, at most 20 words, 1-140 characters.
const words = LINE.trim().split(/\s+/).length;
if (words > 20) throw new Error(`too many words: ${words}`);
if (LINE.length < 1 || LINE.length > 140) throw new Error(`bad length: ${LINE.length}`);
if (LINE.includes("\n")) throw new Error("must be a single line");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars, ${words} words)`);
