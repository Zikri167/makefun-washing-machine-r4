import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line in the washing machine's voice: the spin-cycle standoff with a
// single wet towel that has seized the drum — and now wants the owner too.
const line =
  "I'm not shaking. I'm negotiating with a wet towel that seized the drum, and it just demanded you as a hostage too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
