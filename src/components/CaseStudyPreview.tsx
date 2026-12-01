import { AlertTriangle, CheckCircle2, FileSpreadsheet, Lock, ShieldCheck, TrendingDown } from "lucide-react";
import { CaseStudy } from "@/data/portfolio";

interface Props {
  id: CaseStudy["id"];
}

export function CaseStudyPreview({ id }: Props) {
  if (id === "sahara") {
    return (
      <div className="rounded-xl border border-slate-200/80 bg-[#f7f6f2] p-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono font-semibold text-slate-500">POLICY GATE PREVIEW</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-900">
            <AlertTriangle className="h-3 w-3" />
            NEEDS_APPROVAL
          </span>
        </div>
        <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#0b0f18]">
            <span>Pharmacy Order • Trusted Vendor</span>
            <span className="font-mono text-slate-700">PKR 8,500</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">Scam Shield ✓</div>
            <div className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">Allowlist ✓</div>
            <div className="rounded bg-amber-50 px-2 py-1 font-semibold text-amber-900">
              Over 5k Cap
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "biteops") {
    return (
      <div className="rounded-xl border border-slate-200/80 bg-[#f7f6f2] p-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono font-semibold text-slate-500">BITEOPS PIPELINE</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
            <Lock className="h-3 w-3" />
            ENCRYPTED + EXACT MATH
          </span>
        </div>
        <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#0b0f18]">
            <span>AI Meal Parse → Verified Macro Engine</span>
            <span className="font-mono text-blue-700">HITL Confirm</span>
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-2 text-center text-[11px]">
            <div className="rounded bg-slate-50 py-1.5">
              <div className="font-bold text-[#0b0f18]">620</div>
              <div className="text-[10px] text-slate-500">kcal</div>
            </div>
            <div className="rounded bg-slate-50 py-1.5">
              <div className="font-bold text-[#0b0f18]">48g</div>
              <div className="text-[10px] text-slate-500">Protein</div>
            </div>
            <div className="rounded bg-slate-50 py-1.5">
              <div className="font-bold text-[#0b0f18]">64g</div>
              <div className="text-[10px] text-slate-500">Carbs</div>
            </div>
            <div className="rounded bg-slate-50 py-1.5">
              <div className="font-bold text-[#0b0f18]">18g</div>
              <div className="text-[10px] text-slate-500">Fats</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "finsight-ai") {
    return (
      <div className="rounded-xl border border-slate-200/80 bg-[#f7f6f2] p-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono font-semibold text-slate-500">5-POINT INVOICE CHECK</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-rose-900">
            <ShieldCheck className="h-3 w-3" />
            VARIANCE FLAGGED
          </span>
        </div>
        <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#0b0f18]">
            <span>Vendor Invoice #4092 vs. PO #811</span>
            <span className="font-mono text-rose-700">+14% Price Gap</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-semibold">
            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-emerald-800">
              <CheckCircle2 className="h-3 w-3" /> Vendor Auth
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-emerald-800">
              <CheckCircle2 className="h-3 w-3" /> PO Match
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-emerald-800">
              <CheckCircle2 className="h-3 w-3" /> No Duplicate
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-1 text-amber-900">
              <AlertTriangle className="h-3 w-3" /> Over 2% Cap
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "ops-automation") {
    return (
      <div className="rounded-xl border border-slate-200/80 bg-[#f7f6f2] p-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono font-semibold text-slate-500">EXCEL &amp; BI PIPELINE</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
            <FileSpreadsheet className="h-3 w-3" />
            ZERO COPY-PASTE
          </span>
        </div>
        <div className="mt-3 grid gap-2 rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs sm:grid-cols-3">
          <div className="rounded bg-slate-50 px-2.5 py-2 text-[11px]">
            <div className="font-bold text-[#0b0f18]">Messy CSV / Excel</div>
            <div className="text-[10px] text-slate-500">Duplicates &amp; #REF! fixed</div>
          </div>
          <div className="rounded bg-slate-50 px-2.5 py-2 text-[11px]">
            <div className="font-bold text-[#0b0f18]">VBA / Power Query</div>
            <div className="text-[10px] text-slate-500">20% faster daily close</div>
          </div>
          <div className="rounded bg-blue-50 px-2.5 py-2 text-[11px]">
            <div className="font-bold text-blue-900">Power BI KPIs</div>
            <div className="text-[10px] text-blue-700">168-day bottleneck found</div>
          </div>
        </div>
      </div>
    );
  }

  // metrocast
  return (
    <div className="rounded-xl border border-slate-200/80 bg-[#f7f6f2] p-4">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-mono font-semibold text-slate-500">BENCHMARK RANKING</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-blue-900">
          <TrendingDown className="h-3 w-3" />
          #1 OF 6 MODELS
        </span>
      </div>
      <div className="mt-3 space-y-2 rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-[#0b0f18]">MetroCast (HGT-Traffic)</span>
          <span className="font-mono font-bold text-blue-700">Lowest Error</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[78%] rounded-full bg-blue-700" />
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span>Outperformed Graph WaveNet, DCRNN, AGCRN, ASTGCN &amp; STGCN</span>
          <span className="font-semibold text-emerald-700">-16% max</span>
        </div>
      </div>
    </div>
  );
}
