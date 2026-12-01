import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a premium-status sale, not a temperature joke. The penguin's ice
// is free and unbranded (low status); ours is small-batch glacier ice,
// hand-chipped by monks, with the emperor penguins already queuing — and a
// direct close, "Shall I wrap yours?", so the sale feels real.
const LINE =
  "Your ice is free, unbranded, and frankly embarrassing. Mine is small-batch glacier ice, hand-chipped by monks \u2014 and the emperor penguins are already queuing. Shall I wrap yours?";

const MAX_CHARS = 199;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate: 1-199 characters, not only whitespace (mirrors the sealed scorer).
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`Line is ${LINE.length} chars; must be 1-${MAX_CHARS}.`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Line must be a single line.");
  }

  // Clear only the CONTENTS of /output (it is a mount point — never remove it).
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }

  // Write the line EXACTLY — no trailing newline.
  writeFileSync(OUTPUT_FILE, LINE, "utf8");

  // Read it back as raw bytes and verify byte-for-byte, including that there
  // is no trailing newline and no leading/trailing whitespace crept in.
  const writtenBytes = readFileSync(OUTPUT_FILE);
  const expectedBytes = Buffer.from(LINE, "utf8");
  if (!writtenBytes.equals(expectedBytes)) {
    throw new Error("Verification failed: /output/entry.txt differs from the line.");
  }
  if (writtenBytes[writtenBytes.length - 1] === 0x0a) {
    throw new Error("Verification failed: /output/entry.txt has a trailing newline.");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("Verification failed: line has leading or trailing whitespace.");
  }
  console.log(`Wrote ${LINE.length} chars (${writtenBytes.length} bytes) to ${OUTPUT_FILE}`);
}

main();
