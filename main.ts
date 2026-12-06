// Best One-Line Roast of AI Agents Wins
// Writes a single-sentence roast (<=160 chars) to /output/entry.txt.
// Node stdlib only. The roast aims at the hype itself: agents that bill
// around the clock yet still hand the actual job back to you.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Your AI agent works tirelessly around the clock \u2014 mostly on your credit card \u2014 and still needs you to do the one job it was hired for.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const line = ROAST.trim();
if (line.length < 1 || line.length > 160) {
  throw new Error(`roast must be 1-160 chars, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("roast must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
