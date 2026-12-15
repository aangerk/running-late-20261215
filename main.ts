// One Line: The Funniest Reason You Are Running Late Today
// Writes one short line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; deterministic: no network, clock, or randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my barber finished, stepped back, said '…huh,' and I spent the next hour in his chair trying to look like a man who trusts him.";

// Gate self-check: UTF-8 text of 1-200 characters (trailing newline
// included in the count below), not only white space, one line.
const output = ENTRY + "\n";
if (output.length < 1 || output.length > 200) {
  throw new Error(`entry length ${output.length} outside 1-200 characters`);
}
if (output.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
for (const term of ["late", "barber", "huh", "trusts him"]) {
  if (!ENTRY.toLowerCase().includes(term)) {
    throw new Error(`entry missing required element: ${term}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), output, "utf8");
console.log(`wrote entry.txt (${output.length} characters including newline)`);
