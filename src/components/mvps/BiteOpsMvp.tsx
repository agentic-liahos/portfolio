"use client";

import { useState } from "react";
import { CheckCircle2, Lock, ShieldCheck, Sparkles } from "lucide-react";

type GoalMode = "lean_bulk" | "maintenance" | "fat_loss";

interface MealPreset {
  id: string;
  name: string;
  aiConfidence: string;
  proteinG: number;
  carbsG: number;
  fatsG: number;
  note: string;
}

const MEALS: MealPreset[] = [
  {
    id: "karahi",
    name: "Chicken Karahi + 2 Whole Wheat Roti",
    aiConfidence: "91% visual match",
    proteinG: 48,
    carbsG: 64,
    fatsG: 18,
    note: "Gemini identified chicken portion & oil sheen; EXIF/GPS stripped pre-upload.",
  },
  {
    id: "rice-bowl",
    name: "200g Grilled Chicken + Basmati Rice",
    aiConfidence: "95% visual match",
    proteinG: 52,
    carbsG: 58,
    fatsG: 8,
    note: "Clean protein/carb split parsed from photo before deterministic tally.",
  },
  {
    id: "breakfast",
    name: "3 Eggs + Paratha + Unsweetened Chai",
    aiConfidence: "88% visual match",
    proteinG: 24,
    carbsG: 38,
    fatsG: 22,
    note: "Adjusted oil estimate flagged for quick user confirmation.",
  },
];

export function BiteOpsMvp() {
  const [weightKg, setWeightKg] = useState(74);
  const [goal, setGoal] = useState<GoalMode>("lean_bulk");
  const [selectedMeal, setSelectedMeal] = useState<MealPreset>(MEALS[0]);
  const [portionScale, setPortionScale] = useState(1.0);
  const [loggedMeals, setLoggedMeals] = useState<{ name: string; kcal: number }[]>([]);

  // Deterministic calorie & macro targets (4 kcal/g P, 4 kcal/g C, 9 kcal/g F)
  const maintenanceKcal = Math.round(weightKg * 32);
  const dailyTargetKcal =
    goal === "lean_bulk"
      ? maintenanceKcal + 250
      : goal === "fat_loss"
      ? maintenanceKcal - 400
      : maintenanceKcal;
  const targetProteinG = Math.round(weightKg * 2.0);
  const targetFatsG = Math.round(weightKg * 0.8);
  const targetCarbsG = Math.max(
    50,
    Math.round((dailyTargetKcal - (targetProteinG * 4 + targetFatsG * 9)) / 4)
  );

  // Deterministic meal math (4P + 4C + 9F)
  const mealP = Math.round(selectedMeal.proteinG * portionScale);
  const mealC = Math.round(selectedMeal.carbsG * portionScale);
  const mealF = Math.round(selectedMeal.fatsG * portionScale);
  const mealKcal = mealP * 4 + mealC * 4 + mealF * 9;

  const totalLoggedKcal = loggedMeals.reduce((acc, m) => acc + m.kcal, 0);
  const remainingKcal = Math.max(0, dailyTargetKcal - totalLoggedKcal);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-400">
            Interactive BiteOps Engine — AI Parsing + Exact Math
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            Watch AI Meal Recognition Pair With Deterministic Nutrition Math
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300">
          <Lock className="h-3.5 w-3.5" />
          On-Device SQLCipher • EXIF Stripped
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: User profile & meal selection */}
        <div className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-6">
          <h3 className="border-b border-slate-800 pb-3 text-sm font-bold text-white">
            1. Deterministic Daily Target Setup
          </h3>

          <div className="mt-4 space-y-4">
            <div className="grid gap-2 sm:grid-cols-3">
              {[
                { id: "lean_bulk", label: "Lean Bulk (+250)" },
                { id: "maintenance", label: "Maintain" },
                { id: "fat_loss", label: "Cut (-400)" },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id as GoalMode)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                    goal === g.id
                      ? "border-blue-500 bg-blue-500/15 text-white"
                      : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-300">
                <span>Bodyweight</span>
                <span className="font-mono font-bold text-blue-400">{weightKg} kg</span>
              </div>
              <input
                type="range"
                min={55}
                max={105}
                step={1}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="mt-2 w-full accent-blue-500"
              />
            </div>

            <div className="grid grid-cols-4 gap-2 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
              <div>
                <div className="font-mono text-sm font-bold text-white">{dailyTargetKcal}</div>
                <div className="text-[10px] text-slate-400">Daily kcal</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-blue-400">{targetProteinG}g</div>
                <div className="text-[10px] text-slate-400">Protein</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-slate-200">{targetCarbsG}g</div>
                <div className="text-[10px] text-slate-400">Carbs</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-slate-200">{targetFatsG}g</div>
                <div className="text-[10px] text-slate-400">Fats</div>
              </div>
            </div>

            <h3 className="pt-2 text-sm font-bold text-white">2. Select AI-Scanned Meal</h3>
            <div className="space-y-2">
              {MEALS.map((meal) => (
                <button
                  key={meal.id}
                  type="button"
                  onClick={() => setSelectedMeal(meal)}
                  className={`flex w-full items-center justify-between rounded-lg border p-3 text-left text-xs transition ${
                    selectedMeal.id === meal.id
                      ? "border-blue-500 bg-slate-900 text-white"
                      : "border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  <span className="font-semibold">{meal.name}</span>
                  <span className="font-mono text-[10px] text-blue-400">{meal.aiConfidence}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Human-in-the-loop verification card */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Sparkles className="h-4 w-4 text-blue-400" />
                <span>Mandatory Human-in-the-Loop Confirmation</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-400">4P + 4C + 9F Engine</span>
            </div>

            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <div className="text-xs font-bold text-white">{selectedMeal.name}</div>
              <p className="mt-1 text-xs text-slate-400">{selectedMeal.note}</p>

              <div className="mt-4">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Adjust Portion Multiplier (HITL Control)</span>
                  <span className="font-mono text-blue-400">{portionScale.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={1.5}
                  step={0.1}
                  value={portionScale}
                  onChange={(e) => setPortionScale(Number(e.target.value))}
                  className="mt-2 w-full accent-blue-500"
                />
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2 rounded-lg bg-black/40 p-3 text-center">
                <div>
                  <div className="font-mono text-base font-bold text-white">{mealKcal}</div>
                  <div className="text-[10px] text-slate-400">Exact kcal</div>
                </div>
                <div>
                  <div className="font-mono text-base font-bold text-blue-400">{mealP}g</div>
                  <div className="text-[10px] text-slate-400">Protein</div>
                </div>
                <div>
                  <div className="font-mono text-base font-bold text-slate-200">{mealC}g</div>
                  <div className="text-[10px] text-slate-400">Carbs</div>
                </div>
                <div>
                  <div className="font-mono text-base font-bold text-slate-200">{mealF}g</div>
                  <div className="text-[10px] text-slate-400">Fats</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLoggedMeals((prev) => [
                    ...prev,
                    { name: `${selectedMeal.name} (${portionScale.toFixed(1)}x)`, kcal: mealKcal },
                  ])
                }
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500"
              >
                <CheckCircle2 className="h-4 w-4" />
                Confirm &amp; Log to Encrypted Local DB
              </button>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-800 bg-black/40 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Remaining Daily Budget
              </span>
              <span className="font-mono font-bold text-emerald-400">
                {remainingKcal} / {dailyTargetKcal} kcal
              </span>
            </div>
            {loggedMeals.length > 0 && (
              <div className="mt-2.5 space-y-1 border-t border-slate-800 pt-2 text-[11px] text-slate-400">
                {loggedMeals.slice(-3).map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="flex justify-between">
                    <span className="truncate pr-2">{item.name}</span>
                    <span className="font-mono text-slate-300">{item.kcal} kcal</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
