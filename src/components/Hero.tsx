import Image from "next/image";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-200/90 bg-[#f7f6f2]">
      {/* Soft top radial highlight for subtle depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[760px] -translate-x-1/2 rounded-full bg-blue-100/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left column: Editorial headline & client promise */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
              Agentic AI • Verification Workflows • Full-Stack AI Products
            </p>

            <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.03em] text-[#0b0f18] sm:text-[56px] sm:leading-[1.06]">
              AI systems built for{" "}
              <span className="font-editorial font-normal italic text-blue-800">real rules</span>—not
              just pitch demos.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#scope"
                className="inline-flex items-center gap-2 rounded-full bg-[#0b0f18] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
              >
                Scope an AI Build
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#workbench"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-[#0b0f18] shadow-2xs transition hover:border-stone-400"
              >
                <ShieldCheck className="h-4 w-4 text-blue-800" />
                Try Live Rule Demo
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-200 pt-5 text-xs font-medium text-stone-500">
              <span>{PROFILE.location}</span>
              <a
                href={PROFILE.servicesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-stone-700 hover:text-blue-800"
              >
                LinkedIn Services
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-stone-700 hover:text-blue-800"
              >
                GitHub (@agentic-liahos)
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right column: Elevated Studio Identity Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_12px_36px_-18px_rgba(11,15,24,0.16)] sm:p-7">
              <div className="flex items-center gap-4 border-b border-stone-100 pb-5">
                <Image
                  src={PROFILE.headshotPath}
                  alt="Sohail Sarwar"
                  width={72}
                  height={72}
                  className="h-18 w-18 rounded-2xl border border-stone-200 object-cover"
                />
                <div>
                  <h2 className="text-base font-bold text-[#0b0f18]">{PROFILE.name}</h2>
                  <p className="text-sm font-semibold text-blue-800">{PROFILE.roleLabel}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-stone-500">
                    Direct Founder &amp; Product Advisory
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {PROFILE.guarantees.map((item) => (
                  <div key={item.title} className="border-l-2 border-blue-700 pl-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-[#0b0f18]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-system outcomes bar */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.proofStrip.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-stone-200/90 bg-white/90 px-5 py-4 shadow-2xs"
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-800">
                {item.name}
              </div>
              <div className="mt-1 text-lg font-extrabold tracking-tight text-[#0b0f18]">
                {item.metric}
              </div>
              <div className="mt-0.5 text-xs leading-snug text-stone-600">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
