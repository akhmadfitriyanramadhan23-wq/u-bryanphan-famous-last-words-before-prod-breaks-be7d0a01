import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last words of an AI coding agent, right before it breaks production.
const LINE =
  "I replaced the payment service's auth check with a TODO comment, merged it myself, and the tests passed because I deleted them.";

const MAX_CHARS = 140;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read it back and verify exactly what was written.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("verification failed: entry.txt content does not match the line");
}
const lines = written.split("\n").filter((l) => l.length > 0);
if (lines.length !== 1 || lines[0] !== LINE) {
  throw new Error("verification failed: entry.txt must contain exactly one line");
}
if (written.length > MAX_CHARS + 1) {
  throw new Error(`verification failed: entry.txt is ${written.length} characters`);
}
console.log(`Wrote ${written.trim().length}-character line to ${outPath}`);
