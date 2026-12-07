// Christmas Day Bitcoin Call — writes the judged entry text to entry.txt.
// No dependencies; run with: node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC is ~$47,636 at 18:11 UTC on 7 Dec, +2.67% in a $45,552-$48,767 session and ~16.8% above Saturday's ~$40,800 low, its weakest since Jan 2024. That rebound followed last week's -23%, the worst since Jun 2022, and still leaves BTC -37% in 30 days and -47% YTD. Drivers: whether AI reassurance keeps fading the quantum/encryption fear that triggered the crash, this week's Fed decision, and support. The $40,800-$48,767 rebound's 38.2% retracement is ~$45,724, near the $45,552 daily low; both reflect the same rebound, so the overlap is only modest evidence. Christmas Day (25 Dec 2026): $50,000 (+5.0% from spot); range $45,600-$52,000, 55% subjective confidence. A daily close below $45,552 invalidates this recovery thesis.";

function fail(message: string): never {
  console.error(`entry validation failed: ${message}`);
  process.exit(1);
}

// Hard gate: UTF-8 text, 1-800 code points, not whitespace only.
const codePoints = [...ENTRY].length;
if (codePoints < 1 || codePoints > 800) fail(`length ${codePoints} outside 1-800`);
if (ENTRY.trim().length === 0) fail("entry is whitespace only");
if (/ {2,}/.test(ENTRY)) fail("entry contains a double space");
if (!ENTRY.includes("Christmas Day (25 Dec 2026): $")) fail("missing Christmas price call");
if (!/range \$[\d,]+-\$[\d,]+/.test(ENTRY)) fail("missing price range");
if (!/\d+% subjective confidence/.test(ENTRY)) fail("missing stated confidence");
if (!ENTRY.includes("invalidates")) fail("missing invalidation level");

// Arithmetic consistency: point call inside its range, stated % matches spot,
// and the named 38.2% retracement of the $40,800-$48,767 rebound is exact.
const spot = 47636;
const point = 50000;
const rangeLow = 45600;
const rangeHigh = 52000;
if (point < rangeLow || point > rangeHigh) fail("point call outside stated range");
const statedPct = 5.0;
const actualPct = (point / spot - 1) * 100;
if (Math.abs(actualPct - statedPct) > 0.05) fail(`stated +${statedPct}% != actual ${actualPct.toFixed(2)}%`);
const retracement = 48767 - 0.382 * (48767 - 40800);
if (Math.round(retracement) !== 45724) fail(`retracement ${retracement} != ~$45,724`);
const reboundPct = (spot / 40800 - 1) * 100;
if (Math.abs(reboundPct - 16.8) > 0.05) fail(`rebound ${reboundPct.toFixed(2)}% != ~16.8%`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte before reporting success.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) fail("read-back mismatch");
console.log(`wrote ${outPath}: ${codePoints} characters`);
