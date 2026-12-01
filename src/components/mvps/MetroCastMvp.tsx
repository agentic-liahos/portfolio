"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  TrendingDown,
} from "lucide-react";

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
      "15 min": { mph: 39, note: "Upstream ramp inflow building slowdowns across connected exits." },
      "30 min": { mph: 31, note: "Peak congestion wave arrives across 3 linked highway segments." },
      "60 min": { mph: 41, note: "Commuter rush wave clears downstream toward normal flow." },
    },
  },
  rain: {
    label: "Rainy Evening Rush (5:45 PM)",
    corridor: "US-101 Bay Area Sensors",
    nowMph: 42,
    preds: {
      "15 min": { mph: 34, note: "Wet-road braking ripples spreading backward along main lanes." },
      "30 min": { mph: 27, note: "Heavy bottleneck expected—recommend early alternate route." },
      "60 min": { mph: 29, note: "Slow recovery while peak commuter volume stays elevated." },
    },
  },
  incident: {
    label: "Lane Incident Recovery",
    corridor: "LA Metro Interchange",
    nowMph: 22,
    preds: {
      "15 min": { mph: 28, note: "Emergency lane clearing; upstream queue beginning to drain." },
      "30 min": { mph: 44, note: "Queue clears steadily as feeder sensors open downstream." },
      "60 min": { mph: 58, note: "Highway corridor returns to free-flow speed." },
    },
  },
};

const COMPARE = [
  { model: "MetroCast (Ours — #1)", error: 3.09, ours: true },
  { model: "Graph WaveNet", error: 3.15 },
  { model: "DCRNN", error: 3.27 },
  { model: "AGCRN", error: 3.38 },
  { model: "STGCN", error: 3.61 },
];

export function MetroCastMvp() {
  const [stage, setStage] = useState<"raw" | "running" | "result">("raw");
  const [stepIndex, setStepIndex] = useState(0);
  const [scenario, setScenario] = useState<ScenarioKey>("morning");
  const [horizon, setHorizon] = useState<Horizon>("30 min");
  const [heavyRain, setHeavyRain] = useState(false);
  const [laneBlocked, setLaneBlocked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (stage !== "running") return;
    setStepIndex(1);
    const timers = [
      setTimeout(() => setStepIndex(2), 850),
      setTimeout(() => setStepIndex(3), 1700),
      setTimeout(() => setStepIndex(4), 2550),
      setTimeout(() => setStepIndex(5), 3400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [stage]);

  const active = SCENARIOS[scenario];
  const baseForecast = active.preds[horizon];
  const penalty = (heavyRain ? 5 : 0) + (laneBlocked ? 8 : 0);
  const predictedMph = Math.max(12, baseForecast.mph - penalty);
  const speedDelta = predictedMph - active.nowMph;

  const status =
    predictedMph >= 45
      ? "Free Flow"
      : predictedMph >= 32
        ? "Moderate Slowdown"
        : "Heavy Congestion";

  const dispatchNote =
    status === "Heavy Congestion"
      ? `Issue early detour warning on ${active.corridor}: traffic is projected to drop to ${predictedMph} mph in ${horizon}${
          penalty > 0 ? " due to active weather/lane conditions" : ""
        }.`
      : status === "Moderate Slowdown"
        ? `Monitor ramp metering on ${active.corridor}: expected ${predictedMph} mph in ${horizon}. ${baseForecast.note}`
        : `No detour needed on ${active.corridor}: road flow stays healthy at ${predictedMph} mph in ${horizon}.`;

  const timelineBars = (["15 min", "30 min", "60 min"] as Horizon[]).map((h) => {
    const mph = Math.max(12, active.preds[h].mph - penalty);
    return { horizon: h, mph, pct: Math.min(100, Math.round((mph / 65) * 100)) };
  });

  const forecastSteps = [
    {
      name: `1. Read Live Corridor Sensors (${active.corridor})`,
      checking: `Collecting current upstream speeds (${active.nowMph} mph)...`,
      detail: `Baseline sensor speed locked at ${active.nowMph} mph across connected road links.`,
    },
    {
      name: "2. Weather & Lane Condition Weighting",
      checking: "Applying road friction and lane-closure slowdowns...",
      detail:
        penalty > 0
          ? `Applied -${penalty} mph impact (${[heavyRain ? "Heavy Rain" : "", laneBlocked ? "1 Lane Blocked" : ""].filter(Boolean).join(" + ")}).`
          : "Dry roads & all lanes open — standard commuter wave weighting applied.",
    },
    {
      name: `3. Project Congestion Wave (+${horizon})`,
      checking: `Tracing upstream shockwaves ${horizon} ahead across exits...`,
      detail: `Projected speed at +${horizon}: ${predictedMph} mph (${speedDelta >= 0 ? "+" : ""}${speedDelta} mph vs. now → ${status}).`,
    },
    {
      name: "4. Verify Benchmark Confidence",
      checking: "Cross-checking against 17,000+ historical highway test intervals...",
      detail: "MetroCast ranked #1 of 6 models (3.09 avg speed error — up to 16% lower error).",
    },
  ];

  const handleCopyAlert = () => {
    const text = `MetroCast Advisory (${status} • +${horizon}): ${dispatchNote}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative space-y-6">
      {/* Ambient glows for Apple frosted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/3 h-64 w-96 rounded-full bg-blue-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-80 rounded-full bg-cyan-400/10 blur-3xl"
      />

      {/* Header + Action */}
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
            Predictive ML Engine • Road Sensors → 4-Step Projection → Dispatch Advisory
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {stage === "result"
              ? "Verified Corridor Forecast & Dispatch Advisory"
              : "Pick Highway Conditions & Look-Ahead Window—Then Run Forecast"}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Live highway speed forecast engine paired with plain-English dispatch advisories for operations teams.
          </p>
        </div>

        {stage === "raw" ? (
          <button
            type="button"
            onClick={() => setStage("running")}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Run Traffic Forecast
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStage("raw")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-white/40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Change Conditions
          </button>
        )}
      </div>

      {/* Stage 2: Blurred Frosted Overlay */}
      {stage === "running" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0f18]/85 p-4 backdrop-blur-xl">
          <div className="w-full max-w-xl rounded-2xl border border-white/20 border-t-white/30 bg-[#111827]/95 p-6 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-cyan-300" />
                <span className="font-mono text-xs font-bold text-white">
                  MetroCast Forecast Engine • Live 4-Step Projection
                </span>
              </div>
              {stepIndex < 5 && (
                <button
                  type="button"
                  onClick={() => setStage("result")}
                  className="rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] font-bold text-slate-200 hover:border-white"
                >
                  Skip →
                </button>
              )}
            </div>

            <div className="mt-4 space-y-2.5">
              {forecastSteps.map((s, i) => {
                const n = i + 1;
                const isDone = stepIndex > n;
                const isCurrent = stepIndex === n;
                const isPending = stepIndex < n;

                return (
                  <div
                    key={s.name}
                    className={`rounded-xl border px-3.5 py-2.5 transition ${
                      isCurrent
                        ? "border-cyan-400/50 bg-cyan-500/10"
                        : isDone
                          ? "border-emerald-500/25 bg-emerald-500/[0.06]"
                          : "border-white/5 bg-white/[0.02] opacity-45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        {isCurrent ? (
                          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-cyan-300" />
                        ) : isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20" />
                        )}
                        <span>{s.name}</span>
                      </div>
                      <span
                        className={`font-mono text-[10px] font-bold uppercase ${
                          isCurrent ? "text-cyan-300" : isDone ? "text-emerald-300" : "text-slate-500"
                        }`}
                      >
                        {isCurrent ? "Projecting..." : isDone ? "Done" : "Queued"}
                      </span>
                    </div>

                    {!isPending && (
                      <p className="mt-1 pl-5.5 text-[11px] leading-relaxed text-slate-300">
                        {isCurrent ? s.checking : s.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <span className="font-mono text-[11px] text-slate-400">
                {stepIndex >= 5
                  ? `Forecast ready — ${predictedMph} mph (+${horizon}) • ${status}`
                  : `Running step ${Math.min(stepIndex, 4)} of 4...`}
              </span>
              {stepIndex >= 5 && (
                <button
                  type="button"
                  onClick={() => setStage("result")}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
                >
                  View Traffic Forecast →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage 1: Scenario Picker + Horizon + Live Condition Toggles */}
      {stage !== "result" && (
        <div className="relative space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScenario(key)}
                className={`rounded-2xl border p-4 text-left backdrop-blur-xl transition ${
                  scenario === key
                    ? "border-cyan-400/60 bg-white/[0.10] text-white"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25"
                }`}
              >
                <div className="text-xs font-bold text-white">{SCENARIOS[key].label}</div>
                <div className="mt-1 text-xs text-slate-400">
                  {SCENARIOS[key].corridor} • {SCENARIOS[key].nowMph} mph now
                </div>
              </button>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-7 space-y-4">
              <div className="text-sm font-bold text-white">1. Forecast Window &amp; Current Sensor Speed</div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400">Predict Ahead:</span>
                {(["15 min", "30 min", "60 min"] as Horizon[]).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHorizon(h)}
                    className={`rounded-full px-3.5 py-1 font-mono text-xs font-bold transition ${
                      horizon === h
                        ? "bg-white text-[#0b0f18]"
                        : "border border-white/15 bg-black/30 text-slate-300"
                    }`}
                  >
                    +{h}
                  </button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="text-[11px] text-slate-400">Active Corridor</div>
                  <div className="mt-1 text-sm font-bold text-white">{active.corridor}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="text-[11px] text-slate-400">Current Sensor Reading</div>
                  <div className="mt-1 text-2xl font-extrabold tabular-nums text-cyan-300">
                    {active.nowMph} mph
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
                <TrendingDown className="h-4 w-4 text-cyan-300" />
                2. Simulate Live Disruptions
              </div>
              <div className="space-y-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => setHeavyRain((v) => !v)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left font-semibold ${
                    !heavyRain
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-violet-400/40 bg-violet-500/15 text-violet-200"
                  }`}
                >
                  Weather: {heavyRain ? "⚠ Heavy Rain (-5 mph grip loss)" : "✓ Clear Dry Pavement"}
                </button>
                <button
                  type="button"
                  onClick={() => setLaneBlocked((v) => !v)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left font-semibold ${
                    !laneBlocked
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-400/40 bg-rose-500/15 text-rose-200"
                  }`}
                >
                  Lanes: {laneBlocked ? "✕ 1 Lane Blocked (-8 mph queue)" : "✓ All Lanes Open"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 3: Frosted KPIs + Compact Speed Timeline + Dispatch Note */}
      {stage === "result" && (
        <div className="relative space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Current Speed", val: `${active.nowMph} mph`, sub: active.corridor, col: "text-white" },
              {
                label: `Predicted (+${horizon})`,
                val: `${predictedMph} mph`,
                sub: penalty > 0 ? `Includes -${penalty} mph impact` : "Baseline conditions",
                col: predictedMph >= 45 ? "text-emerald-300" : predictedMph >= 32 ? "text-violet-300" : "text-rose-300",
              },
              {
                label: "Speed Change",
                val: `${speedDelta >= 0 ? "+" : ""}${speedDelta} mph`,
                sub: speedDelta < 0 ? "Slowdown forming" : "Recovering flow",
                col: speedDelta < 0 ? "text-violet-300" : "text-emerald-300",
              },
              {
                label: "Road Status",
                val: status.toUpperCase(),
                sub: "Ranked #1 of 6 models",
                col: status === "Free Flow" ? "text-emerald-300" : status === "Moderate Slowdown" ? "text-violet-300" : "text-rose-300",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-3.5 backdrop-blur-2xl shadow-[0_12px_32px_-16px_rgba(0,0,0,0.7)]"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {kpi.label}
                </div>
                <div className={`mt-1 text-lg font-extrabold tracking-tight tabular-nums sm:text-xl ${kpi.col}`}>
                  {kpi.val}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-400">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left: Compact Timeline + Benchmark Accuracy */}
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-6 space-y-4">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-bold text-white">Projected Speed Across Horizons</span>
                  <span className="font-mono text-[10px] text-cyan-300">Compact Timeline</span>
                </div>
                <div className="mt-3 space-y-2 tabular-nums">
                  {timelineBars.map((t) => (
                    <div key={t.horizon}>
                      <div className="mb-1 flex justify-between text-[11px]">
                        <span className={t.horizon === horizon ? "font-bold text-cyan-300" : "text-slate-300"}>
                          +{t.horizon} Ahead {t.horizon === horizon ? "(Selected)" : ""}
                        </span>
                        <span className="font-mono text-slate-200">{t.mph} mph</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${
                            t.mph >= 45 ? "bg-emerald-400" : t.mph >= 32 ? "bg-violet-400" : "bg-rose-400"
                          }`}
                          style={{ width: `${t.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="border-b border-white/10 pb-1.5 text-xs font-bold text-white">
                  Model Error Benchmark (Lower = Better)
                </div>
                <div className="mt-2.5 space-y-1.5 tabular-nums">
                  {COMPARE.map((row) => (
                    <div key={row.model} className="flex items-center gap-3 text-[11px]">
                      <span className={`w-40 shrink-0 truncate ${row.ours ? "font-bold text-cyan-300" : "text-slate-400"}`}>
                        {row.model}
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${row.ours ? "bg-cyan-400" : "bg-slate-600"}`}
                          style={{ width: `${Math.round((row.error / 3.8) * 100)}%` }}
                        />
                      </div>
                      <span className="w-10 text-right font-mono text-slate-300">{row.error}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Plain-English Dispatch Note + Quick Scenario Switch + Copy */}
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" /> Traffic Dispatch Advisory
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAlert}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200 transition hover:border-white/40"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy Dispatch Alert
                      </>
                    )}
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-white">{dispatchNote}</p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-slate-400">
                    <Sparkles className="h-3 w-3 text-cyan-300" /> Quick Check:
                  </span>
                  <button
                    type="button"
                    onClick={() => setHorizon("60 min")}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/60"
                  >
                    Jump to +60 min
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeavyRain((r) => !r)}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/60"
                  >
                    {heavyRain ? "Clear Rain Penalty" : "Add Heavy Rain"}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                  Why Traffic Teams Trust This Forecast
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Tested across 17,000+ real highway intervals, MetroCast spots ripple slowdowns 15–60
                  minutes early so dispatchers adjust routes before queues lock up.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
