"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, FileCheck2, Play, ShieldAlert } from "lucide-react";

interface SampleInvoice {
  id: string;
  invoiceNo: string;
  vendor: string;
  poRef: string;
  poAmountUsd: number;
  billedAmountUsd: number;
  vendorAuthorized: boolean;
  poMatched: boolean;
  goodsReceived: boolean;
  duplicateFound: boolean;
  aiSummary: string;
}

const SAMPLE_INVOICES: SampleInvoice[] = [
  {
    id: "clean",
    invoiceNo: "INV-8821",
    vendor: "Apex Cloud Supply Ltd.",
    poRef: "PO-2026-811",
    poAmountUsd: 4200,
    billedAmountUsd: 4200,
    vendorAuthorized: true,
    poMatched: true,
    goodsReceived: true,
    duplicateFound: false,
    aiSummary:
      "All 5 deterministic checks cleared. Approved vendor, exact PO-2026-811 match ($4,200), delivery confirmed, zero duplicates. Cleared for payment queue.",
  },
  {
    id: "overcharge",
    invoiceNo: "INV-8824",
    vendor: "Apex Cloud Supply Ltd.",
    poRef: "PO-2026-811",
    poAmountUsd: 4200,
    billedAmountUsd: 4788,
    vendorAuthorized: true,
    poMatched: true,
    goodsReceived: true,
    duplicateFound: false,
    aiSummary:
      "Flagged for AP review: Billed total ($4,788) exceeds PO-2026-811 ($4,200) by +14.0%, violating the 2% contract variance policy. Hold payout pending credit memo.",
  },
  {
    id: "duplicate",
    invoiceNo: "INV-8829",
    vendor: "Unverified Global Tech",
    poRef: "PO-2026-790",
    poAmountUsd: 3100,
    billedAmountUsd: 3100,
    vendorAuthorized: false,
    poMatched: false,
    goodsReceived: false,
    duplicateFound: true,
    aiSummary:
      "Blocked automatically: Vendor is not on the approved supplier registry, PO reference failed verification, and matching invoice fingerprint already exists in Q4 ledger.",
  },
];

export function FinSightMvp() {
  const [selected, setSelected] = useState<SampleInvoice>(SAMPLE_INVOICES[1]);
  const [hasRun, setHasRun] = useState(true);

  const variancePct = Number(
    (((selected.billedAmountUsd - selected.poAmountUsd) / selected.poAmountUsd) * 100).toFixed(1)
  );
  const variancePassed = Math.abs(variancePct) <= 2;

  const checks = [
    { label: "1. Vendor Authorization", passed: selected.vendorAuthorized },
    { label: "2. Purchase Order Match", passed: selected.poMatched },
    { label: `3. Price Variance (${variancePct >= 0 ? "+" : ""}${variancePct}% vs 2% cap)`, passed: variancePassed },
    { label: "4. Goods Receipt Confirmed", passed: selected.goodsReceived },
    { label: "5. Duplicate Invoice Detection", passed: !selected.duplicateFound },
  ];

  const allPassed = checks.every((c) => c.passed);
  const blocked = !selected.vendorAuthorized || selected.duplicateFound;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-400">
            Interactive 5-Step Invoice Audit Pipeline
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            Run Automated Accounts-Payable Verification
          </h2>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-[11px] text-slate-300">
          Policy Tolerance: Max ±2.0% Price Variance
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Invoice queue */}
        <div className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-5">
          <h3 className="border-b border-slate-800 pb-3 text-sm font-bold text-white">
            Select Sample Vendor Invoice
          </h3>

          <div className="mt-4 space-y-3">
            {SAMPLE_INVOICES.map((inv) => {
              const isSelected = selected.id === inv.id;
              return (
                <button
                  key={inv.id}
                  type="button"
                  onClick={() => {
                    setSelected(inv);
                    setHasRun(true);
                  }}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? "border-blue-500 bg-slate-900 text-white"
                      : "border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-blue-400">{inv.invoiceNo}</span>
                    <span className="text-slate-300">${inv.billedAmountUsd.toLocaleString()}</span>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white">{inv.vendor}</div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    Ref: {inv.poRef} (PO: ${inv.poAmountUsd.toLocaleString()})
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setHasRun(true)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Re-Run 5-Step Audit
          </button>
        </div>

        {/* Audit result */}
        <div className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <FileCheck2 className="h-4 w-4 text-blue-400" />
              <span>Audit Output — {selected.invoiceNo}</span>
            </div>

            {hasRun && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold ${
                  allPassed
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : blocked
                    ? "border-rose-500/40 bg-rose-500/10 text-rose-300"
                    : "border-amber-500/40 bg-amber-500/10 text-amber-300"
                }`}
              >
                {allPassed ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" /> CLEARED
                  </>
                ) : blocked ? (
                  <>
                    <ShieldAlert className="h-3.5 w-3.5" /> BLOCKED
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5" /> HOLD FOR REVIEW
                  </>
                )}
              </span>
            )}
          </div>

          <div className="mt-4 space-y-2">
            {checks.map((chk) => (
              <div
                key={chk.label}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-slate-200">{chk.label}</span>
                {chk.passed ? (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" /> PASS
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-rose-400">
                    <ShieldAlert className="h-3.5 w-3.5" /> FAIL
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-slate-800 bg-black/45 p-4">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-400">
              Grounded AI Compliance Summary (Gemini API)
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
              {selected.aiSummary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
