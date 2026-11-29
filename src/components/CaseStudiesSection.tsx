"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { CASE_STUDIES, CaseStudy, ProjectCategory } from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI Agents & Audits",
  "AI Apps",
  "Forecasting & ML",
];

export function CaseStudiesSection() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<CaseStudy | null>(null);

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
    <section id="systems" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700">
              Selected Builds
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#090d16] sm:text-3xl">
              Shipped AI Systems &amp; Case Studies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-[#090d16] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#090d16]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {visible.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#fcfcfd] transition hover:border-blue-400 hover:bg-white"
            >
              <div>
                {/* Consistent unified 4-node schematic header on ALL cards */}
                <div className="border-b border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      {project.tag}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{project.role}</span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {project.schematicSteps.map((step) => (
                      <div
                        key={step.code}
                        className="rounded-lg border border-slate-200/90 bg-slate-50/70 p-2.5"
                      >
                        <div className="font-mono text-[10px] font-bold text-blue-700">
                          {step.code}
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-[#090d16]">{step.title}</div>
                        <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                          {step.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold tracking-tight text-[#090d16]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-blue-700">
                    Solves: {project.clientProblem}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-4">
                    {project.verifiedImpact.map((out) => (
                      <div key={out} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{out}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 px-6 py-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#090d16] hover:text-blue-700"
                >
                  Inspect Architecture
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Architecture Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090d16]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  {selected.tag} • {selected.role}
                </span>
                <h3
                  id="case-study-modal-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-[#090d16]"
                >
                  {selected.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  Target Problem: {selected.clientProblem}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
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
                className="mt-5 w-full rounded-xl border border-slate-200"
              />
            )}

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-950">
                Why Prompt-Only AI Fails Here
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {selected.whyNaiveLlmFails}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-800">
                Technical Architecture (Layer 2 Breakdown)
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {selected.architecture.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-800">
                Verified Outcomes
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {selected.verifiedImpact.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href="#scope"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#090d16] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Build Something Similar
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
