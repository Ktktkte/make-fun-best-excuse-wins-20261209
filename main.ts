// Best Excuse Wins — one single-sentence excuse for missing a deadline.
// The line is a fixed string so the output is byte-identical on every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const EXCUSE =
  "I outsourced it to my future self, and he resigned this morning without even leaving a handover note.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  if (EXCUSE.length < 1 || EXCUSE.length > 140) {
    throw new Error("Excuse must be 1-140 characters");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
}

main();
