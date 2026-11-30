import { ArrowUpRight, Check } from "lucide-react";
import { DELIVERY_PROCESS, ENGAGEMENTS } from "@/data/portfolio";

export function EngagementsSection() {
  return (
    <section id="engagements" className="border-b border-stone-200 bg-white py-16 sm:py-20">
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
          <a
            href="#scope"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-[#0b0f18]"
          >
            Request scope &amp; availability
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ENGAGEMENTS.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#f7f6f2]/55 p-6 transition hover:border-stone-300 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-bold text-blue-800">{offer.code}</span>
                  <span className="rounded-full border border-stone-200 bg-white px-2.5 py-0.5 font-medium text-stone-700">
                    {offer.timeline}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-[#0b0f18]">{offer.title}</h3>
                <p className="mt-1 text-xs font-medium text-stone-500">
                  Ideal for: {offer.idealFor}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{offer.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-stone-200/80 pt-4 text-xs text-stone-700">
                  {offer.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 leading-relaxed">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-stone-200/80 pt-4">
                {offer.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-stone-200 bg-white px-2 py-0.5 font-mono text-[11px] text-stone-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 3-step delivery cadence */}
        <div className="mt-10 rounded-2xl border border-stone-200 bg-[#f7f6f2]/65 p-6 sm:p-8">
          <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500">
            How Delivery Works
          </div>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {DELIVERY_PROCESS.map((phase) => (
              <div key={phase.step} className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0b0f18] font-mono text-xs font-bold text-white">
                  {phase.step}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0b0f18]">{phase.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">{phase.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
