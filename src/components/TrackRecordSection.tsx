import { AUTHORITY_PILLARS } from "@/data/portfolio";

export function TrackRecordSection() {
  return (
    <section id="track-record" className="border-b border-stone-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
            Why Work With Me
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0b0f18] sm:text-3xl">
            Banking Operations Rigor +{" "}
            <span className="font-editorial font-normal italic text-blue-800">Applied</span> AI
            Engineering
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            2.5+ years of regulated reconciliation, AI software engineering, and peer-reviewed MS
            forecasting research combined into practical delivery.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {AUTHORITY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-[24px] border border-stone-200 bg-[#f7f6f2] p-7 shadow-2xs"
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-800">
                {pillar.domain}
              </div>
              <h3 className="mt-2 text-base font-bold text-[#0b0f18]">{pillar.title}</h3>
              <p className="mt-0.5 text-xs font-semibold text-stone-500">{pillar.org}</p>
              <p className="mt-3 text-xs leading-relaxed text-stone-600">{pillar.summary}</p>

              <ul className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-xs text-stone-700">
                {pillar.proofPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
