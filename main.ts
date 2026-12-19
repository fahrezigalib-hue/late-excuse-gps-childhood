// One Line: The Funniest Excuse for Being Late to Work
// make.fun one-liner entry: writes the entry line to entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I left on time, but my GPS took 'avoid traffic' as a personal challenge and routed me through my own childhood.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
