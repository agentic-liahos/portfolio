import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { CaseStudyPreview } from "@/components/CaseStudyPreview";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CASE_STUDIES } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Interactive Demo Lab — Test Live MVPs",
  description:
    "Explore interactive mini versions of Sahara, FinSight AI, BiteOps, OpsFlow, and MetroCast before booking a project scope.",
};

export default function WorkHubPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f7f6f2] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
              Multi-Page Interactive Demo Lab
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0b0f18] sm:text-5xl">
              Test Working Mini-Versions of{" "}
              <span className="font-editorial font-normal italic text-blue-800">Each System</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              Every card below opens a dedicated interactive demo showing what the real product does
              day-to-day—in plain English, without needing to read code.
            </p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {CASE_STUDIES.map((study, index) => (
              <article
                key={study.id}
                className={`flex flex-col justify-between rounded-[28px] border border-stone-200/90 bg-white p-7 shadow-2xs transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md sm:p-8 ${
                  index === 0 ? "lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8" : ""
                }`}
              >
                <div className={index === 0 ? "lg:col-span-6" : ""}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-800">
                      {study.tag}
                    </span>
                    <span className="rounded-full border border-stone-200 bg-[#f7f6f2] px-3 py-0.5 font-mono text-[10px] font-semibold text-stone-600">
                      {study.category}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold tracking-tight text-[#0b0f18] sm:text-2xl">
                    {study.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{study.subtitle}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-stone-200 bg-[#f7f6f2] px-2 py-0.5 font-mono text-[10px] text-stone-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/work/${study.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0f18] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      Open {study.name} Mini-App
                    </Link>
                    <Link
                      href="/#scope"
                      className="inline-flex items-center gap-1 text-xs font-bold text-stone-700 hover:text-blue-800"
                    >
                      Request Similar Build
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <div className={index === 0 ? "mt-6 lg:col-span-6 lg:mt-0" : "mt-5"}>
                  <div className="rounded-[20px] border border-stone-200/80 bg-[#f7f6f2] p-3">
                    <CaseStudyPreview id={study.id} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
