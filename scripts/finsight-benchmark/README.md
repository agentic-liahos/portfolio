# FinSight Synthetic Verification & Benchmark Scripts

All scripts use a fixed seed (`20261202`) for reproducibility. All data is **synthetic** and does not represent client or production results.

## 1. Rule Engine Verification (500 seeded cases)
```bash
node scripts/finsight-benchmark/run-benchmark.mjs
```
- Runs the 5-stage deterministic rule logic from `src/components/mvps/FinSightMvp.tsx` (lines 118–168) on 500 synthetic invoices (350 clean, 150 with planted errors).
- **What it proves:** All 5 rules behave as specified on pre-extracted boolean/numeric fields.
- **What it does not prove:** Real-world PDF/email extraction accuracy or handling of ambiguous edge cases.

## 2. Hard Edge-Case Suite (10 borderline/ambiguous cases)
```bash
node scripts/finsight-benchmark/run-edge-cases.mjs
```
- Tests `2.00%` / `2.01%` / `1.99%` price gaps, near-duplicates, partial deliveries, `$0` POs, negative amounts, `null` vendors, and multi-currency mismatches.
- **Latest result:** `5/10` passed, `5/10` failed (e.g., `2.01%` rounds to `2.0%` via `toFixed(1)` and slips past the cap; `$0` PO sets `diffPct = 0` and passes; no currency or composite near-duplicate checks).

## 3. Extraction Accuracy Test (Not Run — No API Key)
```bash
GEMINI_API_KEY=your_key node scripts/finsight-benchmark/run-extraction-eval.mjs
```
- **Status:** Not run (no `GEMINI_API_KEY` configured in this environment).
- **Model & Cost:** Designed for `gemini-2.5-flash` on ~100 synthetic invoices; estimated cost is **~$0.05–$0.15** (well under a $5 cap).
