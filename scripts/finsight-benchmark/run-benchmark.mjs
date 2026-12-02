#!/usr/bin/env node
/**
 * Reproducible synthetic benchmark for the FinSight AI 5-stage rule engine.
 *
 * Engine source: src/components/mvps/FinSightMvp.tsx (lines 118-168).
 * Note: The 5-stage rule logic currently lives in front-end demo code; this
 * script runs that exact deterministic rule logic against 500 seeded synthetic
 * invoices (350 clean, 150 with planted errors).
 */

import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";

const SEED = 20261202;
const TOTAL_INVOICES = 500;
const CLEAN_COUNT = 350; // 70%
const ERROR_TYPES = [
  "duplicate",
  "price_gap_over_cap",
  "missing_delivery",
  "unapproved_vendor",
  "po_mismatch",
];
const PER_ERROR_COUNT = (TOTAL_INVOICES - CLEAN_COUNT) / ERROR_TYPES.length; // 30 each

// Mulberry32 deterministic PRNG
function createRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function shuffle(rng, arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Exact 5-stage rule logic from src/components/mvps/FinSightMvp.tsx (lines 118-168).
 */
function evaluateFinSightRules(inv) {
  const diffDollar = inv.billedTotal - inv.poTotal;
  const diffPct =
    inv.poTotal > 0 ? Number(((diffDollar / inv.poTotal) * 100).toFixed(1)) : 0;
  const priceOk = Math.abs(diffPct) <= 2;

  const checks = [
    { name: "1. Intake & Vendor Registry Tool", ok: inv.vendorApproved },
    { name: "2. Purchase Order Registry Lookup", ok: inv.poMatch },
    { name: "3. 2% Price Cap Check", ok: priceOk },
    { name: "4. Warehouse Delivery Tool", ok: inv.delivered },
    { name: "5. Duplicate Ledger Shield", ok: !inv.duplicate },
  ];

  const allOk = checks.every((c) => c.ok);
  const blocked = !inv.vendorApproved || inv.duplicate;
  const decision = allOk ? "CLEARED" : blocked ? "BLOCKED" : "HOLD";

  return { decision, checks, diffPct };
}

function generateDataset(seed) {
  const rng = createRng(seed);
  const labels = [];

  for (let i = 0; i < CLEAN_COUNT; i++) {
    labels.push("clean");
  }
  for (const errType of ERROR_TYPES) {
    for (let i = 0; i < PER_ERROR_COUNT; i++) {
      labels.push(errType);
    }
  }
  shuffle(rng, labels);

  const vendors = [
    "Apex Cloud Supply Ltd.",
    "Northstar Logistics Co.",
    "Meridian Industrial",
    "Kestrel Packaging",
    "Beacon Office Systems",
  ];

  return labels.map((label, idx) => {
    const poTotal = randInt(rng, 500, 15000);
    // Clean invoices have 0% to ±1.5% variance (within ±2% cap)
    const cleanVariancePct = (rng() * 3 - 1.5) / 100;
    let billedTotal = Math.round(poTotal * (1 + cleanVariancePct));
    let vendorApproved = true;
    let poMatch = true;
    let delivered = true;
    let duplicate = false;

    if (label === "price_gap_over_cap") {
      // Planted overcharge/undercharge strictly outside ±2% (3% to 25%)
      const overPct = randInt(rng, 3, 25) / 100;
      billedTotal = Math.round(poTotal * (1 + overPct));
    } else if (label === "unapproved_vendor") {
      vendorApproved = false;
    } else if (label === "po_mismatch") {
      poMatch = false;
    } else if (label === "missing_delivery") {
      delivered = false;
    } else if (label === "duplicate") {
      duplicate = true;
    }

    return {
      id: `SYN-${String(idx + 1).padStart(4, "0")}`,
      invoiceNo: `INV-${9000 + idx}`,
      vendor: vendors[idx % vendors.length],
      poNumber: `PO-2026-${1000 + idx}`,
      poTotal,
      billedTotal,
      vendorApproved,
      poMatch,
      delivered,
      duplicate,
      groundTruth: label,
    };
  });
}

function runBenchmark() {
  const dataset = generateDataset(SEED);

  const t0 = performance.now();
  const evaluations = dataset.map((inv) => ({
    id: inv.id,
    groundTruth: inv.groundTruth,
    ...evaluateFinSightRules(inv),
  }));
  const t1 = performance.now();

  const totalMs = t1 - t0;
  const avgMs = totalMs / dataset.length;

  const cleanTotal = evaluations.filter((e) => e.groundTruth === "clean").length;
  const cleanFalsePositives = evaluations.filter(
    (e) => e.groundTruth === "clean" && e.decision !== "CLEARED"
  ).length;
  const falsePositiveRatePct = Number(
    ((cleanFalsePositives / cleanTotal) * 100).toFixed(2)
  );

  const errorTotal = evaluations.filter((e) => e.groundTruth !== "clean").length;
  const errorCaught = evaluations.filter(
    (e) => e.groundTruth !== "clean" && e.decision !== "CLEARED"
  ).length;
  const overallDetectionRatePct = Number(
    ((errorCaught / errorTotal) * 100).toFixed(2)
  );

  const byErrorType = {};
  for (const errType of ERROR_TYPES) {
    const subset = evaluations.filter((e) => e.groundTruth === errType);
    const caught = subset.filter((e) => e.decision !== "CLEARED").length;
    byErrorType[errType] = {
      total: subset.length,
      caught,
      missed: subset.length - caught,
      detectionRatePct: Number(((caught / subset.length) * 100).toFixed(2)),
    };
  }

  const summary = {
    seed: SEED,
    totalInvoices: dataset.length,
    cleanInvoices: cleanTotal,
    errorInvoices: errorTotal,
    overallDetectionRatePct,
    errorCaught,
    errorMissed: errorTotal - errorCaught,
    falsePositiveRatePct,
    cleanFalsePositives,
    totalBatchMs: Number(totalMs.toFixed(3)),
    avgPerInvoiceMs: Number(avgMs.toFixed(5)),
    byErrorType,
  };

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  fs.writeFileSync(
    path.join(__dirname, "dataset.json"),
    JSON.stringify(dataset, null, 2)
  );
  fs.writeFileSync(
    path.join(__dirname, "results.json"),
    JSON.stringify(summary, null, 2)
  );

  console.log("=== FinSight 5-Stage Rule Engine Synthetic Benchmark ===");
  console.log(`Seed: ${summary.seed}`);
  console.log(
    `Dataset: ${summary.totalInvoices} invoices (${summary.cleanInvoices} clean, ${summary.errorInvoices} with planted errors)`
  );
  console.log(
    `Overall Detection Rate: ${summary.overallDetectionRatePct}% (${summary.errorCaught}/${summary.errorInvoices})`
  );
  console.log(
    `False-Positive Rate (clean): ${summary.falsePositiveRatePct}% (${summary.cleanFalsePositives}/${summary.cleanInvoices})`
  );
  console.log(
    `Batch Time: ${summary.totalBatchMs} ms | Avg/Invoice: ${summary.avgPerInvoiceMs} ms`
  );
  console.log("By Error Type:");
  for (const [k, v] of Object.entries(summary.byErrorType)) {
    console.log(
      `  - ${k}: ${v.detectionRatePct}% (${v.caught}/${v.total}, missed: ${v.missed})`
    );
  }
}

runBenchmark();
