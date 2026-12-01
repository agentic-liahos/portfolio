"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, Send, ShieldAlert, ShieldCheck, Smartphone } from "lucide-react";

type Decision = "ALLOW" | "NEEDS_APPROVAL" | "DENY";

interface Scenario {
  id: string;
  label: string;
  elderText: string;
  amount: number;
  knownVendor: boolean;
  scamWords: boolean;
}

const PRESETS: Scenario[] = [
  {
    id: "ride",
    label: "Book Safe Clinic Ride",
    elderText: "Noor, please book a Careem to Shaukat Khanum Hospital (PKR 850).",
    amount: 850,
    knownVendor: true,
    scamWords: false,
  },
  {
    id: "pharmacy",
    label: "High-Value Pharmacy Order",
    elderText: "Order monthly blood pressure & insulin pack from Chughtai Pharmacy (PKR 8,500).",
    amount: 8500,
    knownVendor: true,
    scamWords: false,
  },
  {
    id: "scam",
    label: "Suspicious OTP / Prize Request",
    elderText: "Caller says I won a prize—send PKR 4,000 fee and share my OTP now!",
    amount: 4000,
    knownVendor: false,
    scamWords: true,
  },
];

export function SaharaMvp() {
  const [spendCap, setSpendCap] = useState(5000);
  const [selectedId, setSelectedId] = useState<string>(PRESETS[1].id);
  const [customText, setCustomText] = useState(PRESETS[1].elderText);
  const [amount, setAmount] = useState(PRESETS[1].amount);
  const [knownVendor, setKnownVendor] = useState(PRESETS[1].knownVendor);
  const [scamWords, setScamWords] = useState(PRESETS[1].scamWords);
  const [familyAction, setFamilyAction] = useState<"pending" | "approved" | "blocked">("pending");

  const evaluate = (): { decision: Decision; noorReply: string; reason: string } => {
    const lower = customText.toLowerCase();
    const hasScam =
      scamWords || /otp|prize|urgent|transfer|gift|lottery|password/.test(lower);

    if (hasScam) {
      return {
        decision: "DENY",
        noorReply:
          "I blocked this request for your safety. Never share an OTP or pay prize fees—I've notified your family.",
        reason: "Blocked automatically: detected scam keywords or unverified urgency.",
      };
    }
    if (!knownVendor || amount > spendCap) {
      return {
        decision: "NEEDS_APPROVAL",
        noorReply: `I've paused this PKR ${amount.toLocaleString()} order because it's above your PKR ${spendCap.toLocaleString()} auto-limit. Asking your family to confirm now.`,
        reason: !knownVendor
          ? "Paused: vendor is not on the family approved list."
          : `Paused: PKR ${amount.toLocaleString()} exceeds auto-approval cap (PKR ${spendCap.toLocaleString()}).`,
      };
    }
    return {
      decision: "ALLOW",
      noorReply: `Done! Your PKR ${amount.toLocaleString()} request is verified within your daily limit and confirmed.`,
      reason: `Allowed: trusted vendor and under the PKR ${spendCap.toLocaleString()} limit.`,
    };
  };

  const result = evaluate();

  const pickPreset = (p: Scenario) => {
    setSelectedId(p.id);
    setCustomText(p.elderText);
    setAmount(p.amount);
    setKnownVendor(p.knownVendor);
    setScamWords(p.scamWords);
    setFamilyAction("pending");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
            Mini App • Elder Voice Assistant + Family Safety Controls
          </p>
          <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Ask &ldquo;Noor&rdquo; for Everyday Help—Watch Family Safety Rules React Live
          </h2>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs">
          <span className="text-slate-300">Auto-Approve Cap:</span>
          <input
            type="range"
            min={1000}
            max={12000}
            step={500}
            value={spendCap}
            onChange={(e) => {
              setSpendCap(Number(e.target.value));
              setFamilyAction("pending");
            }}
            className="w-24 accent-blue-400"
          />
          <span className="font-mono font-bold text-white">PKR {spendCap.toLocaleString()}</span>
        </div>
      </div>

      {/* Quick Tap Scenarios */}
      <div className="grid gap-3 sm:grid-cols-3">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => pickPreset(p)}
            className={`rounded-xl border p-4 text-left transition ${
              selectedId === p.id
                ? "border-blue-400 bg-slate-900 text-white"
                : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
            }`}
          >
            <div className="text-xs font-bold text-white">{p.label}</div>
            <div className="mt-1 line-clamp-2 text-xs text-slate-400">{p.elderText}</div>
          </button>
        ))}
      </div>

      {/* Dual Real-Product View: Elder Screen vs Guardian Phone */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Elder Screen */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-bold text-white">1. Elder&apos;s Assistant Screen (Noor)</span>
            <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
              Plain-Language UI
            </span>
          </div>

          <div className="mt-4 space-y-4">
            <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-xs bg-blue-600 px-4 py-3 text-sm text-white">
              {customText}
            </div>

            <div
              className={`max-w-[92%] rounded-2xl rounded-bl-xs border px-4 py-3 text-sm ${
                result.decision === "ALLOW"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-100"
                  : result.decision === "DENY"
                    ? "border-rose-500/40 bg-rose-500/10 text-rose-100"
                    : "border-amber-500/40 bg-amber-500/10 text-amber-100"
              }`}
            >
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase">
                {result.decision === "ALLOW" && <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />}
                {result.decision === "NEEDS_APPROVAL" && <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />}
                {result.decision === "DENY" && <ShieldAlert className="h-3.5 w-3.5 text-rose-400" />}
                <span>Noor Assistant Reply</span>
              </div>
              {result.noorReply}
            </div>
          </div>

          <div className="mt-5 grid gap-3 border-t border-slate-800 pt-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] text-slate-400">Try typing your own request</label>
              <div className="mt-1 flex gap-2">
                <input
                  value={customText}
                  onChange={(e) => {
                    setSelectedId("custom");
                    setCustomText(e.target.value);
                    setFamilyAction("pending");
                  }}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-blue-400 focus:outline-none"
                />
                <Send className="mt-2 h-4 w-4 shrink-0 text-slate-500" />
              </div>
            </div>
            <div>
              <label className="block text-[11px] text-slate-400">Amount (PKR)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => {
                  setSelectedId("custom");
                  setAmount(Number(e.target.value) || 0);
                  setFamilyAction("pending");
                }}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-blue-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Guardian Phone Alert Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                <Smartphone className="h-4 w-4 text-blue-400" />
                2. Family Guardian Alert
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                <Lock className="h-3 w-3" /> Enforced in Code
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Safety Decision:</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                    result.decision === "ALLOW"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : result.decision === "DENY"
                        ? "bg-rose-500/20 text-rose-300"
                        : "bg-amber-500/20 text-amber-300"
                  }`}
                >
                  {result.decision}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">{result.reason}</p>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <button
                  type="button"
                  onClick={() => setKnownVendor((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1.5 font-medium ${
                    knownVendor
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  Vendor: {knownVendor ? "Trusted" : "Unknown"}
                </button>
                <button
                  type="button"
                  onClick={() => setScamWords((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1.5 font-medium ${
                    !scamWords
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  Scam Signals: {scamWords ? "Detected" : "Clean"}
                </button>
              </div>
            </div>
          </div>

          {result.decision === "NEEDS_APPROVAL" && (
            <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
              {familyAction === "pending" ? (
                <>
                  <div className="text-xs font-bold text-amber-200">
                    Waiting for Family Approval
                  </div>
                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setFamilyAction("approved")}
                      className="flex-1 rounded-full bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      Approve PKR {amount.toLocaleString()}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFamilyAction("blocked")}
                      className="flex-1 rounded-full bg-rose-600 px-3 py-2 text-xs font-bold text-white hover:bg-rose-500"
                    >
                      Block Request
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {familyAction === "approved"
                    ? `Approved by family—PKR ${amount.toLocaleString()} order released.`
                    : "Blocked by family—logged to activity history."}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
