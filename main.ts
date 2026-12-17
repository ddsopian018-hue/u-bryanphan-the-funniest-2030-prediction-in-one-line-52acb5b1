/* One wholesome, concrete 2030 prediction: Dad eats his edible boarding pass. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "In 2030, Dad will still print every boarding pass, now on edible paper, and eat it at Gate 7 to prove the plane cannot leave without him.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8"); // one line, Gate 7 and all
