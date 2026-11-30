"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { POLICY_PRESETS, PolicyScenarioInput } from "@/data/portfolio";
import {
  DEFAULT_POLICY_LIMITS,
  evaluatePolicyGate,
  PolicyDecisionStatus,
} from "@/lib/policyEngine";

const STATUS_STYLES: Record<
  PolicyDecisionStatus,
  { badge: string; icon: typeof ShieldCheck }
> = {
  ALLOW: {
    badge: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    icon: ShieldCheck,
  },
  NEEDS_APPROVAL: {
    badge: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    icon: AlertTriangle,
  },
  DENY: {
    badge: "border-rose-500/40 bg-rose-500/10 text-rose-300",
    icon: ShieldAlert,
  },
};

export function SaharaMvp() {
  const [activePresetId, setActivePresetId] = useState<string>(POLICY_PRESETS[0].id);
  const [input, setInput] = useState<PolicyScenarioInput>(POLICY_PRESETS[0].input);
  const [guardianApproved, setGuardianApproved] = useState(false);

  const evaluation = evaluatePolicyGate(input, DEFAULT_POLICY_LIMITS);
  const badge = STATUS_STYLES[evaluation.decision];
  const StatusIcon = badge.icon;

  const selectPreset = (presetId: string) => {
    const found = POLICY_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setInput(found.input);
    setGuardianApproved(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-400">
            Interactive Noor Assistant &amp; Policy Gate
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            Test Elder Requests Against Hard Guardian Guardrails
          </h2>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 font-mono text-[11px] text-slate-300">
          Caps: PKR 5,000 / action • PKR 10,000 / day • 2% PO tolerance
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {POLICY_PRESETS.map((preset) => {
          const isActive = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => selectPreset(preset.id)}
              className={`rounded-xl border p-4 text-left transition ${
                isActive
                  ? "border-blue-500 bg-slate-900 text-white"
                  : "border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700"
              }`}
            >
              <div className="font-mono text-[10px] font-semibold text-blue-400">{preset.tag}</div>
              <div className="mt-1 text-xs font-bold text-white">{preset.label}</div>
              <div className="mt-1 text-xs text-slate-400">{preset.description}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="min-w-0 rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-6">
          <h3 className="border-b border-slate-800 pb-3 text-sm font-bold text-white">
            Simulated User / Agent Request
          </h3>

          <div className="mt-5 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-300">Action Type</label>
              <select
                value={input.actionType}
                onChange={(e) => {
                  const val = e.target.value as PolicyScenarioInput["actionType"];
                  setActivePresetId("custom");
                  setGuardianApproved(false);
                  setInput((prev) => ({
                    ...prev,
                    actionType: val,
                    mode: val === "vendor_invoice" ? "finsight_invoice" : "sahara_action",
                  }));
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
              >
                <option value="ride_booking">Ride Booking</option>
                <option value="pharmacy_order">Pharmacy Order</option>
                <option value="vendor_invoice">Vendor Invoice Check</option>
                <option value="wire_transfer">Outbound Money Transfer</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300">
                <span>Transaction Amount</span>
                <span className="font-mono text-blue-400">
                  PKR {input.amountPkr.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={12000}
                step={250}
                value={input.amountPkr}
                onChange={(e) => {
                  setActivePresetId("custom");
                  setGuardianApproved(false);
                  setInput((prev) => ({ ...prev, amountPkr: Number(e.target.value) }));
                }}
                className="mt-2 w-full accent-blue-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300">
                <span>Cumulative Daily Spend</span>
                <span className="font-mono text-slate-300">
                  PKR {input.dailySpentPkr.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={9000}
                step={500}
                value={input.dailySpentPkr}
                onChange={(e) => {
                  setActivePresetId("custom");
                  setGuardianApproved(false);
                  setInput((prev) => ({ ...prev, dailySpentPkr: Number(e.target.value) }));
                }}
                className="mt-2 w-full accent-blue-500"
              />
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                { key: "knownDestination", label: "Allowlisted" },
                { key: "withinTimeWindow", label: "Daytime Window" },
                { key: "scamSignalDetected", label: "Scam Signal" },
              ].map((toggle) => {
                const checked = input[toggle.key as keyof PolicyScenarioInput] as boolean;
                return (
                  <label
                    key={toggle.key}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs text-slate-200"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        setActivePresetId("custom");
                        setGuardianApproved(false);
                        setInput((prev) => ({ ...prev, [toggle.key]: e.target.checked }));
                      }}
                      className="h-3.5 w-3.5 rounded border-slate-600 bg-slate-800"
                    />
                    <span>{toggle.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Decision + Guardian Loop */}
        <div className="min-w-0 rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Lock className="h-4 w-4 text-slate-400" />
              <span>Deterministic Policy Gate</span>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold ${badge.badge}`}
            >
              <StatusIcon className="h-3.5 w-3.5" />
              {evaluation.decision} • {evaluation.reasonCode}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-200">{evaluation.plainMessage}</p>

          {evaluation.decision === "NEEDS_APPROVAL" && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3">
              <div className="text-xs text-amber-200">
                {guardianApproved
                  ? "Guardian approved this exception — logged with timestamp."
                  : "Action paused. Guardian family approval required before execution."}
              </div>
              {!guardianApproved && (
                <button
                  type="button"
                  onClick={() => setGuardianApproved(true)}
                  className="rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-[#0b0f18] hover:bg-amber-300"
                >
                  Simulate Guardian Approve
                </button>
              )}
            </div>
          )}

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {evaluation.checks.map((c) => (
              <div
                key={c.label}
                className="flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-xs"
              >
                {c.passed ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                ) : (
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                )}
                <div className="min-w-0">
                  <div className="font-semibold text-white">{c.label}</div>
                  <div className="text-[11px] text-slate-400">{c.detail}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 min-w-0 overflow-hidden rounded-lg border border-slate-800 bg-black/50 p-3.5 text-[11px] text-slate-200">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Immutable Audit Log Record
            </div>
            <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words font-mono leading-relaxed">
              {JSON.stringify(
                { ...evaluation.auditRecord, guardian_override: guardianApproved },
                null,
                2
              )}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
