"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Play, X } from "lucide-react";
import { CaseStudyPreview } from "@/components/CaseStudyPreview";
import { useScopeModal } from "@/components/ScopeModalContext";
import { CASE_STUDIES, CaseStudy, ProjectCategory } from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI Agents & Audits",
  "AI Products",
  "Excel & BI Automation",
  "Predictive AI",
];

export function CaseStudiesSection() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const [heroDemoMode, setHeroDemoMode] = useState<"safe" | "risky">("risky");
  const { openScopeModal } = useScopeModal();

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const visible =
    category === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === category);

  return (
    <section id="systems" className="border-b border-stone-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
              Selected Systems &amp; Interactive MVPs
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0b0f18] sm:text-3xl">
              Try Each System{" "}
              <span className="font-editorial font-normal italic text-blue-800">Live</span> Before
              We Talk
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-[#0b0f18] text-white"
                    : "border border-stone-300 bg-white text-stone-600 hover:border-stone-400 hover:text-[#0b0f18]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {visible.map((project, idx) => {
            const isFeaturedBanner = category === "All" && idx === 0 && visible.length === 5;
            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between rounded-[28px] border border-stone-200/90 bg-[#fcfcfd] p-7 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:bg-white hover:shadow-md sm:p-8 ${
                  isFeaturedBanner ? "lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8" : ""
                }`}
              >
                <div className={isFeaturedBanner ? "lg:col-span-6" : ""}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-800">
                      {isFeaturedBanner ? `FEATURED FLAGSHIP • ${project.tag}` : project.tag}
                    </span>
                    <span className="rounded-full border border-stone-200/80 bg-[#f7f6f2] px-3 py-0.5 font-mono text-[10px] font-semibold text-stone-600">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[#0b0f18] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{project.subtitle}</p>

                  {isFeaturedBanner && (
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/work/${project.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0f18] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        Launch Live MVP
                      </Link>
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-stone-700 hover:text-blue-800"
                      >
                        Technical Spec
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <div className={isFeaturedBanner ? "mt-6 lg:col-span-6 lg:mt-0" : ""}>
                  {isFeaturedBanner ? (
                    <div className="rounded-[20px] border border-stone-200/90 bg-[#f7f6f2] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-mono font-bold text-stone-600">
                          INTERACTIVE RULE SANDBOX (CLICK TO TEST)
                        </span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setHeroDemoMode("safe")}
                            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                              heroDemoMode === "safe"
                                ? "bg-emerald-700 text-white"
                                : "bg-white text-stone-700 border border-stone-200 hover:border-stone-400"
                            }`}
                          >
                            Safe ($40 Ride)
                          </button>
                          <button
                            type="button"
                            onClick={() => setHeroDemoMode("risky")}
                            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                              heroDemoMode === "risky"
                                ? "bg-amber-600 text-white"
                                : "bg-white text-stone-700 border border-stone-200 hover:border-stone-400"
                            }`}
                          >
                            Over Cap ($280 Order)
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 rounded-xl border border-stone-200 bg-white p-4 shadow-2xs">
                        {heroDemoMode === "safe" ? (
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#0b0f18]">
                              <span>Action: Book Approved Clinic Ride ($40)</span>
                              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] text-emerald-800">
                                ✓ ALLOW — AUTO-EXECUTED
                              </span>
                            </div>
                            <p className="text-xs text-stone-600">
                              Trusted destination verified • Within $100 daily cap • Logged to
                              immutable audit trail.
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#0b0f18]">
                              <span>Action: Pharmacy / Vendor Order ($280)</span>
                              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] text-amber-900">
                                ⚠ NEEDS_APPROVAL — PAUSED
                              </span>
                            </div>
                            <p className="text-xs text-stone-600">
                              Exceeds automated spend rule • Payment held until owner clicks Approve
                              in dashboard or Slack.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 rounded-[20px] border border-stone-200/80 bg-[#f7f6f2] p-3">
                      <CaseStudyPreview id={project.id} />
                    </div>
                  )}

                  <div className="mt-4 rounded-xl border border-stone-200/80 bg-[#f7f6f2]/65 px-4 py-3">
                    <div className="text-sm font-extrabold text-[#0b0f18]">
                      {project.focusMetric}
                    </div>
                    <div className="mt-0.5 text-xs text-stone-600">{project.focusLabel}</div>
                  </div>

                  {!isFeaturedBanner && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
                      <Link
                        href={`/work/${project.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0f18] px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        Test Interactive Demo
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-stone-700 hover:text-blue-800"
                      >
                        Architecture Spec
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Quick Technical Spec Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0f18]/65 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-800">
                  {selected.tag} • {selected.name}
                </span>
                <h3
                  id="case-study-modal-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-[#0b0f18]"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  {selected.subtitle}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-stone-200 p-2 text-stone-600 hover:bg-stone-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selected.image && (
              <Image
                src={selected.image}
                alt={selected.imageAlt ?? selected.title}
                width={1376}
                height={768}
                priority
                loading="eager"
                className="mt-5 w-full rounded-xl border border-stone-200 bg-stone-100"
              />
            )}

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-950">
                Why Prompt-Only AI Fails Here
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-800">
                {selected.whyPromptOnlyFails}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-800">
                Technical Architecture
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                {selected.architecture.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-700" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-800">
                Verified Outcomes
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                {selected.verifiedImpact.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
              <Link
                href={`/work/${selected.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-[#0b0f18] hover:border-blue-500"
              >
                <Play className="h-3 w-3 fill-blue-800 text-blue-800" />
                Open Interactive MVP
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  openScopeModal();
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0f18] px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Build Something Similar
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
