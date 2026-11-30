"use client";

import React, { useState } from "react";
import Link from "next/link";

type Dept = "sales" | "procurement" | "ops";

const SCENARIOS: Record<
  Dept,
  {
    tab: string;
    inputTitle: string;
    sampleInput: string;
    steps: string[];
    outputTitle: string;
    output: string;
    gate: string;
  }
> = {
  sales: {
    tab: "Sales & Quotes",
    inputTitle: "Incoming Customer RFQ Email",
    sampleInput:
      "Hi team, please quote 25x Cisco Catalyst 9200L-24P-4G and 10x APC Smart-UPS 1500VA for delivery to Johannesburg by Friday. Target budget ~$18,500.",
    steps: [
      "Extracted 2 SKUs + quantities + delivery deadline",
      "Checked ERP stock: 25x Cisco in JHB Hub (OK), 10x APC in CPT (2-day transfer)",
      "Calculated landed cost + 18% target margin -> Quote total: $17,940",
    ],
    outputTitle: "Drafted Quote & CRM Entry (Held for Approval)",
    output:
      "Quote #Q-4821 prepared at $17,940 (18.2% margin, delivery Friday via JHB+CPT split). CRM deal logged under Pending Quote.",
    gate: "NEEDS_APPROVAL — Margin & cross-hub transfer flagged for Sales Lead 1-click sign-off before email sends.",
  },
  procurement: {
    tab: "Procurement & Suppliers",
    inputTitle: "Overdue PO Trigger (#PO-1194)",
    sampleInput:
      "PO #1194 (40x Dell Latitude 5540, Supplier: Redington MEA) is 48h past promised dispatch ETA with no tracking number.",
    steps: [
      "Detected 48h SLA breach on PO #1194 linked to 3 open customer orders",
      "Cross-checked backup distributor pricing (+$28/unit, in stock)",
      "Generated supplier escalation email + backup-sourcing alert",
    ],
    outputTitle: "Supplier Escalation & Backup Plan",
    output:
      "Escalation draft ready for Redington MEA requesting airway bill within 4 hours; backup supplier option queued if ETA slips past tomorrow 10:00.",
    gate: "NEEDS_APPROVAL — External supplier email paused until Procurement Manager clicks Approve.",
  },
  ops: {
    tab: "Ops & Finance Reporting",
    inputTitle: "Daily Cross-Department Digest",
    sampleInput:
      "Syncing Sales quotes, Warehouse stock sheets, and AP/AR aging ledger across 3 distribution hubs (08:00 run).",
    steps: [
      "Reconciled 142 daily orders against warehouse dispatch CSVs",
      "Flagged 4 low-stock high-velocity SKUs (<5 days cover)",
      "Highlighted 2 overdue B2B invoices (>30 days) for Finance follow-up",
    ],
    outputTitle: "Executive Ops Summary",
    output:
      "Net Margin: 19.4% | On-Time Dispatch: 96.5% | Action Items: Reorder Ubiquiti U6-Pro (3 days cover left), follow up Invoice #INV-902 ($12,400).",
    gate: "ALLOW — Read-only Slack/email digest posted automatically to Leadership channel.",
  },
};

export default function DistributionDemoPage() {
  const [dept, setDept] = useState<Dept>("sales");
  const [ran, setRan] = useState<boolean>(true);
  const [approved, setApproved] = useState<boolean>(false);

  const s = SCENARIOS[dept];

  const selectDept = (d: Dept) => {
    setDept(d);
    setRan(true);
    setApproved(false);
  };

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#0b0f18] px-4 py-8 md:px-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-medium underline underline-offset-4">
            ← Back to Portfolio
          </Link>
          <span className="rounded-full bg-[#0b0f18] px-3 py-1 text-[11px] font-semibold tracking-wider text-white">
            LIVE MVP · DISTRIBUTION AI AGENTS
          </span>
        </div>

        <header className="space-y-2 border-b border-[#0b0f18]/15 pb-5">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Multi-Department Distribution AI Agent Suite
          </h1>
          <p className="max-w-2xl text-sm text-[#0b0f18]/75">
            Interactive workflow preview for technology distribution teams—automating RFQ quoting,
            supplier ETA chasing, and daily stock/margin digests with human-in-the-loop approval gates.
          </p>
        </header>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(SCENARIOS) as Dept[]).map((key) => (
            <button
              key={key}
              onClick={() => selectDept(key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition border ${
                dept === key
                  ? "bg-[#0b0f18] text-white border-[#0b0f18]"
                  : "bg-white text-[#0b0f18] border-[#0b0f18]/20 hover:border-[#0b0f18]"
              }`}
            >
              {SCENARIOS[key].tab}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#0b0f18]/15 bg-white p-5 shadow-sm space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0b0f18]/55">
              1. Trigger Input — {s.inputTitle}
            </div>
            <div className="rounded-xl bg-[#f7f6f2] p-4 text-sm leading-relaxed border border-[#0b0f18]/10">
              {s.sampleInput}
            </div>
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0b0f18]/55">
                2. Agent Reasoning & Tool Steps
              </div>
              <ul className="space-y-2 text-sm">
                {s.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0b0f18] text-[11px] font-semibold text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-2xl border border-[#0b0f18]/15 bg-white p-5 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0b0f18]/55">
                3. Output & Policy Gate — {s.outputTitle}
              </div>
              {ran && (
                <>
                  <div className="rounded-xl bg-[#f7f6f2] p-4 text-sm leading-relaxed border border-[#0b0f18]/10">
                    {s.output}
                  </div>
                  <div className="rounded-xl border border-amber-500/40 bg-amber-50 p-3.5 text-xs text-amber-950">
                    <strong>Policy Gate:</strong> {s.gate}
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setApproved(true)}
                className="rounded-xl bg-[#0b0f18] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-90"
              >
                {approved ? "✓ Approved & Dispatched (Simulated)" : "Approve & Execute Action"}
              </button>
              <Link
                href="/#contact"
                className="rounded-xl border border-[#0b0f18]/25 px-4 py-2.5 text-xs font-semibold hover:bg-[#0b0f18] hover:text-white transition"
              >
                Scope This for Your Team
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
