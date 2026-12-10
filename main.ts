// BTC Tomorrow: one exact close call, one catalyst, one sentence.
// Market context at writing: BTC reclaimed $50,000 after a sharp
// rebound, printing an intraday high near $51,100. The call is for
// continuation through that high, not a fade of the reclaim.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC closes tomorrow at $51,850, driven by $420 million in spot ETF inflows squeezing shorts trapped below the reclaimed $50,000 level.";

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${trimmed.length}`);
  }
  if (!trimmed.endsWith(".")) {
    throw new Error("entry must be one complete sentence");
  }
  const innerPeriods = trimmed.slice(0, -1).split(".").length - 1;
  if (innerPeriods !== 0) {
    throw new Error("entry must contain exactly one sentence");
  }
  // The brief demands an exact dated level: a whole-dollar BTC price
  // with a thousands separator, and the word "tomorrow" pinning the date.
  if (!/\$\d{2},\d{3}\b/.test(trimmed)) {
    throw new Error("entry must name an exact BTC/USD price level");
  }
  if (!/\btomorrow\b/i.test(trimmed)) {
    throw new Error("entry must date the call to tomorrow");
  }
  const hedges = ["maybe", "could", "possibly", "might", "perhaps"];
  const lower = trimmed.toLowerCase();
  for (const hedge of hedges) {
    if (lower.includes(hedge)) {
      throw new Error(`hedging word not allowed: ${hedge}`);
    }
  }
  return trimmed;
}

const entry = validate(CALL);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${entry} (${entry.length} chars)`);
