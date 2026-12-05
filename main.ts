// main.ts — make.fun entry: "Bitcoin Closing Price on 7 December"
// Slug: u-shino-bitcoin-closing-price-on-7-december-ce99d0a2
// Account: @kingowi
//
// The program writes ONE prediction text to /output/entry.txt:
// exactly one exact BTC price in USD plus exactly one reasoning sentence.
// Pure Node TypeScript, no dependencies, no network calls, fully deterministic.
//
// ---------------------------------------------------------------------------
// REASONING (data checked 6 Dec 2026 ~03:50 WIB / 5 Dec 20:50 UTC)
// ---------------------------------------------------------------------------
// Binance BTC/USDT daily closes: 2 Dec $58,934.83 -> 3 Dec $52,853.16
// (low $50,855) -> 4 Dec $45,500 (low $42,000, -13.6% in a day) -> 5 Dec
// last ~$43,275, 24h low ~$42,615, Binance low $40,832.87, -9% on the day.
// BTC fell below $50,000 for the first time since August 2024, driven by
// quantum-computing panic plus a large liquidation cascade. Standard
// Chartered cut its year-end target to $60,000 from $100,000, and analyst
// ranges for the next 2-3 days sit at $39,941-$48,661 with a downward bias.
//
// Price choice: $42,750.
// - It sits just ABOVE the 5 Dec 24h low of $42,615, i.e. the market keeps
//   falling but the panic-selling pace slows and buyers defend the low that
//   was already tested on 5 Dec, instead of a fresh leg down toward $40,000.
// - It is NOT a round number and NOT hedged with "roughly/around": a
//   deliberate to-the-dollar call tied to a real, checkable level.
// - It is consistent with the sentence's mechanism: sellers still control
//   the tape after the $50,000 loss, so no bounce back above $45,000, but
//   the close stabilises just above the freshly tested $42,615 low.
// - The earlier entry's $51,400 (made when BTC was ~$54k) is stale and
//   deliberately NOT reused: price is now ~$43k and falling.
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry text: one exact price + one concrete reasoning sentence.
// Short, clean, no padding, no jargon, no second guess, no range.
const ENTRY_TEXT =
  "BTC/USDT daily close on 7 December 2026: $42,750. " +
  "Losing the 50k level triggered a liquidation cascade to the 42,615 low " +
  "on 5 December, and with sellers still in control the close settles " +
  "just above that low as panic selling slows.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 240;

function main(): void {
  // Gate 1: must be UTF-8 text, 1-240 characters, not whitespace-only.
  const charCount = [...ENTRY_TEXT].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    console.error(
      `entry text is ${charCount} characters, must be 1-${MAX_CHARS}`,
    );
    process.exit(1);
  }
  if (ENTRY_TEXT.trim().length === 0) {
    console.error("entry text is whitespace only");
    process.exit(1);
  }

  // Gate 2: exactly one price (one "$" amount) and two sentences — the
  // price sentence plus the one reasoning sentence. Levels named in the
  // reasoning carry no "$" so they can never be read as a second guess.
  const priceMatches = ENTRY_TEXT.match(/\$\d[\d,]*/g) ?? [];
  if (priceMatches.length !== 1) {
    console.error(
      `expected exactly one predicted price, found ${priceMatches.length} dollar amounts`,
    );
    process.exit(1);
  }
  const sentenceCount = ENTRY_TEXT.split(".").filter(
    (part) => part.trim().length > 0,
  ).length;
  if (sentenceCount !== 2) {
    console.error(`expected 2 sentences, found ${sentenceCount}`);
    process.exit(1);
  }

  // Write deterministically: same input, same bytes, every run.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
  console.log(`wrote ${charCount} characters to ${OUTPUT_PATH}`);
}

main();
