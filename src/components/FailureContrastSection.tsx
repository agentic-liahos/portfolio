import { AlertCircle, CheckCircle2 } from "lucide-react";
import { FAILURE_CONTRAST } from "@/data/portfolio";

export function FailureContrastSection() {
  return (
    <section id="why-it-breaks" className="border-b border-slate-200 bg-[#fcfcfd] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700">
            Engineering Approach
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#090d16] sm:text-3xl">
            Why Most AI Prototypes Break With Real Users
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Clever prompts are fine for demos—not when customer money, sensitive records, or daily
            operations depend on consistent results.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="hidden grid-cols-12 border-b border-slate-200 bg-slate-50 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 md:grid">
            <div className="col-span-3">Where It Breaks</div>
            <div className="col-span-4">Prompt-Only Prototype</div>
            <div className="col-span-5 text-blue-800">Rule-First Engineering</div>
          </div>

          <div className="divide-y divide-slate-200">
            {FAILURE_CONTRAST.map((row) => (
              <div key={row.risk} className="grid gap-4 p-6 md:grid-cols-12 md:items-start md:gap-6">
                <div className="md:col-span-3">
                  <div className="text-sm font-bold text-[#090d16]">{row.risk}</div>
                </div>
                <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 md:col-span-4">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span>{row.naive}</span>
                </div>
                <div className="flex items-start gap-2 text-xs font-medium leading-relaxed text-[#090d16] md:col-span-5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{row.mine}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
