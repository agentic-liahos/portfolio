"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useScopeModal } from "@/components/ScopeModalContext";
import { CASE_STUDIES, CaseStudy } from "@/data/portfolio";

interface Props {
  study: CaseStudy;
  children: React.ReactNode;
}

export function WorkPageShell({ study, children }: Props) {
  const { openScopeModal } = useScopeModal();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f7f6f2]">
        {/* Header & Quick Switcher */}
        <section className="border-b border-stone-200 bg-[#f7f6f2] py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#0b0f18]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Home
                </Link>
                <span className="text-stone-300">•</span>
                <Link
                  href="/work"
                  className="text-xs font-semibold text-blue-800 hover:underline"
                >
                  All 5 Demos
                </Link>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CASE_STUDIES.map((item) => (
                  <Link
                    key={item.id}
                    href={`/work/${item.id}`}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                      item.id === study.id
                        ? "bg-[#0b0f18] text-white"
                        : "border border-stone-300 bg-white text-stone-600 hover:border-stone-400"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-blue-800">
                  {study.tag} • INTERACTIVE MVP
                </p>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0b0f18] sm:text-4xl">
                  {study.title}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
                  {study.subtitle}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs lg:col-span-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  Key Outcome
                </div>
                <div className="mt-1 text-lg font-extrabold text-[#0b0f18]">
                  {study.focusMetric}
                </div>
                <div className="mt-0.5 text-xs text-stone-600">{study.focusLabel}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive MVP Playground */}
        <section className="border-b border-stone-200 bg-[#0b0f18] py-12 text-white sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
        </section>

        {/* Layer 2 Technical Architecture Breakdown */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-5">
                  <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-950">
                    Why Plain Chatbots Fail Here
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-800">
                    {study.whyPromptOnlyFails}
                  </p>
                </div>

                <div>
                  <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-600">
                    How the System Works
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-stone-700">
                    {study.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-700" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-600">
                    Real Business Outcome
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-stone-700">
                    {study.verifiedImpact.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                {study.image && (
                  <div className="overflow-hidden rounded-2xl border border-stone-200 bg-[#f7f6f2] p-2">
                    <Image
                      src={study.image}
                      alt={study.imageAlt ?? study.title}
                      width={1376}
                      height={768}
                      className="w-full rounded-xl"
                    />
                  </div>
                )}

                <div className="rounded-2xl border border-stone-200 bg-[#f7f6f2] p-6">
                  <h3 className="text-base font-bold text-[#0b0f18]">
                    Need a System Like {study.name}?
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    Tell me your workflow constraints and target launch date. I&apos;ll reply with a
                    clear architecture scope within 24 hours.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-stone-200 bg-white px-2 py-0.5 font-mono text-[11px] text-stone-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openScopeModal()}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b0f18] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800"
                  >
                    Scope a Similar Build
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
