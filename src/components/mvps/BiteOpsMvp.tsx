"use client";

import { useState } from "react";
import { Lock, Plus, RotateCcw, Sparkles } from "lucide-react";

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
  { id: "eggs", name: "3 Eggs + Paratha + Tea", confidence: "89% photo match", p: 24, c: 38, f: 22 },
  { id: "karahi", name: "Chicken Karahi + 2 Roti", confidence: "92% photo match", p: 48, c: 64, f: 18 },
  { id: "bowl", name: "Grilled Chicken & Basmati Rice", confidence: "95% photo match", p: 52, c: 58, f: 8 },
  { id: "shake", name: "Whey Shake + 1 Banana", confidence: "97% text parse", p: 28, c: 27, f: 2 },
];

export function BiteOpsMvp() {
  const [weightKg, setWeightKg] = useState(74);
  const [goal, setGoal] = useState<GoalMode>("lean_bulk");
  const [portion, setPortion] = useState(1);
  const [log, setLog] = useState<{ name: string; p: number; c: number; f: number; kcal: number }[]>([
    { name: "Chicken Karahi + 2 Roti (1x)", p: 48, c: 64, f: 18, kcal: 48 * 4 + 64 * 4 + 18 * 9 },
  ]);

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

  const addMeal = (m: MealOption) => {
    const p = Math.round(m.p * portion);
    const c = Math.round(m.c * portion);
    const f = Math.round(m.f * portion);
    const kcal = p * 4 + c * 4 + f * 9;
    setLog((prev) => [...prev, { name: `${m.name} (${portion}x)`, p, c, f, kcal }]);
  };

  const remKcal = targetKcal - totals.kcal;
  const remP = Math.max(0, targetP - totals.p);

  const coachTip =
    remKcal <= 0
      ? "Daily calorie goal reached! Stick to water/tea tonight."
      : remP > 30
        ? `You still need ${remP}g protein today (${remKcal} kcal left). A lean grilled chicken bowl or protein shake fits cleanly.`
        : `Looking balanced—${remKcal} kcal left to hit your ${goal.replace("_", " ")} target.`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
            Mini App • Daily Meal Diary + AI Calorie Coach
          </p>
          <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Log Meals Like the Mobile App—Watch Exact Macro Math Update Live
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300">
          <Lock className="h-3.5 w-3.5" /> Offline Private Diary • Photo GPS Stripped
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Tap Meals to Log */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <span className="text-sm font-bold text-white">1. Quick Meal Logger (AI Recognized)</span>
            <div className="flex gap-1.5 text-[11px]">
              {[0.5, 1, 1.5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setPortion(s)}
                  className={`rounded-full px-2.5 py-0.5 font-mono font-bold ${
                    portion === s ? "bg-blue-600 text-white" : "bg-slate-900 text-slate-300 border border-slate-700"
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {MEAL_OPTIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => addMeal(m)}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-3.5 text-left transition hover:border-blue-400"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-white">{m.name}</span>
                  <Plus className="h-4 w-4 shrink-0 text-blue-400" />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{m.confidence}</span>
                  <span className="font-mono text-slate-200">
                    {Math.round((m.p * 4 + m.c * 4 + m.f * 9) * portion)} kcal
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-800 pt-4 text-xs">
            <div>
              <label className="block text-[11px] text-slate-400">Bodyweight (kg)</label>
              <input
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(Math.max(40, Number(e.target.value) || 70))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400">Nutrition Goal</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value as GoalMode)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-white"
              >
                <option value="lean_bulk">Lean Muscle (+250 kcal)</option>
                <option value="maintenance">Maintain Weight</option>
                <option value="fat_loss">Fat Loss (-400 kcal)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right: Daily Targets, Bars & Coach */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-bold text-white">2. Today&apos;s Nutrition Progress</span>
            <button
              type="button"
              onClick={() => setLog([])}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" /> Clear Day
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: "Calories", val: totals.kcal, max: targetKcal, unit: "" },
              { label: "Protein", val: totals.p, max: targetP, unit: "g" },
              { label: "Carbs", val: totals.c, max: targetC, unit: "g" },
              { label: "Fats", val: totals.f, max: targetF, unit: "g" },
            ].map((bar) => (
              <div key={bar.label} className="rounded-xl border border-slate-800 bg-slate-900 p-2.5">
                <div className="text-[10px] text-slate-400">{bar.label}</div>
                <div className="mt-1 text-sm font-extrabold text-white">
                  {bar.val}
                  {bar.unit}
                </div>
                <div className="text-[10px] text-slate-500">
                  / {bar.max}
                  {bar.unit}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-3.5 text-xs text-blue-100">
            <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-blue-300">
              <Sparkles className="h-3.5 w-3.5" /> AI Coach Next-Meal Suggestion
            </div>
            {coachTip}
          </div>

          <div className="space-y-1.5 max-h-28 overflow-y-auto text-xs">
            {log.length === 0 ? (
              <div className="text-slate-500">Tap any meal on the left to start logging today.</div>
            ) : (
              log.map((item, i) => (
                <div key={i} className="flex justify-between rounded bg-slate-900 px-3 py-1.5 text-slate-200">
                  <span>{item.name}</span>
                  <span className="font-mono text-emerald-300">{item.kcal} kcal</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
