// main.ts — writes one original programmer one-liner to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). The joke is a single line of 1-140 Unicode code points,
// a deploy story that lands fast: the mistake, then the escalating consequence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I pushed to prod on Friday at 4:59 PM. The rollback took three minutes; the apology tour took three sprints.";

// Guard: the entry must be one line of 1-140 Unicode code points.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 140 || line.includes("\n")) {
  throw new Error(`line is invalid: ${codePoints} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line with no trailing newline, so the file is exactly one line.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
