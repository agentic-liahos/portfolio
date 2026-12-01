"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Play, ShieldCheck, Sparkles } from "lucide-react";
import { useScopeModal } from "@/components/ScopeModalContext";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  const { openScopeModal } = useScopeModal();

  return (
    <section className="relative overflow-hidden border-b border-stone-200/90 bg-[#f7f6f2]">
      {/* Subtle dual ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-80 w-[540px] -translate-x-1/2 rounded-full bg-blue-100/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-1/4 h-72 w-[460px] translate-x-1/2 rounded-full bg-stone-200/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22">
        {/* Floating Wellfound-style live status chips (desktop >= xl) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:flex items-center gap-2.5 rounded-full border border-stone-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-[#0b0f18] shadow-[0_14px_32px_-14px_rgba(11,15,24,0.2)] absolute left-6 top-20 rotate-[-2deg]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>5 Live MVPs · Ready to test</span>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:flex items-center gap-2.5 rounded-full border border-stone-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-[#0b0f18] shadow-[0_14px_32px_-14px_rgba(11,15,24,0.2)] absolute right-6 top-24 rotate-[2deg]"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-blue-700" />
          <span>2.5+ yrs Regulated Banking Ops</span>
        </div>

        {/* Centered Editorial Headline */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-stone-200 bg-white/90 px-3.5 py-1.5 shadow-2xs">
            <Image
              src={PROFILE.headshotPath}
              alt="Sohail Sarwar"
              width={24}
              height={24}
              className="h-6 w-6 rounded-full object-cover"
            />
            <span className="text-xs font-bold text-[#0b0f18]">{PROFILE.name}</span>
            <span className="text-stone-300">•</span>
            <span className="font-mono text-[11px] font-semibold text-blue-800">
              {PROFILE.roleLabel}
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-[#0b0f18] sm:text-[58px] sm:leading-[1.06]">
            AI systems built for{" "}
            <span className="font-editorial font-normal italic text-blue-800">real rules</span>—not
            just pitch demos.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
            {PROFILE.subheadline}
          </p>
        </div>

        {/* Wellfound-style 2-Column Dark / Light Split Cards */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
          {/* Left Dark Split Card: AI Agents & Guardrails */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0f18] p-7 pb-0 text-white shadow-[0_20px_48px_-20px_rgba(11,15,24,0.45)] transition duration-200 hover:-translate-y-1 sm:p-9 sm:pb-0">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
                Agentic AI &amp; Policy Gates
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-[28px]">
                Ship safe AI{" "}
                <span className="font-editorial font-normal italic text-blue-300">agents</span> &amp;
                custom MVPs.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                Deterministic guardrails, FastAPI tool routing, and human-in-the-loop verification
                built for fintech, ops, and SaaS teams.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openScopeModal("AI Agent & Policy Guardrail Build")}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0b0f18] transition hover:bg-blue-100"
                >
                  Scope an AI Build
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  href="/work/sahara"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-white/50"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Try Sahara Live
                </Link>
              </div>
            </div>

            {/* Clipped bottom product preview window */}
            <div className="mt-7 -mx-1 rounded-t-2xl border border-b-0 border-white/15 bg-white/5 p-4 backdrop-blur-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-xs">
                <span className="font-semibold text-white">Sahara Policy Gate</span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                  ALLOW • $0 VARIANCE
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-stone-300">
                <span>FinSight 5-Step PO Audit</span>
                <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-200">
                  NEEDS_APPROVAL
                </span>
              </div>
            </div>
          </div>

          {/* Right Light Split Card: Excel, Power BI & Ops Automation */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-stone-200 bg-white p-7 pb-0 text-[#0b0f18] shadow-[0_20px_48px_-24px_rgba(11,15,24,0.14)] transition duration-200 hover:-translate-y-1 sm:p-9 sm:pb-0">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-800">
                Small Business &amp; Data Ops
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-[28px]">
                Automate{" "}
                <span className="font-editorial font-normal italic text-blue-800">
                  Excel, BI &amp;
                </span>{" "}
                daily workflows.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                Turn messy multi-sheet workbooks, manual reconciliations, and slow reporting into
                automated Excel/Power BI &amp; n8n pipelines.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/work/ops-automation"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b0f18] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-blue-800"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Try OpsFlow MVP
                </Link>
                <button
                  type="button"
                  onClick={() => openScopeModal("Excel, Power BI & Workflow Automation")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2.5 text-xs font-semibold text-[#0b0f18] transition hover:border-[#0b0f18]"
                >
                  Request Automation
                </button>
              </div>
            </div>

            {/* Clipped bottom product preview window */}
            <div className="mt-7 -mx-1 rounded-t-2xl border border-b-0 border-stone-200 bg-[#f7f6f2] p-4">
              <div className="flex items-center justify-between border-b border-stone-200/80 pb-2.5 text-xs">
                <span className="font-semibold text-[#0b0f18]">Banking Reconciliation VBA</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-3 w-3" /> -20% CLOSE TIME
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-stone-600">
                <span>Healthcare &amp; Ops Analytics</span>
                <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-blue-800">
                  700K+ RECORDS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Centered secondary link + social links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-stone-600">
          <a
            href="#systems"
            className="font-semibold text-[#0b0f18] underline underline-offset-4 hover:text-blue-800"
          >
            Just looking? Browse all 5 interactive MVPs ↓
          </a>
          <span className="hidden sm:inline text-stone-300">•</span>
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

        {/* Clickable 4-system proof bar jumping directly into each MVP */}
        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.proofStrip.map((item) => (
            <Link
              key={item.name}
              href={item.slug}
              className="group rounded-2xl border border-stone-200/90 bg-white px-5 py-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-sm"
            >
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-blue-800">
                <span>{item.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition group-hover:opacity-100" />
              </div>
              <div className="mt-1 text-lg font-extrabold tracking-tight text-[#0b0f18]">
                {item.metric}
              </div>
              <div className="mt-0.5 text-xs leading-snug text-stone-600">{item.detail}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
