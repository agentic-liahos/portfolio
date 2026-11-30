import { AlertCircle, CheckCircle2 } from "lucide-react";
import { FAILURE_CONTRAST, WHO_I_BUILD_FOR } from "@/data/portfolio";

export function FailureContrastSection() {
  return (
    <section id="why-it-breaks" className="border-b border-stone-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Who I Build For alignment strip */}
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
            Who I Help
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0b0f18] sm:text-3xl">
            Built for Teams Where{" "}
            <span className="font-editorial font-normal italic text-blue-800">Accuracy</span>{" "}
            Matters
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {WHO_I_BUILD_FOR.map((item) => (
              <div
                key={item.audience}
                className="rounded-xl border border-stone-200 bg-[#f7f6f2]/65 p-5"
              >
                <div className="text-sm font-bold text-[#0b0f18]">{item.audience}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{item.need}</p>
                <div className="mt-3 font-mono text-[11px] font-semibold text-blue-800">
                  {item.proof} →
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contrast table */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold tracking-tight text-[#0b0f18] sm:text-2xl">
              Why Most AI Prototypes Break With Real Users
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Clever prompts are fine for slide decks—not when customer money, sensitive records, or
              daily operations depend on predictable outcomes.
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            <div className="hidden grid-cols-12 border-b border-stone-200 bg-[#f7f6f2] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-500 md:grid">
              <div className="col-span-3">Where It Breaks</div>
              <div className="col-span-4">Prompt-Only Prototype</div>
              <div className="col-span-5 text-blue-900">Rule-First Engineering</div>
            </div>

            <div className="divide-y divide-stone-200">
              {FAILURE_CONTRAST.map((row) => (
                <div
                  key={row.risk}
                  className="grid gap-4 p-6 md:grid-cols-12 md:items-start md:gap-6"
                >
                  <div className="md:col-span-3">
                    <div className="text-sm font-bold text-[#0b0f18]">{row.risk}</div>
                  </div>
                  <div className="flex items-start gap-2 text-xs leading-relaxed text-stone-600 md:col-span-4">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <span>{row.naive}</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs font-medium leading-relaxed text-[#0b0f18] md:col-span-5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{row.mine}</span>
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
