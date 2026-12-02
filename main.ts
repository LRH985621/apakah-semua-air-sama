// Apakah semua air sama? — one-line answer entry.
//
// Writes the chosen one-line answer to
//   (process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt"
// with no trailing newline. The gate requires 1-140 characters of
// UTF-8 text, so the entry is length-checked (by Unicode code point)
// before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tidak. Air zam-zam disucikan, air got dijauhi, air matamu ditampung tisu—semuanya H₂O, yang beda cuma siapa yang berani meminumnya.";

const MAX_CHARS = 140;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, must be 1-${MAX_CHARS}`,
    );
  }
  // The gate also rejects whitespace-only text and the task demands
  // exactly one line, so guard both here instead of trusting the
  // constant by eye.
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  console.log(`entry is ${chars} characters, within the 1-${MAX_CHARS} gate`);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

main();
