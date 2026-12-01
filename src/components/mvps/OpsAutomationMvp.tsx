"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  FileSpreadsheet,
  Loader2,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

type IssueFilter = "all" | "duplicate" | "formula" | "dates" | "blank";

interface RawRow {
  id: number;
  vendor: string;
  date: string;
  dept: string;
  amount: string;
  issue: Exclude<IssueFilter, "all"> | "ok";
}

const RAW_ROWS: RawRow[] = [
  { id: 1, vendor: "  apex cloud supply  ", date: "11/28/2026", dept: "Paeds Derm", amount: "$4,200.00", issue: "dates" },
  { id: 2, vendor: "APEX CLOUD SUPPLY", date: "2026-11-28", dept: "Paediatric Dermatology", amount: "4200", issue: "duplicate" },
  { id: 3, vendor: "Metro Med Logistics", date: "28-Nov-26", dept: "(blank)", amount: "$1,850.00", issue: "blank" },
  { id: 4, vendor: "City Health Ops", date: "2026/11/29", dept: "Outpatient", amount: "#REF!", issue: "formula" },
  { id: 5, vendor: "CareLine Diagnostics", date: "2026-11-29", dept: "Radiology", amount: "$2,640.00", issue: "ok" },
  { id: 6, vendor: "  metro med logistics", date: "29-11-2026", dept: "Outpatient", amount: "$920.00", issue: "dates" },
  { id: 7, vendor: "MedEquip Supply", date: "2026-11-30", dept: "Cardiology", amount: "$3,150.00", issue: "ok" },
  { id: 8, vendor: "City Health Ops", date: "2026-11-30", dept: "(blank)", amount: "#VALUE!", issue: "formula" },
];

const AUDIT_CARDS: {
  key: Exclude<IssueFilter, "all">;
  title: string;
  badge: string;
  detail: string;
}[] = [
  {
    key: "duplicate",
    title: "Duplicate Vendor Bill",
    badge: "$4,200 Saved",
    detail: "Same vendor & amount billed twice under different casing.",
  },
  {
    key: "formula",
    title: "Broken #REF! / #VALUE! Cells",
    badge: "2 Cells Quarantined",
    detail: "Broken Excel formulas isolated so totals never corrupt.",
  },
  {
    key: "dates",
    title: "Mixed Dates & Whitespace",
    badge: "3 Formats Fixed",
    detail: "Standardized MM/DD, DD-Mon-YY & trimmed extra spaces.",
  },
  {
    key: "blank",
    title: "Missing Department Codes",
    badge: "2 Rows Flagged",
    detail: "Auto-tagged for quick ops review before BI refresh.",
  },
];

const CLEANUP_STEPS = [
  {
    name: "1. Spreadsheet Reader & Vendor Agent",
    checking: "Trimming hidden spaces and unifying upper/lowercase supplier names...",
    detail: 'Unified "  apex cloud supply  " and "APEX CLOUD SUPPLY" → Apex Cloud Supply.',
  },
  {
    name: "2. Date Format Normalization Tool",
    checking: "Converting MM/DD/YYYY, DD-Mon-YY, and DD-MM-YYYY into one timeline...",
    detail: "Converted 3 inconsistent date styles into clean YYYY-MM-DD reporting dates.",
  },
  {
    name: "3. Duplicate Vendor Bill Shield",
    checking: "Checking for same-day duplicate amounts across differently spelled rows...",
    detail: "Blocked $4,200 duplicate bill (APEX CLOUD SUPPLY) before finance double-paid.",
  },
  {
    name: "4. Broken Formula Quarantine Tool",
    checking: "Scanning spreadsheets for #REF! and #VALUE! cells that break totals...",
    detail: "Isolated 2 broken City Health Ops cells so executive totals stay 100% intact.",
  },
  {
    name: "5. Executive BI Refresh Agent",
    checking: "Grouping verified spend by department and daily cashflow...",
    detail: "Ready: $12,760 clean verified spend across 5 cost buckets with interactive filters.",
  },
];

const CLEAN_ROWS = [
  { vendor: "Apex Cloud Supply", date: "2026-11-28", dept: "Paediatric Dermatology", amount: "$4,200.00", status: "CLEARED" },
  { vendor: "Metro Med Logistics", date: "2026-11-28", dept: "Needs Dept Review", amount: "$1,850.00", status: "REVIEW" },
  { vendor: "CareLine Diagnostics", date: "2026-11-29", dept: "Radiology", amount: "$2,640.00", status: "CLEARED" },
  { vendor: "Metro Med Logistics", date: "2026-11-29", dept: "Outpatient", amount: "$920.00", status: "CLEARED" },
  { vendor: "MedEquip Supply", date: "2026-11-30", dept: "Cardiology", amount: "$3,150.00", status: "CLEARED" },
  { vendor: "City Health Ops", date: "2026-11-30", dept: "Outpatient", amount: "$0.00 (Audit)", status: "FIXED" },
];

const DEPT_BARS = [
  { dept: "Paediatric Dermatology", spend: "$4,200", pct: 100, note: "168-day waitlist bottleneck isolated" },
  { dept: "Cardiology", spend: "$3,150", pct: 75, note: "On-target SLA" },
  { dept: "Radiology", spend: "$2,640", pct: 63, note: "On-target SLA" },
  { dept: "Needs Dept Review", spend: "$1,850", pct: 44, note: "Missing dept flagged for review" },
  { dept: "Outpatient (Cleaned)", spend: "$920", pct: 22, note: "2 broken formulas quarantined" },
];

export function OpsAutomationMvp() {
  const [stage, setStage] = useState<"raw" | "running" | "result">("raw");
  const [activeIssue, setActiveIssue] = useState<IssueFilter>("all");
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [logStep, setLogStep] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopySummary = () => {
    const text =
      "OpsFlow Cleanup Complete: $12,760 verified spend across 5 cost buckets ($4,200 duplicate blocked, 2 broken formulas isolated, 3 date formats unified).";
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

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

  return (
    <div className="relative space-y-6">
      {/* Soft ambient light behind frosted Apple-glass cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/3 h-64 w-96 rounded-full bg-blue-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-80 rounded-full bg-violet-500/10 blur-3xl"
      />

      {/* Header + Primary Action */}
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
            Agentic AI • Raw Sheet → Tool-Use Cleanup → Clean Executive KPIs
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {stage === "result"
              ? "Clean Data + Actionable Power BI Insights"
              : "Inspect Messy Data & Live Audit Flags—Then Run the Agentic Cleanup"}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Powered by Agentic AI that audits raw spreadsheets, invokes cleanup routines, and updates executive views.
          </p>
        </div>

        {stage === "raw" ? (
          <button
            type="button"
            onClick={() => setStage("running")}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Run Cleanup &amp; Insights
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setStage("raw");
              setActiveIssue("all");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-white/40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Back to Raw Data
          </button>
        )}
      </div>

      {/* Blurred Agentic Overlay Modal during "running" */}
      {stage === "running" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0f18]/85 p-4 backdrop-blur-xl">
          <div className="w-full max-w-xl rounded-2xl border border-white/20 border-t-white/30 bg-[#111827]/95 p-6 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-2.5 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Bot className="h-4 w-4 text-cyan-300" />
                <span className="font-mono text-xs font-bold text-white">
                  OpsFlow Agentic Engine • Live 5-Step Run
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
              {CLEANUP_STEPS.map((s, i) => {
                const n = i + 1;
                const isDone = logStep > n;
                const isCurrent = logStep === n;
                const isPending = logStep < n;

                return (
                  <div
                    key={s.name}
                    className={`rounded-xl border px-3.5 py-2.5 transition ${
                      isCurrent
                        ? "border-cyan-400/50 bg-cyan-500/10"
                        : isDone
                          ? "border-emerald-500/25 bg-emerald-500/[0.06]"
                          : "border-white/5 bg-white/[0.02] opacity-45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        {isCurrent ? (
                          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-cyan-300" />
                        ) : isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20" />
                        )}
                        <span>{s.name}</span>
                      </div>
                      <span
                        className={`font-mono text-[10px] font-bold uppercase ${
                          isCurrent ? "text-cyan-300" : isDone ? "text-emerald-300" : "text-slate-500"
                        }`}
                      >
                        {isCurrent ? "Calling Tool..." : isDone ? "Fixed" : "Queued"}
                      </span>
                    </div>

                    {!isPending && (
                      <p className="mt-1 pl-5.5 text-[11px] leading-relaxed text-slate-300">
                        {isCurrent ? s.checking : s.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <span className="font-mono text-[11px] text-slate-400">
                {logStep >= 6
                  ? "Cleanup complete — 6 verified rows ready for reporting"
                  : `Running agent step ${Math.min(logStep, 5)} of 5...`}
              </span>
              {logStep >= 6 && (
                <button
                  type="button"
                  onClick={() => setStage("result")}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
                >
                  View Clean Dashboard →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage 1: Raw Data (Left) + Interactive Audit (Right) */}
      {stage !== "result" && (
        <div className="relative grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                <FileSpreadsheet className="h-4 w-4 text-rose-400" />
                Raw Client Export (8 Rows)
              </span>
              {activeIssue !== "all" && (
                <button
                  type="button"
                  onClick={() => setActiveIssue("all")}
                  className="text-[11px] font-semibold text-cyan-300 hover:underline"
                >
                  Clear Highlight
                </button>
              )}
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/30">
              <table className="w-full text-left text-xs tabular-nums">
                <thead className="border-b border-white/10 text-[10px] uppercase text-slate-400">
                  <tr>
                    <th className="p-2.5">Vendor</th>
                    <th className="p-2.5">Date</th>
                    <th className="p-2.5">Dept</th>
                    <th className="p-2.5">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  {RAW_ROWS.map((r) => {
                    const highlighted = activeIssue !== "all" && r.issue === activeIssue;
                    const dimmed = activeIssue !== "all" && r.issue !== activeIssue;
                    return (
                      <tr
                        key={r.id}
                        className={`transition ${
                          highlighted
                            ? "bg-violet-500/20 ring-1 ring-inset ring-violet-400/50"
                            : dimmed
                              ? "opacity-40"
                              : ""
                        }`}
                      >
                        <td className="p-2.5 font-mono text-[11px]">{r.vendor}</td>
                        <td className="p-2.5 font-mono text-[11px]">{r.date}</td>
                        <td className="p-2.5 text-[11px]">{r.dept}</td>
                        <td
                          className={`p-2.5 font-mono text-[11px] font-bold ${
                            r.amount.startsWith("#") ? "text-rose-300" : ""
                          }`}
                        >
                          {r.amount}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
              <ShieldAlert className="h-4 w-4 text-violet-300" />
              Live Audit Flags (Click to Highlight Rows)
            </div>
            <div className="space-y-2.5">
              {AUDIT_CARDS.map((card) => {
                const selected = activeIssue === card.key;
                return (
                  <button
                    key={card.key}
                    type="button"
                    onClick={() => setActiveIssue(selected ? "all" : card.key)}
                    className={`w-full rounded-xl border p-3.5 text-left transition ${
                      selected
                        ? "border-violet-400/70 bg-violet-500/15"
                        : "border-white/10 bg-black/30 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">{card.title}</span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-violet-300">
                        {card.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">{card.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Stage 3: Clean Data + Interactive Power BI Cross-Filtered Charts + How It Was Cleaned */}
      {stage === "result" && (() => {
        const filteredRows =
          selectedDept === "all"
            ? CLEAN_ROWS
            : CLEAN_ROWS.filter((r) =>
                selectedDept === "Outpatient (Cleaned)"
                  ? r.dept === "Outpatient"
                  : r.dept === selectedDept
              );

        return (
          <div className="relative space-y-4">
            {/* Compact Power BI KPI Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Cleaned Spend", val: "$12,760", sub: "6 verified rows", col: "text-white" },
                { label: "Duplicate Saved", val: "$4,200", sub: "1 double bill stopped", col: "text-emerald-300" },
                { label: "Broken Formulas", val: "2 Fixed", sub: "#REF! & #VALUE! isolated", col: "text-violet-300" },
                { label: "Time Saved", val: "-20%", sub: "Faster daily closing", col: "text-cyan-300" },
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

            {/* Compact 2-Card Power BI Visual Row */}
            <div className="grid gap-4 lg:grid-cols-12">
              {/* Compact Bar Chart 1: Click-to-Filter Department Spend */}
              <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-4 backdrop-blur-2xl shadow-[0_20px_48px_-20px_rgba(0,0,0,0.7)] lg:col-span-7 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-white">
                    <BarChart3 className="h-3.5 w-3.5 text-cyan-300" />
                    Spend by Department (Click Bar to Filter)
                  </div>
                  {selectedDept !== "all" && (
                    <button
                      type="button"
                      onClick={() => setSelectedDept("all")}
                      className="text-[11px] font-semibold text-cyan-300 hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <div className="space-y-1.5 tabular-nums">
                  {DEPT_BARS.map((b) => {
                    const isSelected = selectedDept === b.dept;
                    return (
                      <button
                        key={b.dept}
                        type="button"
                        onClick={() => setSelectedDept(isSelected ? "all" : b.dept)}
                        className={`w-full rounded-xl border px-2.5 py-1.5 text-left transition ${
                          isSelected
                            ? "border-cyan-400/60 bg-cyan-400/15"
                            : "border-transparent hover:bg-white/[0.06]"
                        }`}
                      >
                        <div className="flex justify-between text-[11px]">
                          <span className="font-semibold text-white">{b.dept}</span>
                          <span className="font-mono text-cyan-300">{b.spend}</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-full rounded-full transition-all ${
                              isSelected
                                ? "bg-gradient-to-r from-emerald-400 to-teal-300"
                                : "bg-gradient-to-r from-blue-500 to-cyan-400"
                            }`}
                            style={{ width: `${b.pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Bar Chart 2: Daily Trend & Row Status */}
              <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-4 backdrop-blur-2xl shadow-[0_20px_48px_-20px_rgba(0,0,0,0.7)] lg:col-span-5 flex flex-col justify-between space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Daily Spend Trend</span>
                  <span className="font-mono text-[10px] text-emerald-300">4 Cleared • 1 Review • 1 Fixed</span>
                </div>
                <div className="grid grid-cols-3 items-end gap-3 h-28 rounded-xl border border-white/10 bg-black/25 px-4 py-3 tabular-nums">
                  {[
                    { day: "Nov 28", val: "$6,050", h: "86%" },
                    { day: "Nov 29", val: "$3,560", h: "52%" },
                    { day: "Nov 30", val: "$3,150", h: "45%" },
                  ].map((d) => (
                    <div key={d.day} className="flex h-full flex-col items-center justify-end gap-1">
                      <span className="font-mono text-[10px] font-bold text-cyan-300">{d.val}</span>
                      <div
                        className="w-full max-w-[36px] rounded-t-md bg-gradient-to-t from-blue-500 to-cyan-300"
                        style={{ height: d.h }}
                      />
                      <span className="font-mono text-[10px] text-slate-400">{d.day}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-slate-400">
                    <Sparkles className="h-3 w-3 text-cyan-300" /> Ask Agent:
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedDept("Needs Dept Review")}
                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/60"
                  >
                    Isolate Review Row
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDept("Paediatric Dermatology")}
                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/60"
                  >
                    Top Spend Dept
                  </button>
                </div>
              </div>
            </div>

            {/* Cross-Filtered Clean Table (Frosted Glass) */}
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.09] via-white/[0.04] to-white/[0.02] p-4 backdrop-blur-2xl shadow-[0_20px_48px_-20px_rgba(0,0,0,0.7)] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-white">
                  Clean Report-Ready Table ({filteredRows.length} {filteredRows.length === 1 ? "Row" : "Rows"}
                  {selectedDept !== "all" ? ` • Filtered: ${selectedDept}` : ""})
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Ready for Excel / Power BI
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySummary}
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
                        Copy Summary
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/25">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="border-b border-white/10 text-[10px] uppercase text-slate-400">
                    <tr>
                      <th className="p-2.5">Vendor</th>
                      <th className="p-2.5">Date</th>
                      <th className="p-2.5">Department</th>
                      <th className="p-2.5">Amount</th>
                      <th className="p-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-slate-200">
                    {filteredRows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="p-2.5 font-medium">{row.vendor}</td>
                        <td className="p-2.5 font-mono">{row.date}</td>
                        <td className="p-2.5">{row.dept}</td>
                        <td className="p-2.5 font-mono">{row.amount}</td>
                        <td className="p-2.5">
                          <span
                            className={`rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] ${
                              row.status === "REVIEW" ? "text-violet-300" : "text-emerald-300"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Plain-English How It Was Cleaned & Verified Results Cards */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-4 backdrop-blur-xl">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" /> How It Was Cleaned
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Matched messy vendor names, unified mixed date formats, blocked a $4,200 double
                  bill, and isolated 2 broken formulas automatically.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-4 backdrop-blur-xl">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Banking Result
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Cut daily branch reconciliation closing time by 20% across 300+ transactions with
                  zero compliance errors.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-4 backdrop-blur-xl">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-violet-300">
                  <AlertTriangle className="h-3.5 w-3.5" /> Healthcare BI Result
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Turned 700,000+ raw patient records into clear dashboards—pinpointing a 168-day
                  department waitlist bottleneck.
                </p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
