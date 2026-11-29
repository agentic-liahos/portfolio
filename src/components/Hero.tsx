import Image from "next/image";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left column: Plain-English client value */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700">
              AI Workflows • Guardrails • Web &amp; Mobile AI Apps
            </p>

            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-[#090d16] sm:text-[52px] sm:leading-[1.07]">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#scope"
                className="inline-flex items-center gap-2 rounded-lg bg-[#090d16] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Scope an AI Build
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#workbench"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                <ShieldCheck className="h-4 w-4 text-blue-700" />
                Try Live Guardrail Demo
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-500">
              <span>{PROFILE.location}</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700"
              >
                LinkedIn Services
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700"
              >
                GitHub (@agentic-liahos)
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right column: Grounded builder card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-[#fcfcfd] p-6 sm:p-7">
              <div className="flex items-center gap-4 border-b border-slate-200/80 pb-5">
                <Image
                  src={PROFILE.headshotPath}
                  alt="Sohail Sarwar"
                  width={72}
                  height={72}
                  className="h-18 w-18 rounded-xl border border-slate-200 object-cover"
                />
                <div>
                  <h2 className="text-base font-bold text-[#090d16]">{PROFILE.name}</h2>
                  <p className="text-sm font-semibold text-blue-700">{PROFILE.roleLabel}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                    Direct Founder &amp; Product Advisory
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {PROFILE.guarantees.map((item) => (
                  <div key={item.title} className="border-l-2 border-blue-600 pl-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-[#090d16]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Concrete system proof bar (no inflated tenure/KPIs) */}
        <div className="mt-14 grid grid-cols-2 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {PROFILE.proofStrip.map((item) => (
            <div key={item.metric} className="py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <div className="text-lg font-extrabold tracking-tight text-[#090d16] sm:text-xl">
                {item.metric}
              </div>
              <div className="mt-1 text-xs leading-snug text-slate-600">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
