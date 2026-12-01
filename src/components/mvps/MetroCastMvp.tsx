"use client";

import { useState } from "react";
import { Activity, TrendingDown } from "lucide-react";

type ScenarioKey = "morning" | "rain" | "incident";
type Horizon = "15 min" | "30 min" | "60 min";

const SCENARIOS: Record<
  ScenarioKey,
  {
    label: string;
    corridor: string;
    nowMph: number;
    preds: Record<Horizon, { mph: number; note: string }>;
  }
> = {
  morning: {
    label: "Morning Commute (8:30 AM)",
    corridor: "I-405 Northbound Corridor",
    nowMph: 48,
    preds: {
      "15 min": { mph: 39, note: "Upstream ramp inflow building slowdowns downstream." },
      "30 min": { mph: 31, note: "Peak congestion wave arrives across 3 connected exits." },
      "60 min": { mph: 41, note: "Traffic begins clearing toward normal flow." },
    },
  },
  rain: {
    label: "Rainy Evening Rush (5:45 PM)",
    corridor: "US-101 Bay Area Sensors",
    nowMph: 42,
    preds: {
      "15 min": { mph: 34, note: "Wet-road braking ripples spreading backwards." },
      "30 min": { mph: 27, note: "Heavy bottleneck expected—recommend alternate route." },
      "60 min": { mph: 29, note: "Slow recovery while peak commuter volume remains high." },
    },
  },
  incident: {
    label: "Lane Incident Recovery",
    corridor: "LA Metro Interchange",
    nowMph: 22,
    preds: {
      "15 min": { mph: 28, note: "Emergency lane clearing; upstream queue draining." },
      "30 min": { mph: 44, note: "Queue clears rapidly as feeder sensors open." },
      "60 min": { mph: 58, note: "Returned to free-flow highway speed." },
    },
  },
};

const COMPARE = [
  { model: "MetroCast (Mine — #1)", error: 3.09, ours: true },
  { model: "Graph WaveNet", error: 3.15 },
  { model: "DCRNN", error: 3.27 },
  { model: "AGCRN", error: 3.38 },
  { model: "STGCN", error: 3.61 },
];

export function MetroCastMvp() {
  const [scenario, setScenario] = useState<ScenarioKey>("morning");
  const [horizon, setHorizon] = useState<Horizon>("30 min");

  const active = SCENARIOS[scenario];
  const forecast = active.preds[horizon];
  const status =
    forecast.mph >= 45 ? "Free Flow" : forecast.mph >= 32 ? "Moderate Slowdown" : "Heavy Congestion";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
            Mini App • Live Highway Congestion Predictor
          </p>
          <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Predict Road Speeds 15–60 Minutes Before Bottlenecks Form
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 font-mono text-[11px] text-blue-300">
          <TrendingDown className="h-3.5 w-3.5" /> Ranked #1 of 6 Models • Up to 16% Lower Error
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Interactive Traffic Predictor */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-7 space-y-5">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScenario(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  scenario === key
                    ? "bg-blue-600 text-white"
                    : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
                }`}
              >
                {SCENARIOS[key].label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Look Ahead:</span>
            {(["15 min", "30 min", "60 min"] as Horizon[]).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorizon(h)}
                className={`rounded-lg px-3 py-1 font-mono text-xs font-bold ${
                  horizon === h ? "bg-white text-[#0b0f18]" : "bg-slate-900 text-slate-300 border border-slate-700"
                }`}
              >
                +{h}
              </button>
            ))}
          </div>

          <div className="grid gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 sm:grid-cols-2">
            <div>
              <div className="text-[11px] text-slate-400">Current Sensor Speed ({active.corridor})</div>
              <div className="mt-1 text-3xl font-extrabold text-white">{active.nowMph} mph</div>
            </div>
            <div>
              <div className="text-[11px] text-blue-300">Predicted Speed (+{horizon})</div>
              <div className="mt-1 flex items-center gap-2.5">
                <span className="text-3xl font-extrabold text-white">{forecast.mph} mph</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                    forecast.mph >= 45
                      ? "bg-emerald-500/20 text-emerald-300"
                      : forecast.mph >= 32
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  {status}
                </span>
              </div>
            </div>
          </div>

          <p className="flex items-start gap-2 text-xs text-slate-300">
            <Activity className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
            <span>{forecast.note}</span>
          </p>
        </div>

        {/* Right: Plain-English Benchmark Proof */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-5 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <div className="text-sm font-bold text-white">Prediction Error (Lower = Better)</div>
            <div className="text-[11px] text-slate-400">Tested across 17,000+ real highway intervals</div>
          </div>

          <div className="space-y-3">
            {COMPARE.map((row) => (
              <div key={row.model} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className={row.ours ? "font-bold text-blue-300" : "text-slate-300"}>
                    {row.model}
                  </span>
                  <span className="font-mono text-slate-200">{row.error} avg error</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${row.ours ? "bg-blue-500" : "bg-slate-600"}`}
                    style={{ width: `${Math.round((row.error / 3.8) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
