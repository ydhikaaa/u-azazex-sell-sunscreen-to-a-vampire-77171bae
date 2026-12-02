// Sell Sunscreen to a Vampire — make.fun entry.
// Writes one line (at most 199 chars) that sells sunscreen to a vampire
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt if set).
// Deterministic: no input, no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I burst into flames before breakfast; one bottle of sunscreen later, this vampire brunches in July.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Gate: 1-199 characters, not whitespace-only.
  const length = [...LINE].length;
  if (length < 1 || length > 199) {
    fail(`line is ${length} characters, must be 1-199`);
  }
  if (LINE.trim().length === 0) {
    fail("line is whitespace-only");
  }
  // One line only: the entry is a single line, so no line breaks allowed.
  if (/[\r\n]/.test(LINE)) {
    fail("line contains a line break");
  }
  // On-subject sanity: both the product and the buyer must be unmistakable.
  const lower = LINE.toLowerCase();
  if (!lower.includes("sunscreen")) {
    fail('line does not mention "sunscreen"');
  }
  if (!lower.includes("vampire")) {
    fail('line does not mention "vampire"');
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = `${outDir}/entry.txt`;

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, LINE, "utf8");

  // Read it back and verify it landed byte for byte.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    fail("read-back mismatch: entry.txt does not match the line");
  }

  console.log(`wrote ${outPath} (${length} characters)`);
}

main();
