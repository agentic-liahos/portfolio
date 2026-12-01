"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, FileCheck2, ShieldAlert } from "lucide-react";

interface InvoiceCase {
  id: string;
  label: string;
  invoiceNo: string;
  vendor: string;
  poNumber: string;
  poTotal: number;
  billedTotal: number;
  vendorApproved: boolean;
  poMatch: boolean;
  delivered: boolean;
  duplicate: boolean;
}

const CASES: InvoiceCase[] = [
  {
    id: "match",
    label: "Clean Match ($4,200)",
    invoiceNo: "INV-8821",
    vendor: "Apex Cloud Supply Ltd.",
    poNumber: "PO-2026-811",
    poTotal: 4200,
    billedTotal: 4200,
    vendorApproved: true,
    poMatch: true,
    delivered: true,
    duplicate: false,
  },
  {
    id: "overbill",
    label: "14% Overcharge Caught",
    invoiceNo: "INV-8824",
    vendor: "Apex Cloud Supply Ltd.",
    poNumber: "PO-2026-811",
    poTotal: 4200,
    billedTotal: 4788,
    vendorApproved: true,
    poMatch: true,
    delivered: true,
    duplicate: false,
  },
  {
    id: "dup",
    label: "Fake / Duplicate Bill",
    invoiceNo: "INV-8829",
    vendor: "Unverified Global Tech",
    poNumber: "PO-2026-790",
    poTotal: 3100,
    billedTotal: 3100,
    vendorApproved: false,
    poMatch: false,
    delivered: false,
    duplicate: true,
  },
];

export function FinSightMvp() {
  const [activeId, setActiveId] = useState(CASES[1].id);
  const [billed, setBilled] = useState(CASES[1].billedTotal);
  const [poTotal, setPoTotal] = useState(CASES[1].poTotal);
  const [vendorOk, setVendorOk] = useState(CASES[1].vendorApproved);
  const [delivered, setDelivered] = useState(CASES[1].delivered);
  const [duplicate, setDuplicate] = useState(CASES[1].duplicate);

  const current = CASES.find((c) => c.id === activeId) ?? CASES[1];

  const loadCase = (c: InvoiceCase) => {
    setActiveId(c.id);
    setBilled(c.billedTotal);
    setPoTotal(c.poTotal);
    setVendorOk(c.vendorApproved);
    setDelivered(c.delivered);
    setDuplicate(c.duplicate);
  };

  const diffPct = poTotal > 0 ? Number((((billed - poTotal) / poTotal) * 100).toFixed(1)) : 0;
  const priceOk = Math.abs(diffPct) <= 2;

  const checks = [
    { name: "1. Approved Vendor Registry", ok: vendorOk },
    { name: "2. Matching Purchase Order", ok: current.poMatch },
    { name: `3. Within 2% Price Tolerance (${diffPct >= 0 ? "+" : ""}${diffPct}%)`, ok: priceOk },
    { name: "4. Goods Delivery Confirmed", ok: delivered },
    { name: "5. Not a Duplicate Invoice", ok: !duplicate },
  ];

  const allOk = checks.every((c) => c.ok);
  const blocked = !vendorOk || duplicate;

  const memo = blocked
    ? `BLOCKED: Do not pay ${current.invoiceNo}. Vendor failed registry check or matching bill already exists in ledger.`
    : allOk
      ? `APPROVED FOR PAYMENT: All 5 finance checks passed for ${current.invoiceNo} ($${billed.toLocaleString()} matches ${current.poNumber}).`
      : `HOLD FOR REVIEW: ${current.invoiceNo} is billed at $${billed.toLocaleString()} vs. PO $${poTotal.toLocaleString()} (${diffPct >= 0 ? "+" : ""}${diffPct}% gap) or missing delivery confirmation.`;

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
          Mini App • Side-by-Side Invoice vs. Purchase Order Checker
        </p>
        <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
          Edit an Incoming Vendor Invoice—See What the 5-Step Auditor Catches
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => loadCase(c)}
            className={`rounded-xl border p-4 text-left transition ${
              activeId === c.id
                ? "border-blue-400 bg-slate-900 text-white"
                : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
            }`}
          >
            <div className="text-xs font-bold text-white">{c.label}</div>
            <div className="mt-1 text-xs text-slate-400">
              {c.invoiceNo} • {c.vendor}
            </div>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Editable Invoice vs PO Comparison */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-6 space-y-4">
          <h3 className="border-b border-slate-800 pb-3 text-sm font-bold text-white">
            1. Incoming Invoice vs. Company PO (Try Changing Values)
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="font-mono text-[10px] font-bold uppercase text-blue-300">
                Vendor Invoice ({current.invoiceNo})
              </div>
              <div className="mt-2 text-xs text-slate-300">{current.vendor}</div>
              <label className="mt-3 block text-[11px] text-slate-400">Billed Amount ($)</label>
              <input
                type="number"
                value={billed}
                onChange={(e) => setBilled(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-sm font-bold text-white focus:border-blue-400 focus:outline-none"
              />
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                Approved PO ({current.poNumber})
              </div>
              <div className="mt-2 text-xs text-slate-300">Max Allowed Variance: 2%</div>
              <label className="mt-3 block text-[11px] text-slate-400">PO Authorized Amount ($)</label>
              <input
                type="number"
                value={poTotal}
                onChange={(e) => setPoTotal(Number(e.target.value) || 1)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-sm font-bold text-white focus:border-blue-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => setVendorOk((v) => !v)}
              className={`rounded-lg border px-2 py-2 font-medium ${
                vendorOk
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-200"
              }`}
            >
              Vendor: {vendorOk ? "Approved" : "Unknown"}
            </button>
            <button
              type="button"
              onClick={() => setDelivered((v) => !v)}
              className={`rounded-lg border px-2 py-2 font-medium ${
                delivered
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border-amber-500/40 bg-amber-500/10 text-amber-200"
              }`}
            >
              Receipt: {delivered ? "Confirmed" : "Missing"}
            </button>
            <button
              type="button"
              onClick={() => setDuplicate((v) => !v)}
              className={`rounded-lg border px-2 py-2 font-medium ${
                !duplicate
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-200"
              }`}
            >
              {duplicate ? "Duplicate Found" : "Unique Bill"}
            </button>
          </div>
        </div>

        {/* Right: 5 Audit Checks + Plain-English AI Memo */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-bold text-white">2. Live Audit Result</span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold ${
                allOk
                  ? "bg-emerald-500/20 text-emerald-300"
                  : blocked
                    ? "bg-rose-500/20 text-rose-300"
                    : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {allOk ? <FileCheck2 className="h-3.5 w-3.5" /> : blocked ? <ShieldAlert className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
              {allOk ? "CLEARED FOR PAYMENT" : blocked ? "BLOCKED" : "HOLD FOR REVIEW"}
            </span>
          </div>

          <div className="space-y-2">
            {checks.map((ck) => (
              <div
                key={ck.name}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs"
              >
                <span className="text-slate-200">{ck.name}</span>
                {ck.ok ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-rose-400" />
                )}
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
            <div className="font-mono text-[10px] font-bold uppercase text-blue-300">
              AI Reviewer Note (Based Strictly on Checks Above)
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{memo}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
