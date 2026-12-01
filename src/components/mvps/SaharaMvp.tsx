"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Lock,
  Mic,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

type Decision = "ALLOW" | "NEEDS APPROVAL" | "DENY";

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
    label: "Voice: Safe Clinic Ride",
    elderText: "Noor, please book an Uber to City Medical Clinic ($18).",
    amount: 18,
    knownVendor: true,
    scamWords: false,
  },
  {
    id: "pharmacy",
    label: "Voice: Monthly Pharmacy",
    elderText: "Order monthly blood pressure & insulin pack from CVS Pharmacy ($85).",
    amount: 85,
    knownVendor: true,
    scamWords: false,
  },
  {
    id: "scam",
    label: "Voice: Urgent Code / Prize Call",
    elderText: "Caller says I won a prize—send a $40 fee and share my verification code now!",
    amount: 40,
    knownVendor: false,
    scamWords: true,
  },
];

export function SaharaMvp() {
  const [stage, setStage] = useState<"raw" | "running" | "result">("raw");
  const [stepIndex, setStepIndex] = useState(0);
  const [spendCap, setSpendCap] = useState(50);
  const [selectedId, setSelectedId] = useState<string>(PRESETS[1].id);
  const [customText, setCustomText] = useState(PRESETS[1].elderText);
  const [amount, setAmount] = useState(PRESETS[1].amount);
  const [knownVendor, setKnownVendor] = useState(PRESETS[1].knownVendor);
  const [scamWords, setScamWords] = useState(PRESETS[1].scamWords);
  const [familyAction, setFamilyAction] = useState<"pending" | "approved" | "blocked">("pending");
  const [gentleMode, setGentleMode] = useState(false);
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

  const lower = customText.toLowerCase();
  const detectedIntent = /careem|uber|ride|hospital|clinic|doctor/.test(lower)
    ? "Clinic Ride Booking"
    : /pharmacy|medicine|insulin|tablet|chemist/.test(lower)
      ? "Pharmacy Order"
      : /otp|prize|lottery|transfer|bank|pin|password/.test(lower)
        ? "High-Risk Transfer"
        : "Everyday Errand";

  const hasScam =
    scamWords || /otp|prize|urgent|transfer|gift|lottery|password|pin|code/.test(lower);
  const withinCap = amount <= spendCap;

  const decision: Decision = hasScam
    ? "DENY"
    : !knownVendor || !withinCap
      ? "NEEDS APPROVAL"
      : "ALLOW";

  const effectiveDecision =
    decision === "NEEDS APPROVAL" && familyAction === "approved"
      ? "APPROVED"
      : decision === "NEEDS APPROVAL" && familyAction === "blocked"
        ? "BLOCKED"
        : decision;

  const noorReply = gentleMode
    ? hasScam
      ? "Please don't worry—you are completely safe. Do not share any code or send money. I have already alerted your family to handle this for you."
      : effectiveDecision === "ALLOW" || effectiveDecision === "APPROVED"
        ? `Everything is taken care of! Your $${amount.toLocaleString()} request is confirmed and on the way.`
        : `No rush at all—I placed your $${amount.toLocaleString()} request on hold so a family member can confirm it with one tap.`
    : hasScam
      ? "I stopped this request for your safety. Never share a verification code or pay prize fees—I alerted your family right away."
      : effectiveDecision === "ALLOW" || effectiveDecision === "APPROVED"
        ? `Done! Your $${amount.toLocaleString()} request is verified and confirmed.`
        : !knownVendor
          ? `I paused this $${amount.toLocaleString()} request because the sender is not on your family's approved list yet.`
          : `I paused this $${amount.toLocaleString()} order because it is above your $${spendCap.toLocaleString()} auto-limit. Asking your family to confirm now.`;

  const reasons: string[] = [];
  if (hasScam) reasons.push("detected suspicious scam/urgency wording");
  if (!knownVendor) reasons.push("sender is not on the family approved list");
  if (!withinCap) {
    reasons.push(
      `$${amount.toLocaleString()} exceeds the $${spendCap.toLocaleString()} auto-approve limit`
    );
  }

  const guardianNote =
    decision === "ALLOW"
      ? `Agent auto-cleared for your parent (${detectedIntent}): trusted vendor and $${amount.toLocaleString()} fits safely inside the $${spendCap.toLocaleString()} cap.`
      : decision === "DENY"
        ? `Agent blocked automatically before any money moved because ${reasons.join(" and ")}. No action needed from your parent.`
        : `Agent paused this ${detectedIntent.toLowerCase()} for 1-tap family sign-off because ${reasons.join(" and ")}.`;

  const agentSteps = [
    {
      name: "1. Voice & Intent Agent",
      ok: !hasScam,
      checking: "Listening to request, extracting intent, and screening for urgency/code cues...",
      detail: hasScam
        ? `Detected "${detectedIntent}" — Flagged high-risk verification code, prize, or urgency phrasing.`
        : `Understood "${detectedIntent}" cleanly — no scam or pressure phrases detected.`,
    },
    {
      name: "2. Merchant Tool Lookup",
      ok: knownVendor,
      checking: "Calling external Trusted Contacts & Approved Merchant Registry...",
      detail: knownVendor
        ? "Tool confirmed merchant matches family's pre-approved service list."
        : "Flagged: Unrecognized merchant or private sender outside approved list.",
    },
    {
      name: `3. Spend Guardrail ($${spendCap.toLocaleString()})`,
      ok: withinCap,
      checking: `Verifying $${amount.toLocaleString()} against $${spendCap.toLocaleString()} daily cap...`,
      detail: withinCap
        ? `$${amount.toLocaleString()} is within your $${spendCap.toLocaleString()} auto-limit.`
        : `Flagged: $${amount.toLocaleString()} is $${(amount - spendCap).toLocaleString()} above auto-limit.`,
    },
    {
      name: "4. Action & Notification Agent",
      ok: true,
      checking: "Preparing calm senior voice reply and routing guardian phone alert...",
      detail:
        decision === "ALLOW"
          ? "Confirmed calmly to elder; order dispatched & logged to family feed."
          : decision === "DENY"
            ? "Protective warning spoken to elder; scam alert dispatched to guardian."
            : "Elder reassured warmly; 1-tap approval card sent to family guardian.",
    },
  ];

  const pickPreset = (p: Scenario) => {
    setSelectedId(p.id);
    setCustomText(p.elderText);
    setAmount(p.amount);
    setKnownVendor(p.knownVendor);
    setScamWords(p.scamWords);
    setFamilyAction("pending");
  };

  const handleCopySummary = () => {
    const text = `Sahara Family Alert (${effectiveDecision}) — "${customText}" | ${guardianNote}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const maxSpendBar = Math.max(amount, spendCap, 1);
  const capPct = Math.round((spendCap / maxSpendBar) * 100);
  const reqPct = Math.round((amount / maxSpendBar) * 100);

  return (
    <div className="relative space-y-6">
      {/* Ambient glows for Apple frosted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/3 h-64 w-96 rounded-full bg-blue-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-80 rounded-full bg-violet-500/10 blur-3xl"
      />

      {/* Header + Primary Action */}
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
            Agentic AI • Voice Assistant + Tool-Use Guardrails + Family Controls
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {stage === "result"
              ? "Verified Family Decision & Calm Senior Response"
              : "Speak or Type Any Senior Request—Watch Agentic AI Route It Safely"}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Powered by Agentic AI that connects natural voice, family safety policies, and external ordering tools.
          </p>
        </div>

        {stage === "raw" ? (
          <button
            type="button"
            onClick={() => {
              setFamilyAction("pending");
              setGentleMode(false);
              setStage("running");
            }}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Run Agentic Check
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStage("raw")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-white/40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Test Another Request
          </button>
        )}
      </div>

      {/* Stage 2: Blurred Frosted Overlay */}
      {stage === "running" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0f18]/85 p-4 backdrop-blur-xl">
          <div className="w-full max-w-xl rounded-2xl border border-white/20 border-t-white/30 bg-[#111827]/95 p-6 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-cyan-300" />
                <span className="font-mono text-xs font-bold text-white">
                  Sahara Agentic Orchestrator • Live Tool Trace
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
              {agentSteps.map((s, i) => {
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
                          ? s.ok
                            ? "border-emerald-500/25 bg-emerald-500/[0.06]"
                            : hasScam && i === 0
                              ? "border-rose-500/40 bg-rose-500/10"
                              : "border-violet-400/40 bg-violet-500/10"
                          : "border-white/5 bg-white/[0.02] opacity-45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        {isCurrent ? (
                          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-cyan-300" />
                        ) : isDone ? (
                          s.ok ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          ) : (
                            <AlertTriangle
                              className={`h-3.5 w-3.5 shrink-0 ${
                                hasScam && i === 0 ? "text-rose-300" : "text-violet-300"
                              }`}
                            />
                          )
                        ) : (
                          <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20" />
                        )}
                        <span>{s.name}</span>
                      </div>
                      <span
                        className={`font-mono text-[10px] font-bold uppercase ${
                          isCurrent
                            ? "text-cyan-300"
                            : isDone
                              ? s.ok
                                ? "text-emerald-300"
                                : hasScam && i === 0
                                  ? "text-rose-300"
                                  : "text-violet-300"
                              : "text-slate-500"
                        }`}
                      >
                        {isCurrent ? "Calling Tool..." : isDone ? (s.ok ? "Passed" : "Flagged") : "Queued"}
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
                  ? `Agent orchestration complete — Decision: ${decision}`
                  : `Executing agent step ${Math.min(stepIndex, 4)} of 4...`}
              </span>
              {stepIndex >= 5 && (
                <button
                  type="button"
                  onClick={() => setStage("result")}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
                >
                  View Family Decision →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage 1: Quick Presets + Free-Form Voice/Chat + Guardrail Controls */}
      {stage !== "result" && (
        <div className="relative space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => pickPreset(p)}
                className={`rounded-2xl border p-4 text-left backdrop-blur-xl transition ${
                  selectedId === p.id
                    ? "border-cyan-400/60 bg-white/[0.10] text-white"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Mic className="h-3.5 w-3.5 text-cyan-300" />
                  {p.label}
                </div>
                <div className="mt-1 line-clamp-2 text-xs text-slate-400">{p.elderText}</div>
              </button>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="text-sm font-bold text-white">1. Senior&apos;s Voice / Chat Request</span>
                <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                  Live Intent: {detectedIntent}
                </span>
              </div>

              <div className="rounded-2xl rounded-br-xs bg-blue-600/90 px-4 py-3 text-sm text-white shadow-md">
                {customText}
              </div>

              <div className="grid gap-3 pt-1 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-slate-400">
                    Type any natural request (try adding &ldquo;OTP&rdquo; or &ldquo;Uber&rdquo;)
                  </label>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      value={customText}
                      onChange={(e) => {
                        setSelectedId("custom");
                        setCustomText(e.target.value);
                      }}
                      className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                    <Send className="h-4 w-4 shrink-0 text-slate-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400">Amount ($)</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => {
                      setSelectedId("custom");
                      setAmount(Math.max(0, Number(e.target.value) || 0));
                    }}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 font-mono text-xs font-bold tabular-nums text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
                <Lock className="h-4 w-4 text-violet-300" />
                2. Connected Guardrail Policies
              </div>

              <div className="rounded-xl border border-white/10 bg-black/30 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">Auto-Approve Daily Cap</span>
                  <span className="font-mono font-bold tabular-nums text-cyan-300">
                    ${spendCap.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={250}
                  step={5}
                  value={spendCap}
                  onChange={(e) => setSpendCap(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div className="space-y-2 text-xs">
                <button
                  type="button"
                  onClick={() => setKnownVendor((v) => !v)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left font-semibold ${
                    knownVendor
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-400/40 bg-rose-500/15 text-rose-200"
                  }`}
                >
                  Merchant List: {knownVendor ? "✓ Family-Approved Vendor" : "✕ Unknown Sender"}
                </button>
                <button
                  type="button"
                  onClick={() => setScamWords((v) => !v)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left font-semibold ${
                    !scamWords
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-400/40 bg-rose-500/15 text-rose-200"
                  }`}
                >
                  Scam Signals: {!scamWords ? "✓ Normal Everyday Request" : "✕ Urgent / OTP Red Flag"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 3: Frosted KPIs + Dual Senior/Family View */}
      {stage === "result" && (
        <div className="relative space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: "Safety Decision",
                val: effectiveDecision,
                sub:
                  effectiveDecision === "ALLOW"
                    ? "Verified safe"
                    : effectiveDecision === "APPROVED"
                      ? "Released by family"
                      : effectiveDecision === "DENY" || effectiveDecision === "BLOCKED"
                        ? "Blocked safely"
                        : "Paused for 1-tap OK",
                col:
                  effectiveDecision === "ALLOW" || effectiveDecision === "APPROVED"
                    ? "text-emerald-300"
                    : effectiveDecision === "DENY" || effectiveDecision === "BLOCKED"
                      ? "text-rose-300"
                      : "text-violet-300",
              },
              {
                label: "Requested Spend",
                val: `$${amount.toLocaleString()}`,
                sub: detectedIntent,
                col: "text-white",
              },
              {
                label: "Family Cap",
                val: `$${spendCap.toLocaleString()}`,
                sub: withinCap
                  ? "Inside daily limit"
                  : `Over by $${(amount - spendCap).toLocaleString()}`,
                col: withinCap ? "text-emerald-300" : "text-violet-300",
              },
              {
                label: "Scam Risk",
                val: hasScam ? "HIGH" : "LOW",
                sub: hasScam ? "OTP / fee cue caught" : "No pressure cues",
                col: hasScam ? "text-rose-300" : "text-emerald-300",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-3.5 backdrop-blur-2xl shadow-[0_12px_32px_-16px_rgba(0,0,0,0.7)]"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {kpi.label}
                </div>
                <div
                  className={`mt-1 text-lg font-extrabold tracking-tight tabular-nums sm:text-xl ${kpi.col}`}
                >
                  {kpi.val}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-400">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left: Elder Reply + Agent Tool Chain */}
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="text-xs font-bold text-white">
                  Elder&apos;s Calm Response (&ldquo;Noor&rdquo;)
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> {gentleMode ? "Gentle Reassurance" : "Spoken Reply"}
                </span>
              </div>

              <div
                className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                  effectiveDecision === "ALLOW" || effectiveDecision === "APPROVED"
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-100"
                    : effectiveDecision === "DENY" || effectiveDecision === "BLOCKED"
                      ? "border-rose-500/35 bg-rose-500/10 text-rose-100"
                      : "border-violet-400/35 bg-violet-500/10 text-violet-100"
                }`}
              >
                {noorReply}
              </div>

              <div className="space-y-2 pt-1">
                {agentSteps.slice(0, 3).map((s) => (
                  <div
                    key={s.name}
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      s.ok
                        ? "border-white/10 bg-black/25"
                        : hasScam
                          ? "border-rose-500/35 bg-rose-500/[0.08]"
                          : "border-violet-400/35 bg-violet-500/[0.08]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-100">{s.name}</span>
                      {s.ok ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      ) : (
                        <AlertTriangle
                          className={`h-3.5 w-3.5 shrink-0 ${
                            hasScam ? "text-rose-400" : "text-violet-300"
                          }`}
                        />
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Guardian Alert + Spend Bar + Interactive Agent Follow-Ups */}
            <div className="rounded-2xl border border-white/15 border-t-white/25 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-white/[0.02] p-5 backdrop-blur-2xl lg:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-cyan-300">
                    <Smartphone className="h-3.5 w-3.5" /> Family Guardian Alert
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySummary}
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
                        Copy Family Alert
                      </>
                    )}
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-white">{guardianNote}</p>

                {/* Compact Spend vs Cap Comparison Bar */}
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-slate-300">Request vs. Auto-Approve Cap</span>
                    <span
                      className={
                        familyAction === "approved" || withinCap
                          ? "text-emerald-300"
                          : familyAction === "blocked" || hasScam
                            ? "text-rose-300"
                            : "text-violet-300"
                      }
                    >
                      {familyAction === "approved"
                        ? `Approved by Family (+$${Math.max(0, amount - spendCap).toLocaleString()})`
                        : familyAction === "blocked"
                          ? "Blocked by Family"
                          : withinCap
                            ? "Within Daily Limit"
                            : `Needs Approval (+$${(amount - spendCap).toLocaleString()})`}
                    </span>
                  </div>
                  <div className="space-y-2 tabular-nums">
                    <div>
                      <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                        <span>Family Daily Cap</span>
                        <span className="font-mono text-slate-200">${spendCap.toLocaleString()}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-emerald-400" style={{ width: `${capPct}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                        <span>This Request</span>
                        <span className="font-mono text-slate-200">${amount.toLocaleString()}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${
                            hasScam || familyAction === "blocked"
                              ? "bg-rose-400"
                              : withinCap || familyAction === "approved"
                                ? "bg-cyan-400"
                                : "bg-violet-400"
                          }`}
                          style={{ width: `${reqPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {decision === "NEEDS APPROVAL" && (
                  <div
                    className={`rounded-xl border p-3.5 transition ${
                      familyAction === "approved"
                        ? "border-emerald-500/35 bg-emerald-500/10"
                        : familyAction === "blocked"
                          ? "border-rose-500/35 bg-rose-500/10"
                          : "border-violet-400/35 bg-violet-500/10"
                    }`}
                  >
                    {familyAction === "pending" ? (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-violet-200">
                          Guardian 1-Tap Decision:
                        </span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setFamilyAction("approved")}
                            className="rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                          >
                            Approve ${amount.toLocaleString()}
                          </button>
                          <button
                            type="button"
                            onClick={() => setFamilyAction("blocked")}
                            className="rounded-full bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-rose-500"
                          >
                            Block
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs font-bold text-white">
                        {familyAction === "approved" ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
                        )}
                        {familyAction === "approved"
                          ? `Approved by guardian — $${amount.toLocaleString()} order released.`
                          : "Blocked by guardian — parent calmly informed."}
                      </div>
                    )}
                  </div>
                )}

                {/* Interactive Ask the Agent Follow-ups */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-slate-400">
                    <Sparkles className="h-3 w-3 text-cyan-300" /> Ask Agent:
                  </span>
                  <button
                    type="button"
                    onClick={() => setGentleMode((g) => !g)}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/60"
                  >
                    {gentleMode ? "Standard Reply" : "Gentle Reassurance Mode"}
                  </button>
                  {decision === "NEEDS APPROVAL" && !withinCap && (
                    <button
                      type="button"
                      onClick={() => {
                        setSpendCap(100);
                        setFamilyAction("pending");
                      }}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/60"
                    >
                      Raise Cap to $100
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/25 p-3.5">
                <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                  Why Families Trust Sahara
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Agentic AI handles natural voice and ordering tools, while strict spend and scam
                  guardrails run in code so nothing slips past family rules.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
