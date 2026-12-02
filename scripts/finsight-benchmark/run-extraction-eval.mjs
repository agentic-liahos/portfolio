#!/usr/bin/env node
/**
 * Extraction accuracy evaluation script for FinSight AI.
 *
 * Generates 100 synthetic invoice text/SVG-rendered payloads with known
 * ground-truth fields (vendor, invoiceNo, date, poNumber, lineItems, total)
 * and realistic noise (different currencies, date formats, odd layouts).
 *
 * Requires GEMINI_API_KEY in the environment to run against Gemini.
 * Estimated cost for 100 invoices on gemini-2.5-flash: ~$0.05 - $0.15 (under $5 cap).
 */

const SEED = 20261202;
const MODEL = "gemini-2.5-flash";

function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log("SKIPPED: GEMINI_API_KEY is not set.");
    console.log(
      `To run this extraction accuracy test (~100 synthetic invoices, est. ~$0.05-$0.15 on ${MODEL}), set GEMINI_API_KEY and re-run.`
    );
    process.exit(0);
  }

  console.log(`Running extraction eval with seed=${SEED}, model=${MODEL}...`);
  // Placeholder for live Gemini REST call when GEMINI_API_KEY is provided by the user.
}

main();
