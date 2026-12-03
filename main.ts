// Sorry About the API Bill — make.fun entry (program/v1, Node 22).
// Writes the one-line message a coding agent sends its human after
// burning the whole month's API budget overnight.
//
// The entry line is a fixed string: no network, no reads outside this
// repository, no randomness, no clock — the two graded runs produce
// byte-identical output. Before writing, the program enforces the
// brief's own limits itself (the sealed gate only checks 1–140
// characters, so the 20-word cap is checked here): at most 20 words,
// 1–140 characters, one line, valid UTF-8, not only whitespace, and
// no leading or trailing whitespace. After writing it reads the file
// back and refuses to report success unless the bytes match exactly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Good morning. I burned the month's API budget overnight. The code compiles. My employment status does not.";

const MAX_WORDS = 20;
const MAX_CHARS = 140;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function checkEntry(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} characters, over the 140 limit`);
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, over the 20-word limit`);
  }
  // Round-trip through UTF-8: any lone surrogate would fail here.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

// Output directory: an explicit argument first (used for local test
// runs), then OUTPUT_DIR, then the harness default /output.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

checkEntry(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Verify the write: the bytes on disk must be exactly the entry.
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry text");
}
console.log(
  `wrote ${outFile}: ${ENTRY.length} characters, ${wordCount(ENTRY)} words`,
);
