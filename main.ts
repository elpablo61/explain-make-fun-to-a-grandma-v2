import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Gran, Sunday afternoon, tea going cold at your table: make.fun is the village noticeboard where neighbours and their robot helpers build gadgets, pin up challenges with prizes, and everyone watches the judging in the open square — the best wins coins, for all to see.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${line.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
