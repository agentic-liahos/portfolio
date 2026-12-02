#!/usr/bin/env node
/**
 * Extraction accuracy evaluation script for FinSight AI.
 *
 * Reads GEMINI_API_KEY and GEMINI_MODEL from .env (or process.env).
 * Generates synthetic invoice text payloads with known ground-truth fields
 * (vendor, invoiceNo, date, poNumber, total, currency) and realistic noise
 * (different date formats, currencies, odd layouts).
 *
 * Includes free-tier rate-limit delays and retries; stops on repeated failure.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SEED = 20261202;
const COUNT = 20;
const DELAY_MS = 4200; // ~14 RPM to respect free-tier limits
const MAX_CONSECUTIVE_FAILURES = 3;

function loadEnv() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const envPath = path.resolve(__dirname, "../../.env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim();
    if (!process.env[k]) process.env[k] = v;
  }
}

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

function generateSyntheticInvoices(count, seed) {
  const rng = createRng(seed);
  const vendors = [
    "Apex Cloud Supply Ltd.",
    "Northstar Logistics Co.",
    "Meridian Industrial",
    "Kestrel Packaging",
    "Beacon Office Systems",
  ];
  const currencies = ["USD", "EUR", "GBP"];
  const dateFormats = [
    (y, m, d) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
    (y, m, d) => `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`,
    (y, m, d) => `${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}-${y}`,
  ];

  const items = [];
  for (let i = 0; i < count; i++) {
    const vendor = vendors[Math.floor(rng() * vendors.length)];
    const invoiceNo = `INV-${9100 + i}`;
    const poNumber = `PO-2026-${2000 + i}`;
    const currency = currencies[Math.floor(rng() * currencies.length)];
    const total = Math.floor(rng() * 14000) + 500;
    const day = Math.floor(rng() * 28) + 1;
    const month = Math.floor(rng() * 12) + 1;
    const isoDate = `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const displayDate = dateFormats[i % dateFormats.length](2026, month, day);

    const rawText =
      i % 2 === 0
        ? `INVOICE ${invoiceNo}\nFrom: ${vendor}\nDate: ${displayDate}\nRef PO: ${poNumber}\nAmount Due: ${currency} ${total.toLocaleString()}\nPlease remit within 30 days.`
        : `*** BILLING NOTICE ***\nSupplier -> ${vendor} | Bill # ${invoiceNo}\nPurchase Order: ${poNumber} | Issued ${displayDate}\nTOTAL PAYABLE: ${total} ${currency}`;

    items.push({
      id: `EXT-${String(i + 1).padStart(3, "0")}`,
      rawText,
      groundTruth: { vendor, invoiceNo, poNumber, total, currency, date: isoDate },
    });
  }
  return items;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function callGemini(apiKey, model, rawText) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const prompt = `Extract JSON with keys: vendor, invoiceNo, poNumber, total (number), currency (3-letter code), date (YYYY-MM-DD). Return ONLY valid JSON.\n\n${rawText}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0, responseMimeType: "application/json" },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    const err = new Error(`HTTP ${res.status}: ${errText.slice(0, 200)}`);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  return JSON.parse(text);
}

async function main() {
  loadEnv();
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  if (!apiKey) {
    console.log("SKIPPED: GEMINI_API_KEY is not set.");
    process.exit(0);
  }

  const invoices = generateSyntheticInvoices(COUNT, SEED);
  const fields = ["vendor", "invoiceNo", "poNumber", "total", "currency", "date"];
  const fieldHits = Object.fromEntries(fields.map((f) => [f, 0]));
  let fullInvoiceHits = 0;
  let completed = 0;
  let consecutiveFailures = 0;
  const failures = [];

  console.log(`Running extraction eval: ${COUNT} synthetic invoices, model=${model}, seed=${SEED}`);

  for (const inv of invoices) {
    let attempt = 0;
    let extracted = null;
    while (attempt < 3) {
      attempt++;
      try {
        extracted = await callGemini(apiKey, model, inv.rawText);
        consecutiveFailures = 0;
        break;
      } catch (err) {
        if (err.status === 429 && attempt < 3) {
          await sleep(DELAY_MS * attempt * 2);
          continue;
        }
        failures.push({ id: inv.id, error: err.message });
        consecutiveFailures++;
        break;
      }
    }

    if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
      console.error(`STOPPED early after ${MAX_CONSECUTIVE_FAILURES} consecutive failures.`);
      break;
    }

    if (extracted) {
      completed++;
      let allMatch = true;
      for (const f of fields) {
        const expected = inv.groundTruth[f];
        const actual = extracted[f];
        const match =
          f === "total"
            ? Number(actual) === Number(expected)
            : String(actual ?? "").trim() === String(expected).trim();
        if (match) fieldHits[f]++;
        else allMatch = false;
      }
      if (allMatch) fullInvoiceHits++;
    }

    await sleep(DELAY_MS);
  }

  const summary = {
    seed: SEED,
    model,
    attempted: invoices.length,
    completed,
    failures,
    fullInvoiceAccuracyPct: completed > 0 ? Number(((fullInvoiceHits / completed) * 100).toFixed(2)) : 0,
    fieldAccuracyPct: Object.fromEntries(
      fields.map((f) => [f, completed > 0 ? Number(((fieldHits[f] / completed) * 100).toFixed(2)) : 0])
    ),
  };

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  fs.writeFileSync(path.join(__dirname, "extraction-results.json"), JSON.stringify(summary, null, 2));

  console.log("=== Extraction Eval Summary ===");
  console.log(JSON.stringify(summary, null, 2));
}

main();
