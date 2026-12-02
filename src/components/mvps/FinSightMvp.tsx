"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  Loader2,
  Mail,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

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
  emailSnippet: string;
}

const CASES: InvoiceCase[] = [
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
    emailSnippet:
      "Hi AP Team, attaching INV-8824 from Apex Cloud Supply Ltd. for $4,788 referencing PO-2026-811. Please process this week.",
  },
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
    emailSnippet:
      "Hello Finance, please find INV-8821 for $4,200 under PO-2026-811 from Apex Cloud Supply Ltd. Delivery signed.",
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
    emailSnippet:
      "URGENT: Remit $3,100 today for INV-8829 (Unverified Global Tech) against PO-2026-790.",
  },
];

export function FinSightMvp() {
  const [stage, setStage] = useState<"raw" | "running" | "result">("raw");
  const [logStep, setLogStep] = useState(0);
  const [activeId, setActiveId] = useState(CASES[0].id);
  const [billed, setBilled] = useState(CASES[0].billedTotal);
  const [poTotal, setPoTotal] = useState(CASES[0].poTotal);
  const [vendorOk, setVendorOk] = useState(CASES[0].vendorApproved);
  const [delivered, setDelivered] = useState(CASES[0].delivered);
  const [duplicate, setDuplicate] = useState(CASES[0].duplicate);
  const [emailMode, setEmailMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const current = CASES.find((c) => c.id === activeId) ?? CASES[0];

  useEffect(() => {
    if (stage !== "running") return;
    setLogStep(1);
    const timers = [
      setTimeout(() => setLogStep(2), 850),
      setTimeout(() => setLogStep(3), 1700),
      setTimeout(() => setLogStep(4), 2550),
      setTimeout(() => setLogStep(5), 3400),
      setTimeout(() => setLogStep(6), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [stage]);

  const loadCase = (c: InvoiceCase) => {
    setActiveId(c.id);
    setBilled(c.billedTotal);
    setPoTotal(c.poTotal);
    setVendorOk(c.vendorApproved);
    setDelivered(c.delivered);
    setDuplicate(c.duplicate);
  };

  const diffDollar = billed - poTotal;
  const rawDiffPct = poTotal > 0 ? (diffDollar / poTotal) * 100 : billed > 0 ? 100 : 0;
  const diffPct = Number(rawDiffPct.toFixed(1));
  const currencyOk = true; // Demo cases all use USD; engine supports invoiceCurrency === poCurrency
  const priceOk = poTotal > 0 ? Math.abs(rawDiffPct) <= 2 : billed === 0;
  const vendorValid = Boolean(current.vendor && current.vendor.trim().length > 0) && vendorOk;
  const nearDuplicate = CASES.some(
    (other) =>
      other.id !== current.id &&
      other.vendor === current.vendor &&
      Math.abs(other.billedTotal - billed) <= 0.01 * Math.max(billed, 1) &&
      other.invoiceNo !== current.invoiceNo
  );
  const isDuplicate = duplicate || nearDuplicate;

  const checks = [
    {
      name: "1. Intake & Vendor Registry Tool",
      ok: vendorValid,
      checking: `Reading invoice email & querying Approved Vendor Registry for "${current.vendor}"...`,
      detail: vendorValid
        ? `Matched "${current.vendor}" (active & tax-verified).`
        : `Flagged: "${current.vendor || "(missing)"}" is missing or not in Approved Vendor Registry.`,
    },
    {
      name: "2. Purchase Order Registry Lookup",
      ok: current.poMatch,
      checking: `Querying open Purchase Order records for ${current.poNumber}...`,
      detail: current.poMatch
        ? `Linked to open ${current.poNumber} ($${poTotal.toLocaleString()} authorized).`
        : `Flagged: ${current.poNumber} does not match an active Purchase Order.`,
    },
    {
      name: `3. 2% Price Cap Check (${diffPct >= 0 ? "+" : ""}${diffPct}%)`,
      ok: priceOk && currencyOk,
      checking: `Comparing $${billed.toLocaleString()} billed vs. $${poTotal.toLocaleString()} PO...`,
      detail:
        priceOk && currencyOk
          ? `$${billed.toLocaleString()} vs. $${poTotal.toLocaleString()} (${diffPct >= 0 ? "+" : ""}${diffPct}% within ±2% cap).`
          : `Flagged: $${billed.toLocaleString()} vs. $${poTotal.toLocaleString()} (${diffPct >= 0 ? "+" : ""}${diffPct}% / $${Math.abs(diffDollar).toLocaleString()} outside 2% cap or currency mismatch).`,
    },
    {
      name: "4. Warehouse Delivery Tool",
      ok: delivered,
      checking: `Checking warehouse receiving log for ${current.poNumber}...`,
      detail: delivered
        ? `Goods receipt signed & confirmed in warehouse log.`
        : `Flagged: No signed delivery receipt found for ${current.poNumber}.`,
    },
    {
      name: "5. Duplicate Ledger Shield",
      ok: !isDuplicate,
      checking: `Scanning historical payouts for ${current.invoiceNo}...`,
      detail: !isDuplicate
        ? `Unique bill — ${current.invoiceNo} has never been paid before.`
        : `Flagged: ${current.invoiceNo} matches a paid invoice or near-duplicate (same vendor & amount).`,
    },
  ];

  const allOk = checks.every((c) => c.ok);
  const blocked = !vendorValid || isDuplicate;
  const decision = allOk ? "CLEARED" : blocked ? "BLOCKED" : "HOLD";

  const failedReasons: string[] = [];
  if (!vendorOk) failedReasons.push(`"${current.vendor}" is not in the Approved Vendor Registry`);
  if (!current.poMatch) failedReasons.push(`${current.poNumber} does not match an active PO`);
  if (!priceOk) {
    failedReasons.push(
      `billed $${billed.toLocaleString()} vs. $${poTotal.toLocaleString()} PO (${diffPct >= 0 ? "+" : ""}${diffPct}% / $${Math.abs(diffDollar).toLocaleString()} outside the ±2% cap)`
    );
  }
  if (!delivered) failedReasons.push(`warehouse delivery receipt for ${current.poNumber} is missing`);
  if (duplicate) failedReasons.push(`${current.invoiceNo} already exists in paid invoices`);

  const memo = emailMode
    ? allOk
      ? `Subject: Payment Approved — ${current.invoiceNo}\n\nHi ${current.vendor}, ${current.invoiceNo} ($${billed.toLocaleString()}) matched ${current.poNumber} and delivery logs and is scheduled for payout.`
      : `Subject: Action Required — ${current.invoiceNo} on Hold\n\nHi ${current.vendor}, our finance check paused ${current.invoiceNo} because ${failedReasons.join("; ")}. Please share a corrected invoice or supporting receipt so we can release payout.`
    : allOk
      ? `Cleared for payout: ${current.invoiceNo} ($${billed.toLocaleString()}) matches ${current.poNumber}, approved vendor records, and signed delivery receipt.`
      : `${blocked ? "Do not pay" : "Hold for review"}: ${current.invoiceNo} flagged because ${failedReasons.join("; ")}.`;

  const maxCompare = Math.max(billed, poTotal, 1);
  const poBarPct = Math.round((poTotal / maxCompare) * 100);
  const billedBarPct = Math.round((billed / maxCompare) * 100);

  const handleCopyNote = () => {
    const note = emailMode ? memo : `${decision} — ${current.invoiceNo} (${current.vendor}): ${memo}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(note).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative space-y-6">
      {/* Ambient glows for Apple frosted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/3 h-64 w-96 rounded-full bg-blue-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-80 rounded-full bg-violet-500/10 blur-3xl"
      />

      {/* Header + Action */}
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
            Agentic AI • Invoice Reader + ERP/Ledger Tools + Finance Action Draft
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {stage === "result"
              ? "Verified Audit Decision & Agentic Finance Action"
              : "Inspect Incoming Vendor Bill Email—Then Run Agentic Audit"}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Powered by Agentic AI that reads messy vendor bills, queries your ledger tools, and drafts dispute actions.
          </p>
        </div>

        {stage === "raw" ? (
          <button
            type="button"
            onClick={() => {
              setEmailMode(false);
              setStage("running");
            }}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Run Agentic Audit
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStage("raw")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-white/40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Edit Invoice Again
          </button>
        )}
      </div>

      {/* Blurred Overlay during "running" */}
      {stage === "running" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0f18]/85 p-4 backdrop-blur-xl">
          <div className="w-full max-w-xl rounded-2xl border border-white/20 border-t-white/30 bg-[#111827]/95 p-6 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-cyan-300" />
                <span className="font-mono text-xs font-bold text-white">
                  FinSight Agentic Engine • Tool Trace ({current.invoiceNo})
                </span>
              </div>
              {logStep < 6 && (
                <button
                  type="button"
                  onClick={() => setStage("result")}
                  className="rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] font-bold text-slate-200 hover:border-white"
                >
                  Skip →
                </button>
              )}
            </div>

            <div className="mt-4 space-y-2.5">
              {checks.map((c, i) => {
                const stepNum = i + 1;
                const isDone = logStep > stepNum;
                const isCurrent = logStep === stepNum;
                const isPending = logStep < stepNum;

                return (
                  <div
                    key={c.name}
                    className={`rounded-xl border px-3.5 py-2.5 transition ${
                      isCurrent
                        ? "border-cyan-400/50 bg-cyan-500/10"
                        : isDone
                          ? c.ok
                            ? "border-emerald-500/25 bg-emerald-500/[0.06]"
                            : blocked && (i === 0 || i === 4)
                              ? "border-rose-500/40 bg-rose-500/10"
                              : "border-violet-400/40 bg-violet-500/10"
                          : "border-white/5 bg-white/[0.02] opacity-45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        {isCurrent ? (
                          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-cyan-300" />
                        ) : isDone ? (
                          c.ok ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          ) : (
                            <AlertTriangle
                              className={`h-3.5 w-3.5 shrink-0 ${
                                blocked && (i === 0 || i === 4) ? "text-rose-300" : "text-violet-300"
                              }`}
                            />
                          )
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20" />
                        )}
                        <span>{c.name}</span>
                      </div>

                      <span
                        className={`font-mono text-[10px] font-bold uppercase ${
                          isCurrent
                            ? "text-cyan-300"
                            : isDone
                              ? c.ok
                                ? "text-emerald-300"
                                : blocked && (i === 0 || i === 4)
                                  ? "text-rose-300"
                                  : "text-violet-300"
                              : "text-slate-500"
                        }`}
                      >
                        {isCurrent
                          ? "Querying..."
                          : isDone
                            ? c.ok
                              ? "Passed"
                              : "Flagged"
                            : "Queued"}
                      </span>
                    </div>

                    {!isPending && (
                      <p className="mt-1 pl-5.5 text-[11px] leading-relaxed text-slate-300">
                        {isCurrent ? c.checking : c.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <span className="font-mono text-[11px] text-slate-400">
                {logStep >= 6
                  ? `Agentic audit complete — Decision: ${decision}`
                  : `Running step ${Math.min(logStep, 5)} of 5...`}
              </span>
              {logStep >= 6 && (
                <button
                  type="button"
                  onClick={() => setStage("result")}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
                >
                  View Audit Decision →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage 1: Incoming Email + Editable Bill vs PO + Risk Switches */}
      {stage !== "result" && (
        <div className="relative space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => loadCase(c)}
                className={`rounded-2xl border p-4 text-left backdrop-blur-xl transition ${
                  activeId === c.id
                    ? "border-cyan-400/60 bg-white/[0.10] text-white"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25"
                }`}
              >
                <div className="text-xs font-bold text-white">{c.label}</div>
                <div className="mt-1 text-xs text-slate-400">
                  {c.invoiceNo} • {c.vendor}
                </div>
              </button>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-7 space-y-4">
              <div className="rounded-xl border border-white/10 bg-black/30 p-3.5 text-xs text-slate-300">
                <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-cyan-300">
                  <Mail className="h-3.5 w-3.5" /> Incoming Supplier Email (Agent Extracted)
                </div>
                {current.emailSnippet}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="font-mono text-[10px] font-bold uppercase text-cyan-300">
                    Vendor Invoice ({current.invoiceNo})
                  </div>
                  <div className="mt-1.5 text-xs text-slate-300">{current.vendor}</div>
                  <label className="mt-3 block text-[11px] text-slate-400">Billed Amount ($)</label>
                  <input
                    type="number"
                    value={billed}
                    onChange={(e) => setBilled(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-sm font-bold tabular-nums text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                    Approved PO ({current.poNumber})
                  </div>
                  <div className="mt-1.5 text-xs text-slate-300">Max Allowed Variance: 2%</div>
                  <label className="mt-3 block text-[11px] text-slate-400">PO Authorized ($)</label>
                  <input
                    type="number"
                    value={poTotal}
                    onChange={(e) => setPoTotal(Number(e.target.value) || 1)}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-sm font-bold tabular-nums text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
                <ShieldAlert className="h-4 w-4 text-violet-300" />
                2. Connected System Conditions
              </div>
              <div className="space-y-2 text-xs">
                <button
                  type="button"
                  onClick={() => setVendorOk((v) => !v)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left font-semibold ${
                    vendorOk
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-400/40 bg-rose-500/15 text-rose-200"
                  }`}
                >
                  Supplier Status: {vendorOk ? "✓ Approved Vendor" : "✕ Unknown Supplier"}
                </button>
                <button
                  type="button"
                  onClick={() => setDelivered((v) => !v)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left font-semibold ${
                    delivered
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-violet-400/40 bg-violet-500/15 text-violet-200"
                  }`}
                >
                  Goods Receipt: {delivered ? "✓ Delivery Confirmed" : "⚠ Receipt Missing"}
                </button>
                <button
                  type="button"
                  onClick={() => setDuplicate((v) => !v)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left font-semibold ${
                    !duplicate
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-400/40 bg-rose-500/15 text-rose-200"
                  }`}
                >
                  Ledger Check: {duplicate ? "✕ Duplicate Bill Found" : "✓ Unique Invoice ID"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 3: Frosted KPI Tiles + 5-Step Bar + Plain-English Reviewer Memo */}
      {stage === "result" && (
        <div className="relative space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Billed Amount", val: `$${billed.toLocaleString()}`, sub: current.invoiceNo, col: "text-white" },
              { label: "Approved PO", val: `$${poTotal.toLocaleString()}`, sub: current.poNumber, col: "text-slate-200" },
              {
                label: "Price Difference",
                val: `${diffPct >= 0 ? "+" : ""}${diffPct}%`,
                sub: priceOk ? "Within 2% cap" : `$${Math.abs(diffDollar).toLocaleString()} variance`,
                col: priceOk ? "text-emerald-300" : "text-violet-300",
              },
              {
                label: "Final Decision",
                val: decision,
                sub: allOk ? "Ready for payout" : "Paused before payout",
                col: allOk ? "text-emerald-300" : blocked ? "text-rose-300" : "text-violet-300",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-3.5 backdrop-blur-2xl shadow-[0_12px_32px_-16px_rgba(0,0,0,0.7)]"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {kpi.label}
                </div>
                <div className={`mt-1 text-xl font-extrabold tracking-tight tabular-nums ${kpi.col}`}>
                  {kpi.val}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-400">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-6 space-y-2.5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="text-xs font-bold text-white">5-Step Agent Tool Breakdown</span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300">
                  <FileCheck2 className="h-3.5 w-3.5" /> Exact Math Checks
                </span>
              </div>
              {checks.map((ck) => (
                <div
                  key={ck.name}
                  className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                    ck.ok
                      ? "border-white/10 bg-black/25"
                      : "border-violet-400/35 bg-violet-500/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-100">{ck.name}</span>
                    {ck.ok ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-violet-300" />
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">{ck.detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    {emailMode ? "Agent-Drafted Vendor Email" : "Plain-English Finance Reviewer Note"}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyNote}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200 transition hover:border-white/40"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        {emailMode ? "Copy Email Draft" : allOk ? "Copy Approval Note" : "Copy Dispute Note"}
                      </>
                    )}
                  </button>
                </div>
                <p className="whitespace-pre-line text-sm leading-relaxed text-white">{memo}</p>

                {/* Compact PO vs Billed Bar */}
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5 space-y-2.5 tabular-nums">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-slate-300">PO vs. Billed Comparison</span>
                    <span className={priceOk ? "text-emerald-300" : "text-violet-300"}>
                      {diffDollar === 0
                        ? "Exact Match"
                        : `${diffDollar > 0 ? "+" : "-"}$${Math.abs(diffDollar).toLocaleString()} gap`}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                        <span>Approved PO ({current.poNumber})</span>
                        <span className="font-mono text-slate-200">${poTotal.toLocaleString()}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                          style={{ width: `${poBarPct}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                        <span>Vendor Bill ({current.invoiceNo})</span>
                        <span className="font-mono text-slate-200">${billed.toLocaleString()}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            priceOk ? "bg-cyan-400" : "bg-violet-400"
                          }`}
                          style={{ width: `${billedBarPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ask Agent Follow-ups */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-slate-400">
                    <Sparkles className="h-3 w-3 text-cyan-300" /> Ask Agent:
                  </span>
                  <button
                    type="button"
                    onClick={() => setEmailMode((m) => !m)}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/60"
                  >
                    {emailMode ? "Show Internal Memo" : "Draft Supplier Email"}
                  </button>
                  {billed !== poTotal && (
                    <button
                      type="button"
                      onClick={() => setBilled(poTotal)}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/60"
                    >
                      Match Billed to PO (${poTotal.toLocaleString()})
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                  Why Teams Trust This Flow
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Agentic AI reads incoming invoices and queries ERP tools, while exact math and
                  duplicate rules enforce payout control with zero guesswork.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rule Engine Verification */}
      <div className="mt-6 rounded-xl border border-white/10 bg-black/30 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
            Rule engine verification
          </div>
          <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
            Seed: 20261202
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
          <span className="font-semibold text-white">
            500 seeded test cases, all 5 rules behave as specified (seed 20261202, reproducible).
          </span>{" "}
          This verifies that the 5 deterministic checks in{" "}
          <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-[11px] text-slate-200">
            FinSightMvp.tsx
          </code>{" "}
          behave as written on pre-extracted fields.{" "}
          <span className="text-amber-300/90">
            All data is synthetic — not client results or production numbers.
          </span>
        </p>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="font-mono text-[10px] uppercase text-slate-400">
              1. Spec Verification (500 cases)
            </div>
            <div className="mt-1 text-xs font-semibold text-emerald-300">
              500/500 behave as specified
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
              Proves rule logic matches its spec on pre-extracted boolean/numeric fields. Does not
              test PDF/email extraction.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="font-mono text-[10px] uppercase text-slate-400">
              2. Hard Edge-Case Suite (12 cases)
            </div>
            <div className="mt-1 text-xs font-semibold text-emerald-300">
              5 bugs found, now fixed · 12/12 passed
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
              Fixed unrounded 2% cap comparison, $0 PO hold, currency check, non-empty vendor
              validation, and 30-day near-duplicate detection.
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>
            Scripts:{" "}
            <a
              href="https://github.com/agentic-liahos/portfolio/blob/finsight-benchmark/scripts/finsight-benchmark/run-benchmark.mjs"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
            >
              run-benchmark.mjs
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/agentic-liahos/portfolio/blob/finsight-benchmark/scripts/finsight-benchmark/run-edge-cases.mjs"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
            >
              run-edge-cases.mjs
            </a>
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            Extraction eval: not run (no API key)
          </span>
        </div>
      </div>
    </div>
  );
}
