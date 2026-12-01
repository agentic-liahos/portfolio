"use client";

import { useEffect, useState } from "react";
import {
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Lock,
  MessageSquare,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
} from "lucide-react";

type GoalMode = "lean_bulk" | "maintenance" | "fat_loss";

interface MealOption {
  id: string;
  name: string;
  confidence: string;
  p: number;
  c: number;
  f: number;
}

const MEAL_OPTIONS: MealOption[] = [
  { id: "eggs", name: "3 Eggs + Avocado Toast + Coffee", confidence: "89% photo match", p: 24, c: 34, f: 20 },
  { id: "salmon", name: "Grilled Salmon + Roasted Potatoes", confidence: "92% photo match", p: 46, c: 52, f: 16 },
  { id: "bowl", name: "Grilled Chicken & Jasmine Rice", confidence: "95% photo match", p: 52, c: 58, f: 8 },
  { id: "shake", name: "Whey Shake + 1 Banana", confidence: "97% chat parse", p: 28, c: 27, f: 2 },
];

interface LoggedMeal {
  name: string;
  p: number;
  c: number;
  f: number;
  kcal: number;
}

const DAY_PRESETS: { id: string; label: string; sub: string; goal: GoalMode; meals: LoggedMeal[] }[] = [
  {
    id: "training",
    label: "Training Day (So Far)",
    sub: "2 meals logged • Needs evening protein",
    goal: "lean_bulk",
    meals: [
      { name: "3 Eggs + Avocado Toast + Coffee (1x)", p: 24, c: 34, f: 20, kcal: 412 },
      { name: "Grilled Salmon + Roasted Potatoes (1x)", p: 46, c: 52, f: 16, kcal: 536 },
    ],
  },
  {
    id: "cut",
    label: "Fat-Loss Check-In",
    sub: "High protein • Tight calorie cap",
    goal: "fat_loss",
    meals: [
      { name: "Grilled Chicken & Jasmine Rice (1x)", p: 52, c: 58, f: 8, kcal: 512 },
      { name: "Whey Shake + 1 Banana (1x)", p: 28, c: 27, f: 2, kcal: 238 },
    ],
  },
  {
    id: "surplus",
    label: "Heavy Lunch Day",
    sub: "1.5x portions • Close to daily limit",
    goal: "maintenance",
    meals: [
      { name: "3 Eggs + Avocado Toast + Coffee (1.5x)", p: 36, c: 51, f: 30, kcal: 618 },
      { name: "Grilled Salmon + Roasted Potatoes (1.5x)", p: 69, c: 78, f: 24, kcal: 804 },
    ],
  },
];

export function BiteOpsMvp() {
  const [stage, setStage] = useState<"raw" | "running" | "result">("raw");
  const [stepIndex, setStepIndex] = useState(0);
  const [presetId, setPresetId] = useState(DAY_PRESETS[0].id);
  const [weightKg, setWeightKg] = useState(74);
  const [goal, setGoal] = useState<GoalMode>("lean_bulk");
  const [portion, setPortion] = useState(1);
  const [chatInput, setChatInput] = useState("Had grilled chicken rice bowl and a whey shake");
  const [log, setLog] = useState<LoggedMeal[]>(DAY_PRESETS[0].meals);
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

  const maint = Math.round(weightKg * 32);
  const targetKcal = goal === "lean_bulk" ? maint + 250 : goal === "fat_loss" ? maint - 400 : maint;
  const targetP = Math.round(weightKg * 2);
  const targetF = Math.round(weightKg * 0.8);
  const targetC = Math.max(50, Math.round((targetKcal - targetP * 4 - targetF * 9) / 4));

  const totals = log.reduce(
    (acc, item) => ({
      p: acc.p + item.p,
      c: acc.c + item.c,
      f: acc.f + item.f,
      kcal: acc.kcal + item.kcal,
    }),
    { p: 0, c: 0, f: 0, kcal: 0 }
  );

  const remKcal = targetKcal - totals.kcal;
  const remP = Math.max(0, targetP - totals.p);
  const goalLabel =
    goal === "lean_bulk" ? "Lean Muscle" : goal === "fat_loss" ? "Fat Loss" : "Maintain Weight";

  const coachTip =
    log.length === 0
      ? `No meals logged yet today. Start with any meal or type what you ate to hit your ${targetKcal.toLocaleString()} kcal and ${targetP}g protein goal.`
      : remKcal <= 0
        ? `You are ${Math.abs(remKcal).toLocaleString()} kcal above today's ${goalLabel} target (${targetKcal.toLocaleString()} kcal). Keep tonight light with water or unsweetened green tea.`
        : remP > 25
          ? `You still need ${remP}g protein today with ${remKcal.toLocaleString()} kcal left. Adding 1 Grilled Chicken & Rice bowl (52g protein) or a Whey Shake keeps you cleanly on target.`
          : `Well balanced so far—${remKcal.toLocaleString()} kcal and ${remP}g protein left to finish your ${goalLabel} goal cleanly.`;

  const loadPreset = (p: (typeof DAY_PRESETS)[number]) => {
    setPresetId(p.id);
    setGoal(p.goal);
    setLog(p.meals);
  };

  const addMeal = (m: MealOption) => {
    const p = Math.round(m.p * portion);
    const c = Math.round(m.c * portion);
    const f = Math.round(m.f * portion);
    const kcal = p * 4 + c * 4 + f * 9;
    setPresetId("custom");
    setLog((prev) => [...prev, { name: `${m.name} (${portion}x)`, p, c, f, kcal }]);
  };

  const handleParseChatMeal = () => {
    const lower = chatInput.toLowerCase();
    const matched: LoggedMeal[] = [];
    if (/egg|toast|avocado|coffee|oat/.test(lower)) {
      matched.push({ name: "Parsed: Eggs + Avocado Toast", p: 24, c: 34, f: 20, kcal: 412 });
    }
    if (/salmon|steak|potato|pasta|salad/.test(lower)) {
      matched.push({ name: "Parsed: Grilled Salmon + Potatoes", p: 46, c: 52, f: 16, kcal: 536 });
    }
    if (/chicken|rice|bowl|grill/.test(lower)) {
      matched.push({ name: "Parsed: Grilled Chicken & Rice", p: 52, c: 58, f: 8, kcal: 512 });
    }
    if (/whey|shake|protein|banana/.test(lower)) {
      matched.push({ name: "Parsed: Whey Shake", p: 28, c: 27, f: 2, kcal: 238 });
    }
    if (matched.length === 0 && chatInput.trim().length > 0) {
      matched.push({ name: `Parsed: ${chatInput.trim().slice(0, 28)}`, p: 22, c: 34, f: 10, kcal: 314 });
    }
    if (matched.length > 0) {
      setPresetId("custom");
      setLog((prev) => [...prev, ...matched]);
      setChatInput("");
    }
  };

  const analysisSteps = [
    {
      name: "1. Meal Chat & Photo Agent",
      checking: `Parsing ${log.length} logged meals & stripping photo location metadata...`,
      detail: `${log.length} meals queued privately on device — zero GPS or personal photo metadata uploaded.`,
    },
    {
      name: `2. Goal & Bodyweight Tool (${weightKg} kg)`,
      checking: `Calculating exact maintenance and ${goalLabel} calorie allowance...`,
      detail: `Set daily targets: ${targetKcal.toLocaleString()} kcal, ${targetP}g protein, ${targetC}g carbs, ${targetF}g fat.`,
    },
    {
      name: "3. Deterministic Macro Engine",
      checking: "Computing exact totals from protein (4 kcal/g), carbs (4 kcal/g), and fat (9 kcal/g)...",
      detail: `Logged ${totals.kcal.toLocaleString()} kcal (${totals.p}g P • ${totals.c}g C • ${totals.f}g F) with zero AI guesswork.`,
    },
    {
      name: "4. Next-Meal Coach Agent",
      checking: "Matching remaining macro gaps against everyday meals...",
      detail:
        remKcal <= 0
          ? `Target exceeded by ${Math.abs(remKcal).toLocaleString()} kcal — light hydration guidance prepared.`
          : `${remP}g protein and ${remKcal.toLocaleString()} kcal remaining — tailored dinner recommendation ready.`,
    },
  ];

  const handleCopyPlan = () => {
    const summary = `BiteOps Daily Summary (${goalLabel}): ${totals.kcal.toLocaleString()}/${targetKcal.toLocaleString()} kcal • Protein ${totals.p}/${targetP}g. Coach Note: ${coachTip}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const statusTag = remKcal < -100 ? "OVER CAP" : remP <= 20 ? "ON TARGET" : "NEEDS PROTEIN";

  return (
    <div className="relative space-y-6">
      {/* Ambient glows for Apple frosted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/3 h-64 w-96 rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-80 rounded-full bg-blue-500/10 blur-3xl"
      />

      {/* Header + Action */}
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
            Agentic AI • Natural Meal Parser + Macro Math Tools + Daily Coach
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {stage === "result"
              ? "Verified Daily Macro Progress & Agentic Meal Plan"
              : "Type or Tap Today's Meals—Then Run the Agentic Macro Coach"}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Powered by Agentic AI that turns everyday meal chats and photos into private macro plans.
          </p>
        </div>

        {stage === "raw" ? (
          <button
            type="button"
            onClick={() => setStage("running")}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Run Agentic Coach
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStage("raw")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-white/40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Edit Meals Again
          </button>
        )}
      </div>

      {/* Stage 2: Blurred Frosted Overlay */}
      {stage === "running" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0f18]/85 p-4 backdrop-blur-xl">
          <div className="w-full max-w-xl rounded-2xl border border-white/20 border-t-white/30 bg-[#111827]/95 p-6 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-emerald-300" />
                <span className="font-mono text-xs font-bold text-white">
                  BiteOps Agentic Engine • Live 4-Step Trace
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
              {analysisSteps.map((s, i) => {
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
                        {isCurrent ? "Running Tool..." : isDone ? "Done" : "Queued"}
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
              <span className="font-mono text-[11px] tabular-nums text-slate-400">
                {stepIndex >= 5
                  ? `Analysis complete — ${totals.kcal.toLocaleString()} / ${targetKcal.toLocaleString()} kcal`
                  : `Running agent step ${Math.min(stepIndex, 4)} of 4...`}
              </span>
              {stepIndex >= 5 && (
                <button
                  type="button"
                  onClick={() => setStage("result")}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
                >
                  View Daily Coaching →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage 1: Natural Meal Chat + Meal Cards + Goal Setup */}
      {stage !== "result" && (
        <div className="relative space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {DAY_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => loadPreset(p)}
                className={`rounded-2xl border p-4 text-left backdrop-blur-xl transition ${
                  presetId === p.id
                    ? "border-emerald-400/60 bg-white/[0.10] text-white"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25"
                }`}
              >
                <div className="text-xs font-bold text-white">{p.label}</div>
                <div className="mt-1 text-xs text-slate-400">{p.sub}</div>
              </button>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-white">
                  1. Natural Meal Chat or Quick Tap ({portion}x)
                </span>
                <div className="flex gap-1.5 text-[11px]">
                  {[0.5, 1, 1.5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setPortion(s)}
                      className={`rounded-full px-2.5 py-0.5 font-mono font-bold ${
                        portion === s
                          ? "bg-blue-600 text-white"
                          : "border border-white/15 bg-black/30 text-slate-300"
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <MessageSquare className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-emerald-300" />
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder='Type e.g. "eggs on toast and a whey shake"'
                    className="w-full rounded-xl border border-white/15 bg-black/40 py-2 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleParseChatMeal}
                  className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
                >
                  Parse &amp; Add
                </button>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {MEAL_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => addMeal(m)}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/30 p-3.5 text-left transition hover:border-emerald-400/60"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-white">{m.name}</span>
                      <Plus className="h-4 w-4 shrink-0 text-emerald-400" />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{m.confidence}</span>
                      <span className="font-mono tabular-nums text-slate-200">
                        {Math.round((m.p * 4 + m.c * 4 + m.f * 9) * portion)} kcal
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">2. Goal &amp; Today&apos;s Plate ({log.length})</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  <Lock className="h-3 w-3" /> Private Diary
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] text-slate-400">Bodyweight (kg)</label>
                  <input
                    type="number"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Math.max(40, Number(e.target.value) || 70))}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 font-mono font-bold tabular-nums text-white focus:border-emerald-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400">Nutrition Goal</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as GoalMode)}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-white focus:border-emerald-400 focus:outline-none"
                  >
                    <option value="lean_bulk">Lean Muscle (+250 kcal)</option>
                    <option value="maintenance">Maintain Weight</option>
                    <option value="fat_loss">Fat Loss (-400 kcal)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/30 p-3 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Logged Today ({totals.kcal.toLocaleString()} kcal)</span>
                  <button
                    type="button"
                    onClick={() => setLog([])}
                    className="text-slate-400 hover:text-white"
                  >
                    Clear
                  </button>
                </div>
                <div className="max-h-28 space-y-1 overflow-y-auto text-xs tabular-nums">
                  {log.length === 0 ? (
                    <div className="text-slate-500">Tap or parse any meal on the left to add it.</div>
                  ) : (
                    log.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-slate-200">
                        <span className="truncate pr-2">{item.name}</span>
                        <span className="font-mono text-emerald-300">{item.kcal} kcal</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 3: Frosted KPIs + Compact Macro Bars + Next-Meal Plan */}
      {stage === "result" && (
        <div className="relative space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Calories Logged", val: `${totals.kcal.toLocaleString()}`, sub: `of ${targetKcal.toLocaleString()} kcal`, col: "text-white" },
              {
                label: "Remaining Budget",
                val: `${(remKcal >= 0 ? remKcal : 0).toLocaleString()} kcal`,
                sub: remKcal < 0 ? `${Math.abs(remKcal).toLocaleString()} kcal over cap` : `${goalLabel} allowance`,
                col: remKcal >= 0 ? "text-emerald-300" : "text-violet-300",
              },
              {
                label: "Protein Logged",
                val: `${totals.p}g`,
                sub: `${remP}g left to ${targetP}g goal`,
                col: remP <= 20 ? "text-emerald-300" : "text-cyan-300",
              },
              {
                label: "Daily Status",
                val: statusTag,
                sub: `${log.length} meals checked`,
                col:
                  statusTag === "ON TARGET"
                    ? "text-emerald-300"
                    : statusTag === "OVER CAP"
                      ? "text-violet-300"
                      : "text-cyan-300",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-3.5 backdrop-blur-2xl shadow-[0_12px_32px_-16px_rgba(0,0,0,0.7)]"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {kpi.label}
                </div>
                <div className={`mt-1 text-xl font-extrabold tracking-tight tabular-nums ${kpi.col}`}>
                  {kpi.val}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-400">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Compact Power BI-Style Horizontal Macro Bars */}
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-6 space-y-3.5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="text-xs font-bold text-white">Macro Targets vs. Logged Today</span>
                <span className="font-mono text-[10px] text-emerald-300">Deterministic Math</span>
              </div>

              <div className="space-y-3 tabular-nums">
                {[
                  { label: "Calories", val: totals.kcal, max: targetKcal, unit: " kcal", color: "bg-cyan-400" },
                  { label: "Protein", val: totals.p, max: targetP, unit: "g", color: "bg-emerald-400" },
                  { label: "Carbs", val: totals.c, max: targetC, unit: "g", color: "bg-blue-400" },
                  { label: "Fats", val: totals.f, max: targetF, unit: "g", color: "bg-violet-400" },
                ].map((bar) => {
                  const pct = Math.min(100, Math.round((bar.val / Math.max(bar.max, 1)) * 100));
                  return (
                    <div key={bar.label}>
                      <div className="mb-1 flex justify-between text-[11px]">
                        <span className="font-semibold text-slate-200">{bar.label}</span>
                        <span className="font-mono text-slate-300">
                          {bar.val.toLocaleString()}
                          {bar.unit} / {bar.max.toLocaleString()}
                          {bar.unit} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Coach Guidance + Ask Agent Follow-ups + Copy */}
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" /> Plain-English Next-Meal Guidance
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPlan}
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
                        Copy Meal Plan
                      </>
                    )}
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-white">{coachTip}</p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-slate-400">
                    <Sparkles className="h-3 w-3 text-emerald-300" /> Ask Agent:
                  </span>
                  <button
                    type="button"
                    onClick={() => addMeal(MEAL_OPTIONS[3])}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-emerald-400/60"
                  >
                    + Add Whey Shake (28g P)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGoal("fat_loss")}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-emerald-400/60"
                  >
                    Switch to Fat-Loss Cap
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                  Private Diary Architecture
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Agentic AI parses natural meal chats and photos, while exact calorie math runs
                  locally with GPS metadata stripped so everyday nutrition stays fast and private.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
