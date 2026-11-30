"use client";

import { useState } from "react";
import { TrendingDown } from "lucide-react";

type DatasetKey = "METR-LA" | "PEMS-BAY";
type HorizonKey = "15 min" | "30 min" | "60 min" | "Overall";

interface BenchmarkRow {
  model: string;
  mae: number;
  isOurs?: boolean;
}

const BENCHMARKS: Record<DatasetKey, Record<HorizonKey, BenchmarkRow[]>> = {
  "METR-LA": {
    "15 min": [
      { model: "MetroCast (HGT-Traffic)", mae: 2.7587, isOurs: true },
      { model: "Graph WaveNet", mae: 2.7689 },
      { model: "DCRNN", mae: 2.8346 },
      { model: "ASTGCN", mae: 2.9348 },
      { model: "AGCRN", mae: 2.9547 },
      { model: "STGCN", mae: 2.9732 },
    ],
    "30 min": [
      { model: "MetroCast (HGT-Traffic)", mae: 3.1209, isOurs: true },
      { model: "Graph WaveNet", mae: 3.19 },
      { model: "DCRNN", mae: 3.2933 },
      { model: "AGCRN", mae: 3.407 },
      { model: "ASTGCN", mae: 3.4239 },
      { model: "STGCN", mae: 3.5889 },
    ],
    "60 min": [
      { model: "MetroCast (HGT-Traffic)", mae: 3.5685, isOurs: true },
      { model: "Graph WaveNet", mae: 3.7063 },
      { model: "DCRNN", mae: 3.8987 },
      { model: "AGCRN", mae: 4.002 },
      { model: "ASTGCN", mae: 4.0579 },
      { model: "STGCN", mae: 4.5625 },
    ],
    Overall: [
      { model: "MetroCast (HGT-Traffic)", mae: 3.0909, isOurs: true },
      { model: "Graph WaveNet", mae: 3.1539 },
      { model: "DCRNN", mae: 3.2713 },
      { model: "AGCRN", mae: 3.3781 },
      { model: "ASTGCN", mae: 3.3906 },
      { model: "STGCN", mae: 3.6087 },
    ],
  },
  "PEMS-BAY": {
    "15 min": [
      { model: "MetroCast (HGT-Traffic)", mae: 1.3342, isOurs: true },
      { model: "Graph WaveNet", mae: 1.3347 },
      { model: "AGCRN", mae: 1.3979 },
      { model: "STGCN", mae: 1.4257 },
      { model: "ASTGCN", mae: 1.4261 },
    ],
    "30 min": [
      { model: "MetroCast (HGT-Traffic)", mae: 1.6359, isOurs: true },
      { model: "Graph WaveNet", mae: 1.6894 },
      { model: "AGCRN", mae: 1.7552 },
      { model: "ASTGCN", mae: 1.8031 },
      { model: "STGCN", mae: 1.9071 },
    ],
    "60 min": [
      { model: "MetroCast (HGT-Traffic)", mae: 1.9021, isOurs: true },
      { model: "Graph WaveNet", mae: 2.0364 },
      { model: "AGCRN", mae: 2.1073 },
      { model: "ASTGCN", mae: 2.2071 },
      { model: "STGCN", mae: 2.5366 },
    ],
    Overall: [
      { model: "MetroCast (HGT-Traffic)", mae: 1.5754, isOurs: true },
      { model: "Graph WaveNet", mae: 1.6308 },
      { model: "AGCRN", mae: 1.6956 },
      { model: "ASTGCN", mae: 1.7466 },
      { model: "STGCN", mae: 1.8823 },
    ],
  },
};

const HORIZONS: HorizonKey[] = ["15 min", "30 min", "60 min", "Overall"];

export function MetroCastMvp() {
  const [dataset, setDataset] = useState<DatasetKey>("METR-LA");
  const [horizon, setHorizon] = useState<HorizonKey>("Overall");

  const rows = BENCHMARKS[dataset][horizon];
  const ours = rows[0].mae;
  const maxVal = rows[rows.length - 1].mae;
  const maxReductionPct = (((maxVal - ours) / maxVal) * 100).toFixed(1);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-400">
            Interactive Multi-Horizon Benchmark Explorer
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            Explore How MetroCast Outperformed Established Forecasting Baselines
          </h2>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] font-bold text-emerald-300">
          <TrendingDown className="h-3.5 w-3.5" />
          Rank #1 — Up to {maxReductionPct}% Lower Error
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#111827] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] text-slate-400">Network:</span>
          {(["METR-LA", "PEMS-BAY"] as DatasetKey[]).map((ds) => (
            <button
              key={ds}
              type="button"
              onClick={() => setDataset(ds)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                dataset === ds
                  ? "bg-blue-600 text-white"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
              }`}
            >
              {ds === "METR-LA" ? "METR-LA (207 Sensors)" : "PEMS-BAY (325 Sensors)"}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[11px] text-slate-400">Horizon:</span>
          {HORIZONS.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setHorizon(h)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                horizon === h
                  ? "bg-white text-[#0b0f18]"
                  : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
              }`}
            >
              {h}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Bars */}
      <div className="mt-6 rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs">
          <span className="font-bold text-white">
            {dataset} • {horizon} Forecasting Error Comparison (Shorter Bar = Better)
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            {dataset === "METR-LA" ? "6,850 test windows" : "10,419 test windows"}
          </span>
        </div>

        <div className="mt-5 space-y-3.5">
          {rows.map((row) => {
            const widthPct = Math.round((row.mae / maxVal) * 100);
            const improvement = row.isOurs
              ? "Best (#1)"
              : `${(((row.mae - ours) / row.mae) * 100).toFixed(1)}% higher error`;
            return (
              <div key={row.model}>
                <div className="flex items-center justify-between text-xs">
                  <span className={row.isOurs ? "font-bold text-white" : "text-slate-300"}>
                    {row.model}
                  </span>
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-[11px] ${
                        row.isOurs ? "font-bold text-emerald-400" : "text-slate-400"
                      }`}
                    >
                      {improvement}
                    </span>
                    <span className="w-16 text-right font-mono text-[11px] text-slate-400">
                      {row.mae.toFixed(2)} MAE
                    </span>
                  </div>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      row.isOurs ? "bg-emerald-400" : "bg-slate-600"
                    }`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
