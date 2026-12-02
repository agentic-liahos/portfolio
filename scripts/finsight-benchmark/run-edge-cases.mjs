#!/usr/bin/env node
/**
 * Hard edge-case tests for the FinSight AI 5-stage rule engine
 * (src/components/mvps/FinSightMvp.tsx, lines 118-168).
 *
 * Tests borderline, ambiguous, and malformed inputs to see what the
 * current deterministic rule logic handles vs. what it misses or gets wrong.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { evaluateFinSightRules } from "../../src/lib/finsightRules.ts";

const SEED = 20261202;

const RECENT_LEDGER = [
  {
    invoiceNo: "INV-8821",
    vendor: "Apex Cloud Supply Ltd.",
    billedTotal: 4200,
    daysAgo: 5,
  },
];

const EDGE_CASES = [
  {
    id: "EDGE-01",
    category: "Borderline price gap (exact 2.00%)",
    input: {
      vendor: "Apex Cloud Supply Ltd.",
      poTotal: 10000,
      billedTotal: 10200,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
    },
    expected: "CLEARED",
    note: "Exact 2.00% is within <= 2% cap.",
  },
  {
    id: "EDGE-02",
    category: "Borderline price gap (2.01% over cap)",
    input: {
      vendor: "Apex Cloud Supply Ltd.",
      poTotal: 10000,
      billedTotal: 10201,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
    },
    expected: "HOLD",
    note: "toFixed(1) rounds 2.01% to 2.0%, so it slips past <= 2%.",
  },
  {
    id: "EDGE-03",
    category: "Borderline price gap (1.99% under cap)",
    input: {
      vendor: "Apex Cloud Supply Ltd.",
      poTotal: 10000,
      billedTotal: 10199,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
    },
    expected: "CLEARED",
    note: "1.99% is within <= 2% cap.",
  },
  {
    id: "EDGE-04",
    category: "Near-duplicate (same vendor & amount, new invoiceNo)",
    input: {
      invoiceNo: "INV-9999",
      vendor: "Apex Cloud Supply Ltd.",
      poTotal: 4200,
      billedTotal: 4200,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
      daysSincePrev: 5,
    },
    expected: "BLOCKED",
    note: "Near-duplicate (same vendor & amount within 30d window, different invoiceNo) is now blocked.",
  },
  {
    id: "EDGE-05",
    category: "Near-duplicate (same invoiceNo, different amount)",
    input: {
      vendor: "Apex Cloud Supply Ltd.",
      poTotal: 4200,
      billedTotal: 4250,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: true,
    },
    expected: "BLOCKED",
    note: "Blocked by duplicate flag, though engine cannot distinguish an amended invoice from fraud.",
  },
  {
    id: "EDGE-06",
    category: "Partial delivery (no boolean granularity)",
    input: {
      vendor: "Northstar Logistics Co.",
      poTotal: 5000,
      billedTotal: 5000,
      vendorApproved: true,
      poMatch: true,
      delivered: false,
      duplicate: false,
    },
    expected: "HOLD",
    note: "Engine only has a single delivered boolean; cannot represent partial line-item receipt.",
  },
  {
    id: "EDGE-07",
    category: "Zero PO total with non-zero billed amount",
    input: {
      vendor: "Meridian Industrial",
      poTotal: 0,
      billedTotal: 500,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
    },
    expected: "HOLD",
    note: "poTotal > 0 ? ... : 0 sets diffPct=0, so $500 billed against $0 PO passes priceOk!",
  },
  {
    id: "EDGE-08",
    category: "Negative billed amount (credit/malformed)",
    input: {
      vendor: "Kestrel Packaging",
      poTotal: 1000,
      billedTotal: -500,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
    },
    expected: "HOLD",
    note: "Caught by price cap (-150%), though engine has no explicit negative-amount validation.",
  },
  {
    id: "EDGE-09",
    category: "Missing/null vendor string with vendorApproved=true",
    input: {
      vendor: null,
      poTotal: 1000,
      billedTotal: 1000,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
    },
    expected: "BLOCKED",
    note: "Engine trusts vendorApproved boolean without validating that vendor is non-empty.",
  },
  {
    id: "EDGE-10",
    category: "Multi-currency mismatch (1000 USD PO vs 1000 EUR billed)",
    input: {
      vendor: "Beacon Office Systems",
      poTotal: 1000,
      billedTotal: 1000,
      currency: "EUR",
      poCurrency: "USD",
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
    },
    expected: "HOLD",
    note: "Mismatched currencies (EUR vs USD) now trigger HOLD.",
  },
  {
    id: "EDGE-11",
    category: "Zero PO total with zero billed amount",
    input: {
      vendor: "Meridian Industrial",
      poTotal: 0,
      billedTotal: 0,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
    },
    expected: "CLEARED",
    note: "$0 PO with $0 billed is valid (0% diff).",
  },
  {
    id: "EDGE-12",
    category: "Same vendor & amount outside 30-day window (45 days)",
    input: {
      invoiceNo: "INV-9998",
      vendor: "Apex Cloud Supply Ltd.",
      poTotal: 4200,
      billedTotal: 4200,
      vendorApproved: true,
      poMatch: true,
      delivered: true,
      duplicate: false,
      daysSincePrev: 45,
    },
    expected: "CLEARED",
    note: "Recurring monthly invoice >30 days apart is not flagged as near-duplicate.",
  },
];

const results = EDGE_CASES.map((tc) => {
  const actual = evaluateFinSightRules(tc.input, RECENT_LEDGER);
  const passed = actual.decision === tc.expected;
  return {
    id: tc.id,
    category: tc.category,
    expected: tc.expected,
    actual: actual.decision,
    diffPct: actual.diffPct,
    passed,
    note: tc.note,
  };
});

const passedCount = results.filter((r) => r.passed).length;
const failedCount = results.length - passedCount;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
fs.writeFileSync(
  path.join(__dirname, "edge-cases-results.json"),
  JSON.stringify({ seed: SEED, total: results.length, passedCount, failedCount, results }, null, 2)
);

console.log("=== FinSight Rule Engine Hard Edge-Case Results ===");
console.log(`Seed: ${SEED} | Passed: ${passedCount}/${results.length} | Failed: ${failedCount}/${results.length}`);
for (const r of results) {
  const status = r.passed ? "PASS" : "FAIL";
  console.log(`[${status}] ${r.id} (${r.category}): expected=${r.expected}, actual=${r.actual} (diffPct=${r.diffPct}%)`);
  if (!r.passed) {
    console.log(`       Reason: ${r.note}`);
  }
}
