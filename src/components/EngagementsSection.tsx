"use client";

import { AlertCircle, ArrowUpRight, Check, CheckCircle2 } from "lucide-react";
import { useScopeModal } from "@/components/ScopeModalContext";
import { DELIVERY_PROCESS, ENGAGEMENTS, FAILURE_CONTRAST } from "@/data/portfolio";

export function EngagementsSection() {
  const { openScopeModal } = useScopeModal();

  return (
    <>
      <section id="engagements" className="border-b border-stone-200 bg-[#f7f6f2] py-20 sm:py-24">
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

          {/* 3 Consulting Scopes (aligned footers, no redundant summary row above) */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ENGAGEMENTS.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-col justify-between rounded-[24px] border border-stone-200 bg-white p-7 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-bold text-blue-800">{offer.code}</span>
                    <span className="rounded-full border border-stone-200 bg-[#f7f6f2] px-2.5 py-0.5 font-medium text-stone-700">
                      {offer.timeline}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#0b0f18]">{offer.title}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xl font-extrabold tracking-tight text-blue-800">
                      {offer.priceAnchor}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-stone-500">
                      starting per fixed-scope milestone
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-stone-500">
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

                <div className="mt-6 flex flex-col items-start gap-3 border-t border-stone-100 pt-4">
                  <div className="flex flex-wrap gap-1.5">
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

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-stone-200 bg-white px-6 py-4 text-xs font-semibold text-[#0b0f18]">
            <span>✓ Payment: Upwork Escrow, Wise, or direct bank transfer (milestone-based)</span>
            <span>✓ Contract: Simple scope &amp; IP-ownership agreement (100% code yours)</span>
            <span>✓ Timezone: PKT (UTC+5), 4–6h daily overlap with UK/EU &amp; US East Coast mornings</span>
          </div>
        </div>
      </section>

      {/* Dark Contrast Band: Delivery Process + Architecture Comparison */}
      <section className="border-b border-stone-800 bg-[#0b0f18] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                Execution &amp; Architecture
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                From manual{" "}
                <span className="font-editorial font-normal italic text-blue-300">
                  bottleneck
                </span>{" "}
                to verified production.
              </h2>

              <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5 p-6">
                {FAILURE_CONTRAST.map((row) => (
                  <div
                    key={row.risk}
                    className="grid gap-2 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-2 sm:gap-4"
                  >
                    <div className="flex items-start gap-2 text-xs text-stone-400">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                      <span>{row.naive}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs font-medium text-white">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{row.mine}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openScopeModal()}
                  className="rounded-full bg-white px-6 py-3 text-xs font-bold text-[#0b0f18] transition hover:bg-blue-100"
                >
                  Start a Project Scope →
                </button>
                <a
                  href="#systems"
                  className="rounded-full border border-white/25 px-6 py-3 text-xs font-semibold text-white transition hover:border-white"
                >
                  Inspect Live MVPs
                </a>
              </div>
            </div>

            <div className="divide-y divide-white/12 border-t border-white/12 lg:col-span-6 lg:border-t-0">
              {DELIVERY_PROCESS.map((phase) => (
                <div key={phase.step} className="flex items-start gap-5 py-7 first:lg:pt-0">
                  <span className="font-mono text-sm font-bold text-blue-300">{phase.step}</span>
                  <div>
                    <h3 className="text-base font-bold text-white">{phase.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-300">{phase.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
