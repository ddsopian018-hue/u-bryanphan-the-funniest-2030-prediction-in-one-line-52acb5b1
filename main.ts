/* One wholesome, concrete 2030 prediction: the appliances join the family chat. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "In 2030, the family group chat will have 14 members, only 3 of them human, and the fridge will post 'out of eggs' every night at 2 a.m.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
