import { AUTHORITY_PILLARS } from "@/data/portfolio";

export function TrackRecordSection() {
  return (
    <section id="track-record" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700">
            Why Work With Me
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#090d16] sm:text-3xl">
            Banking Discipline + Modern AI Engineering
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Clients hire me when they need AI software built with the rigor of real financial and
            engineering workflows—not fragile prompt demos.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {AUTHORITY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-slate-200 bg-[#fcfcfd] p-6"
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700">
                {pillar.domain}
              </div>
              <h3 className="mt-2 text-base font-bold text-[#090d16]">{pillar.title}</h3>
              <p className="mt-0.5 text-xs font-semibold text-slate-500">{pillar.org}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">{pillar.summary}</p>

              <ul className="mt-4 space-y-2 border-t border-slate-200/70 pt-4 text-xs text-slate-700">
                {pillar.proofPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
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
