"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Play, Sparkles } from "lucide-react";
import { useScopeModal } from "@/components/ScopeModalContext";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  const { openScopeModal } = useScopeModal();

  return (
    <section className="relative overflow-hidden border-b border-stone-200/90 bg-[#f7f6f2]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-72 w-[520px] -translate-x-1/2 rounded-full bg-blue-100/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-1/4 h-64 w-[440px] translate-x-1/2 rounded-full bg-stone-200/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Centered Editorial Headline */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-stone-200 bg-white/95 px-3.5 py-1.5 shadow-2xs">
            <Image
              src={PROFILE.headshotPath}
              alt="Sohail Sarwar"
              width={24}
              height={24}
              priority
              className="h-6 w-6 rounded-full object-cover"
            />
            <span className="text-xs font-bold text-[#0b0f18]">{PROFILE.name}</span>
            <span className="hidden text-stone-300 sm:inline">•</span>
            <span className="font-mono text-[11px] font-semibold text-blue-800">
              {PROFILE.roleLabel}
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.03em] text-[#0b0f18] sm:text-[54px] sm:leading-[1.06]">
            AI systems built for{" "}
            <span className="font-editorial font-normal italic text-blue-800">real rules</span>—not
            just pitch demos.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
            {PROFILE.subheadline}
          </p>
        </div>

        {/* 2-Column Dark / Light Split Action Cards (inset previews, consistent bottom padding) */}
        <div className="mx-auto mt-9 grid max-w-5xl gap-5 md:grid-cols-2">
          {/* Left Dark Split Card: AI Agents & Guardrails */}
          <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#0b0f18] p-7 text-white shadow-[0_20px_48px_-22px_rgba(11,15,24,0.45)] transition duration-200 hover:-translate-y-0.5 sm:p-8">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
                Agentic AI &amp; Policy Gates
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-[26px]">
                Ship safe AI{" "}
                <span className="font-editorial font-normal italic text-blue-300">agents</span> &amp;
                custom MVPs.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                Deterministic guardrails, FastAPI tool routing, and human-in-the-loop verification
                for fintech, ops, and SaaS teams.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openScopeModal("AI Agent Workflows, APIs & Guardrails")}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0b0f18] transition hover:bg-blue-100"
                >
                  Scope an AI Build
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  href="/work/sahara"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-white/60"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Try Sahara Live
                </Link>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 text-xs">
                <span className="font-semibold text-white">Sahara Policy Gate</span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                  ALLOW • $0 VARIANCE
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-300">
                <span>FinSight 5-Step PO Audit</span>
                <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-200">
                  NEEDS_APPROVAL
                </span>
              </div>
            </div>
          </div>

          {/* Right Light Split Card: Excel, Power BI & Ops Automation */}
          <div className="flex flex-col justify-between rounded-[28px] border border-stone-200 bg-white p-7 text-[#0b0f18] shadow-[0_20px_48px_-24px_rgba(11,15,24,0.12)] transition duration-200 hover:-translate-y-0.5 sm:p-8">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-800">
                Small Business &amp; Data Ops
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-[26px]">
                Automate{" "}
                <span className="font-editorial font-normal italic text-blue-800">
                  Excel, BI &amp;
                </span>{" "}
                daily workflows.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Turn messy multi-sheet workbooks, manual reconciliations, and slow reporting into
                automated Excel/Power BI &amp; n8n pipelines.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/work/ops-automation"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b0f18] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-blue-800"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Try OpsFlow MVP
                </Link>
                <button
                  type="button"
                  onClick={() => openScopeModal("Excel, Sheets & Business Automation")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2.5 text-xs font-semibold text-[#0b0f18] transition hover:border-[#0b0f18]"
                >
                  Request Automation
                </button>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-stone-200/90 bg-[#f7f6f2] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 pb-2.5 text-xs">
                <span className="font-semibold text-[#0b0f18]">Banking Reconciliation VBA</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-3 w-3" /> -20% CLOSE TIME
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
                <span>Healthcare &amp; Ops Analytics</span>
                <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-blue-800">
                  700K+ RECORDS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean centered utility row cleanly above the fold */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-stone-600">
          <a
            href="#systems"
            className="font-semibold text-[#0b0f18] underline underline-offset-4 hover:text-blue-800"
          >
            Browse all 5 interactive MVPs ↓
          </a>
          <span className="hidden text-stone-300 sm:inline">•</span>
          <span>{PROFILE.location}</span>
          <a
            href={PROFILE.servicesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-blue-800"
          >
            LinkedIn Services <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-blue-800"
          >
            GitHub (@agentic-liahos) <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
