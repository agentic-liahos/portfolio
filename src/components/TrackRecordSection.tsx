import { AUTHORITY_PILLARS } from "@/data/portfolio";

export function TrackRecordSection() {
  return (
    <section id="track-record" className="border-b border-stone-200 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
            Why Work With Me
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0b0f18] sm:text-3xl">
            Financial Discipline +{" "}
            <span className="font-editorial font-normal italic text-blue-800">Modern</span> AI
            Engineering
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            Clients hire me when they need AI software built with the rigor of real financial and
            engineering workflows—not fragile prompt demos.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {AUTHORITY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-stone-200/90 bg-[#f7f6f2]/55 p-6 shadow-2xs"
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
