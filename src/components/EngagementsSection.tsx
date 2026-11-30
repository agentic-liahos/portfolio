"use client";

import { AlertCircle, ArrowUpRight, Check, CheckCircle2 } from "lucide-react";
import { useScopeModal } from "@/components/ScopeModalContext";
import {
  DELIVERY_PROCESS,
  ENGAGEMENTS,
  FAILURE_CONTRAST,
  WHO_I_BUILD_FOR,
} from "@/data/portfolio";

export function EngagementsSection() {
  const { openScopeModal } = useScopeModal();

  return (
    <section id="engagements" className="border-b border-stone-200 bg-[#f7f6f2] py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
              Ways to Work Together
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0b0f18] sm:text-3xl">
              Clear Scopes Built Around{" "}
              <span className="font-editorial font-normal italic text-blue-800">Shipping</span>{" "}
              Working Software
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openScopeModal()}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-[#0b0f18]"
          >
            Request scope &amp; availability
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Who I Help compact alignment */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {WHO_I_BUILD_FOR.map((item) => (
            <div
              key={item.audience}
              className="rounded-xl border border-stone-200 bg-white/80 p-4"
            >
              <div className="text-xs font-bold text-[#0b0f18]">{item.audience}</div>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">{item.need}</p>
            </div>
          ))}
        </div>

        {/* 3 Consulting Scopes */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {ENGAGEMENTS.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs transition hover:border-stone-300 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-bold text-blue-800">{offer.code}</span>
                  <span className="rounded-full border border-stone-200 bg-[#f7f6f2] px-2.5 py-0.5 font-medium text-stone-700">
                    {offer.timeline}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-[#0b0f18]">{offer.title}</h3>
                <p className="mt-1 text-xs font-medium text-stone-500">
                  Ideal for: {offer.idealFor}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{offer.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-stone-100 pt-4 text-xs text-stone-700">
                  {offer.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 leading-relaxed">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-4">
                <div className="flex flex-wrap gap-1">
                  {offer.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-stone-200 bg-[#f7f6f2] px-2 py-0.5 font-mono text-[10px] text-stone-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => openScopeModal(offer.formScope)}
                  className="text-xs font-bold text-blue-800 hover:underline"
                >
                  Scope this →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Rule-First Contrast + Delivery Cadence */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-7">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Why Rule-First Engineering Beats Prompt-Only Prototypes
            </div>
            <div className="mt-4 divide-y divide-stone-100">
              {FAILURE_CONTRAST.map((row) => (
                <div key={row.risk} className="grid gap-2 py-3 first:pt-0 last:pb-0 sm:grid-cols-2 sm:gap-4">
                  <div className="flex items-start gap-2 text-xs text-stone-500">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    <span>{row.naive}</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs font-medium text-[#0b0f18]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{row.mine}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-5">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500">
              How Delivery Works
            </div>
            <div className="mt-4 space-y-4">
              {DELIVERY_PROCESS.map((phase) => (
                <div key={phase.step} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0b0f18] font-mono text-[11px] font-bold text-white">
                    {phase.step}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-[#0b0f18]">{phase.title}</h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-stone-600">{phase.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
