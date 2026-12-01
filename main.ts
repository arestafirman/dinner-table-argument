// The Dinner Table Argument Line — entry program.
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to /output/entry.txt, exactly as the competition gate requires:
// UTF-8, one sentence, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Cilantro tastes like soap, and one in ten of us carries the gene that proves it — we've eaten your salsa for twenty years.";

// The gate only accepts 1–180 characters, one sentence, at most ~25 words.
// Refuse to write anything outside it rather than ship an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1–180 gate`);
}
if (ENTRY.split(/\s+/).length > 25) {
  throw new Error("entry is over the 25-word brief");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
