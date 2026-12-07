import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// BTC Tomorrow: Sharpest Price Call Wins — a committed direction and price
// path, one catalyst, and an exact invalidation level. Two sentences.
const entry: string =
  "BTC closes tomorrow higher at $49,850: a soft US CPI print at 13:30 UTC squeezes the crowded shorts stacked under $48,800, and the squeeze runs until the $50,900 supply shelf caps it. Invalidation: an hourly close below $46,420 kills the call and reopens the $44,900 air pocket.";

const sentences: number = (entry.match(/[.!?](\s|$)/g) || []).length;
if (sentences < 1 || sentences > 2) {
  throw new Error(`entry must be one or two sentences, got ${sentences}`);
}
for (const required of ["$49,850", "CPI", "Invalidation", "$46,420"]) {
  if (!entry.includes(required)) {
    throw new Error(`entry missing required element: ${required}`);
  }
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
