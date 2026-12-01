"use client";

import { Plus } from "lucide-react";
import { useScopeModal } from "@/components/ScopeModalContext";

const FAQS = [
  {
    q: "How fast can you deliver a working AI or Excel MVP?",
    a: "Focused automation scripts, Power BI / Excel cleanup tools, and single-workflow AI prototypes typically ship in 3 to 7 days. Policy-gated multi-agent apps or full-stack MVPs ship as testable milestones within 2 to 4 weeks.",
    defaultOpen: true,
  },
  {
    q: "How do you stop AI agents from hallucinating or making unsafe decisions?",
    a: "I keep LLMs strictly in the extraction and reasoning layer while hard business rules—spending caps, allowlists, price-variance tolerances, and human-in-the-loop approvals—run inside deterministic validation code before any external action fires.",
  },
  {
    q: "Can you automate messy Excel workbooks or Power BI without building a web app?",
    a: "Yes. Many small business engagements focus directly on Excel VBA macros, Power Query pipelines, SQL cleanup, and Power BI (DAX) KPI dashboards so your team keeps using the tools you already own.",
  },
  {
    q: "How do we get started on a project?",
    a: "Test any of the 5 live MVPs above first, then submit a quick brief using 'Scope a Project' (or the form below). I reply with a concrete architecture sketch, timeline, and fixed milestone estimate.",
  },
];

export function FaqSection() {
  const { openScopeModal } = useScopeModal();

  return (
    <section id="faq" className="border-b border-stone-200 bg-[#f7f6f2] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
              Common Questions
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0b0f18] sm:text-3xl">
              How Working Together{" "}
              <span className="font-editorial font-normal italic text-blue-800">Works</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Quick answers on turnaround, guardrails, and how engagements start—before we hop on a
              call.
            </p>
            <button
              type="button"
              onClick={() => openScopeModal()}
              className="mt-6 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-xs font-bold text-[#0b0f18] transition hover:border-[#0b0f18]"
            >
              Ask a Question →
            </button>
          </div>

          <div className="divide-y divide-stone-300/80 border-y border-stone-300/80 lg:col-span-8">
            {FAQS.map((item) => (
              <details key={item.q} open={item.defaultOpen} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-bold text-[#0b0f18] sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <Plus className="h-4 w-4 shrink-0 text-stone-500 transition-transform duration-200 group-open:rotate-45 group-open:text-[#0b0f18]" />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-relaxed text-stone-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
