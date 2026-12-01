"use client";

import { useState } from "react";
import { BarChart3, CheckCircle2, FileSpreadsheet } from "lucide-react";

const RAW_ROWS = [
  { vendor: "  apex cloud supply  ", date: "11/28/2026", dept: "Paeds Derm", amount: "$4,200.00", issue: "Messy spacing & date" },
  { vendor: "APEX CLOUD SUPPLY", date: "2026-11-28", dept: "Paediatric Dermatology", amount: "4200", issue: "Duplicate invoice!" },
  { vendor: "Metro Med Logistics", date: "28-Nov-26", dept: "(blank)", amount: "$1,850.50", issue: "Missing dept tag" },
  { vendor: "City Health Ops", date: "2026/11/29", dept: "Outpatient", amount: "#REF!", issue: "Broken Excel formula" },
];

export function OpsAutomationMvp() {
  const [tab, setTab] = useState<"cleaner" | "dashboard">("cleaner");
  const [dedupe, setDedupe] = useState(true);
  const [fixDates, setFixDates] = useState(true);
  const [catchErrors, setCatchErrors] = useState(true);

  const cleanRows = [
    { vendor: "Apex Cloud Supply", date: fixDates ? "2026-11-28" : "11/28/2026", dept: "Paediatric Dermatology", amount: "$4,200.00", status: "READY" },
    ...(dedupe ? [] : [{ vendor: "Apex Cloud Supply", date: "2026-11-28", dept: "Paediatric Dermatology", amount: "$4,200.00", status: "DUPLICATE" }]),
    { vendor: "Metro Med Logistics", date: fixDates ? "2026-11-28" : "28-Nov-26", dept: "Flagged: Needs Dept", amount: "$1,850.50", status: "REVIEW" },
    { vendor: "City Health Ops", date: fixDates ? "2026-11-29" : "2026/11/29", dept: "Outpatient", amount: catchErrors ? "$0.00 (Audit)" : "#REF!", status: catchErrors ? "FIXED" : "ERROR" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
            Mini App • Automated Excel Cleaner + Business Dashboards
          </p>
          <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            See Raw Spreadsheets Cleaned &amp; Turned Into Executive Reports
          </h2>
        </div>

        <div className="inline-flex rounded-full border border-slate-700 bg-slate-900 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab("cleaner")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
              tab === "cleaner" ? "bg-blue-600 text-white" : "text-slate-300"
            }`}
          >
            <FileSpreadsheet className="h-3.5 w-3.5" /> 1. Spreadsheet Cleaner
          </button>
          <button
            type="button"
            onClick={() => setTab("dashboard")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
              tab === "dashboard" ? "bg-blue-600 text-white" : "text-slate-300"
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" /> 2. Power BI Case Metrics
          </button>
        </div>
      </div>

      {tab === "cleaner" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 lg:col-span-5 space-y-3">
            <div className="text-sm font-bold text-white">Before: Messy Raw Export (4 Rows)</div>
            <div className="space-y-2 text-xs">
              {RAW_ROWS.map((r, i) => (
                <div key={i} className="rounded-lg border border-slate-800 bg-slate-900 p-2.5">
                  <div className="flex justify-between font-mono text-slate-200">
                    <span>{r.vendor.trim()}</span>
                    <span className="text-rose-300">{r.amount}</span>
                  </div>
                  <div className="mt-1 text-[11px] text-amber-300">{r.issue}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2 text-[11px]">
              <button
                type="button"
                onClick={() => setDedupe((v) => !v)}
                className={`rounded-full border px-3 py-1 font-semibold ${dedupe ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200" : "border-slate-700 text-slate-400"}`}
              >
                {dedupe ? "✓ Remove Duplicates" : "Off: Duplicates"}
              </button>
              <button
                type="button"
                onClick={() => setFixDates((v) => !v)}
                className={`rounded-full border px-3 py-1 font-semibold ${fixDates ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200" : "border-slate-700 text-slate-400"}`}
              >
                {fixDates ? "✓ Standardize Dates" : "Off: Dates"}
              </button>
              <button
                type="button"
                onClick={() => setCatchErrors((v) => !v)}
                className={`rounded-full border px-3 py-1 font-semibold ${catchErrors ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200" : "border-slate-700 text-slate-400"}`}
              >
                {catchErrors ? "✓ Catch #REF!" : "Off: Formula Audit"}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-white">After: Clean Report-Ready Table</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> {dedupe ? "$4,200 Duplicate Blocked" : "Duplicates Kept"}
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 text-[10px] uppercase text-slate-400">
                  <tr>
                    <th className="p-3">Vendor</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {cleanRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-medium">{row.vendor}</td>
                      <td className="p-3 font-mono">{row.date}</td>
                      <td className="p-3">{row.dept}</td>
                      <td className="p-3 font-mono">{row.amount}</td>
                      <td className="p-3">
                        <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase text-blue-300">
              Banking Operations (Allied Bank VBA)
            </div>
            <div className="text-2xl font-extrabold text-white">-20% Daily Closing Latency</div>
            <p className="text-xs leading-relaxed text-slate-300">
              Automated daily balancing across 300+ Core Banking transactions with zero compliance
              errors—replacing manual branch spreadsheet cross-checks.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">
              Healthcare Capacity Power BI Audit
            </div>
            <div className="text-2xl font-extrabold text-white">700,000+ Patient Records</div>
            <p className="text-xs leading-relaxed text-slate-300">
              Pinpointed an 11% YoY waitlist rise and a 168-day bottleneck in Paediatric Dermatology
              so clinic leadership could reallocate resources cleanly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
