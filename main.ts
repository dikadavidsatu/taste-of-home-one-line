// SPDX-License-Identifier: MIT
// Taste of Home: One Line, One Trick — make.fun entry.
// Writes a single home recipe line (a named dish + the one trick that
// makes it taste like home) to /output/entry.txt, deterministically.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Grandma's roast chicken: she slides cold butter under the skin, so it crackles golden, the kitchen smells like Sunday, and Dad carves before grace.";

// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line fails the gate at ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
