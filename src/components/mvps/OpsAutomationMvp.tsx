"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, FileSpreadsheet, Play, RefreshCw } from "lucide-react";

interface RawRow {
  id: string;
  rawVendor: string;
  rawDate: string;
  department: string;
  amount: string;
  issue: string;
}

const MESSY_ROWS: RawRow[] = [
  {
    id: "1",
    rawVendor: "  apex cloud supply  ",
    rawDate: "11/28/2026",
    department: "Paeds Derm",
    amount: "$4,200.00",
    issue: "Whitespace & date format",
  },
  {
    id: "2",
    rawVendor: "APEX CLOUD SUPPLY",
    rawDate: "2026-11-28",
    department: "Paediatric Dermatology",
    amount: "4200",
    issue: "Duplicate + unnormalized dept",
  },
  {
    id: "3",
    rawVendor: "Metro Med Logistics",
    rawDate: "28-Nov-26",
    department: "",
    amount: "$1,850.50",
    issue: "Missing dept code",
  },
  {
    id: "4",
    rawVendor: "City Health Ops",
    rawDate: "2026/11/29",
    department: "Outpatient",
    amount: "ERROR: #REF!",
    issue: "Broken Excel formula",
  },
];

export function OpsAutomationMvp() {
  const [cleaned, setCleaned] = useState(true);
  const [deduplicate, setDeduplicate] = useState(true);
  const [normalizeDates, setNormalizeDates] = useState(true);
  const [flagErrors, setFlagErrors] = useState(true);

  const visibleCleanRows = [
    {
      vendor: "Apex Cloud Supply",
      date: normalizeDates ? "2026-11-28" : "11/28/2026",
      department: "Paediatric Dermatology",
      amount: "$4,200.00",
      status: "CLEARED",
    },
    ...(deduplicate
      ? []
      : [
          {
            vendor: "Apex Cloud Supply",
            date: "2026-11-28",
            department: "Paediatric Dermatology",
            amount: "$4,200.00",
            status: "DUPLICATE",
          },
        ]),
    {
      vendor: "Metro Med Logistics",
      date: normalizeDates ? "2026-11-28" : "28-Nov-26",
      department: "Unassigned (Flagged)",
      amount: "$1,850.50",
      status: "REVIEW DEPT",
    },
    {
      vendor: "City Health Ops",
      date: normalizeDates ? "2026-11-29" : "2026/11/29",
      department: "Outpatient",
      amount: flagErrors ? "$0.00 (Formula Audit)" : "#REF!",
      status: flagErrors ? "QUARANTINED" : "ERROR",
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-400">
            Interactive Excel &amp; BI Cleanup Pipeline
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            Watch Messy Spreadsheets Turn Into Clean, Decision-Ready KPIs
          </h2>
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300">
          Excel VBA • Power Query • Python • Power BI
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#111827] p-4">
        <div className="flex flex-wrap gap-3 text-xs">
          {[
            { label: "Auto-Deduplicate Rows", val: deduplicate, set: setDeduplicate },
            { label: "Standardize Dates & Vendors", val: normalizeDates, set: setNormalizeDates },
            { label: "Quarantine #REF! Formula Errors", val: flagErrors, set: setFlagErrors },
          ].map((opt) => (
            <label
              key={opt.label}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-slate-200"
            >
              <input
                type="checkbox"
                checked={opt.val}
                onChange={(e) => opt.set(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-600 bg-slate-800"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCleaned(false)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              !cleaned
                ? "bg-rose-500 text-white"
                : "border border-slate-700 bg-slate-900 text-slate-300"
            }`}
          >
            <RefreshCw className="h-3 w-3" />
            View Raw Messy Sheet
          </button>
          <button
            type="button"
            onClick={() => setCleaned(true)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              cleaned
                ? "bg-blue-600 text-white"
                : "border border-slate-700 bg-slate-900 text-slate-300"
            }`}
          >
            <Play className="h-3 w-3 fill-current" />
            Run Automated Cleanup
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Table View */}
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#111827] lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5 text-xs">
            <div className="flex items-center gap-2 font-bold text-white">
              <FileSpreadsheet className="h-4 w-4 text-blue-400" />
              <span>{cleaned ? "Normalized Output Table (Power BI Ready)" : "Raw Uploaded CSV / Excel Export"}</span>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              {cleaned ? `${visibleCleanRows.length} clean records` : `${MESSY_ROWS.length} raw rows`}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 bg-slate-900/70 font-mono text-[10px] uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-2.5">Vendor / Entity</th>
                  <th className="px-4 py-2.5">Date</th>
                  <th className="px-4 py-2.5">Department</th>
                  <th className="px-4 py-2.5">Amount</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {cleaned
                  ? visibleCleanRows.map((row, idx) => (
                      <tr key={`${row.vendor}-${idx}`} className="text-slate-200">
                        <td className="px-4 py-3 font-medium">{row.vendor}</td>
                        <td className="px-4 py-3 font-mono text-[11px] text-slate-300">{row.date}</td>
                        <td className="px-4 py-3 text-slate-300">{row.department}</td>
                        <td className="px-4 py-3 font-mono text-[11px]">{row.amount}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                              row.status === "CLEARED"
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-amber-500/15 text-amber-300"
                            }`}
                          >
                            {row.status === "CLEARED" ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <AlertTriangle className="h-3 w-3" />
                            )}
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  : MESSY_ROWS.map((row) => (
                      <tr key={row.id} className="text-slate-300">
                        <td className="px-4 py-3 font-mono text-[11px] text-rose-300">
                          &quot;{row.rawVendor}&quot;
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px]">{row.rawDate}</td>
                        <td className="px-4 py-3 text-slate-400">
                          {row.department || "(blank)"}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-amber-300">
                          {row.amount}
                        </td>
                        <td className="px-4 py-3 font-mono text-[10px] text-rose-400">
                          {row.issue}
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Executive KPI Output */}
        <div className="space-y-3 rounded-xl border border-slate-800 bg-[#111827] p-5 lg:col-span-4">
          <div className="border-b border-slate-800 pb-2.5 text-xs font-bold text-white">
            Automated Executive KPI Output
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5">
            <div className="font-mono text-[10px] text-slate-400">HEALTHCARE PIPELINE PROOF</div>
            <div className="mt-1 text-lg font-extrabold text-white">700,000+ Records</div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              Power Query ETL isolated 11% YoY surge &amp; 168-day department bottleneck.
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5">
            <div className="font-mono text-[10px] text-slate-400">BANKING VBA PROOF</div>
            <div className="mt-1 text-lg font-extrabold text-emerald-400">20% Faster Closing</div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              Eliminated manual copy-paste branch ledger sheets with zero audit variance.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
