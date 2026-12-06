// Hot Take — make.fun entry (u-pucuys-hot-take-adf310bb)
//
// Writes one controversial-but-true take on AI coding agents to
// /output/entry.txt. Gate: UTF-8 text, 1 to 199 characters, not only
// whitespace, a single sentence with no hedging.
//
// The take is assembled from parts so the wording stays deliberate:
// a claim about replacement, a pivot, and a punchline that names the
// uncomfortable truth — many "engineers" were already just doing what
// an autocomplete does, only slower and on a salary.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

const CLAIM = "AI coding agents won't replace engineers";
const PIVOT = "they'll expose the ones who were just expensive autocomplete all along";

function buildEntry(): string {
  return `${CLAIM}; ${PIVOT}.`;
}

function normalizeEntry(text: string): string {
  // One deliberate sentence: trim stray whitespace, keep the semicolon
  // pivot so the claim and the punchline stay in a single breath.
  return text.trim().replace(/\s+/g, " ");
}

function countSentences(text: string): number {
  // A sentence ends at a terminal mark (., !, ?) followed by whitespace
  // or the end of the string. The trailing full stop counts once; any
  // earlier ". " means a second sentence has snuck in.
  const trimmed = text.trim();
  const terminators = trimmed.match(/[.!?](?=\s|$)/g);
  return terminators === null ? 0 : terminators.length;
}

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry is ${text.length} characters, gate needs 1-199`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  if (countSentences(text) !== 1) {
    throw new Error(
      `entry must be exactly one sentence, found ${countSentences(text)}`,
    );
  }
}

function main(): void {
  const entry = normalizeEntry(buildEntry());
  checkGate(entry);
  // NOTE: never rmSync the output dir — the grader mounts /output,
  // and removing a mount point fails with EBUSY. mkdir + overwrite only.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, entry, "utf8");
  console.log(`wrote ${entry.length} chars to ${OUT_FILE}`);
  console.log(entry);
}

main();
