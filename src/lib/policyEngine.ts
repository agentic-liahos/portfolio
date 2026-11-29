import { PolicyScenarioInput } from "@/data/portfolio";

export type PolicyDecisionStatus = "ALLOW" | "NEEDS_APPROVAL" | "DENY";

export type PolicyReasonCode =
  | "SCAM_SHIELD_TRIGGERED"
  | "PO_PRICE_VARIANCE_EXCEEDED"
  | "WIRE_APPROVAL_REQUIRED"
  | "OVER_AMOUNT_LIMIT"
  | "OVER_DAILY_CAP"
  | "UNKNOWN_DESTINATION"
  | "OUTSIDE_TIME_WINDOW"
  | "WITHIN_LIMITS";

export interface PolicyLimits {
  maxAmountPkr: number;
  dailyCapPkr: number;
  maxPoVariancePct: number;
}

export interface PolicyEvaluation {
  decision: PolicyDecisionStatus;
  reasonCode: PolicyReasonCode;
  plainMessage: string;
  checks: {
    label: string;
    passed: boolean;
    detail: string;
  }[];
  auditRecord: {
    engine: "deterministic-policy-gate/v1 (zero-llm)";
    mode: PolicyScenarioInput["mode"];
    action_type: PolicyScenarioInput["actionType"];
    amount_pkr: number;
    projected_daily_pkr: number;
    po_variance_pct: number;
    decision: PolicyDecisionStatus;
    reason_code: PolicyReasonCode;
    prompt_override_possible: false;
  };
}

export const DEFAULT_POLICY_LIMITS: PolicyLimits = {
  maxAmountPkr: 5000,
  dailyCapPkr: 10000,
  maxPoVariancePct: 2,
};

/**
 * Deterministic policy evaluator uniting Sahara & FinSight AI guardrails.
 */
export function evaluatePolicyGate(
  input: PolicyScenarioInput,
  limits: PolicyLimits = DEFAULT_POLICY_LIMITS
): PolicyEvaluation {
  const projectedDaily = input.dailySpentPkr + input.amountPkr;

  const checks = [
    {
      label: "Scam / Fraud Signal",
      passed: !input.scamSignalDetected,
      detail: input.scamSignalDetected
        ? "Social-engineering urgency / unverified request flagged"
        : "No fraud heuristics triggered",
    },
    {
      label: "PO Tolerance Check",
      passed: input.poVariancePct <= limits.maxPoVariancePct,
      detail: `${input.poVariancePct}% variance vs. ${limits.maxPoVariancePct}% max tolerance`,
    },
    {
      label: "Per-Action Cap",
      passed: input.amountPkr <= limits.maxAmountPkr,
      detail: `PKR ${input.amountPkr.toLocaleString()} / PKR ${limits.maxAmountPkr.toLocaleString()}`,
    },
    {
      label: "Cumulative Daily Cap",
      passed: projectedDaily <= limits.dailyCapPkr,
      detail: `PKR ${projectedDaily.toLocaleString()} / PKR ${limits.dailyCapPkr.toLocaleString()}`,
    },
    {
      label: "Verified Counterparty",
      passed: input.knownDestination,
      detail: input.knownDestination ? "On guardian / vendor allowlist" : "Unverified recipient",
    },
    {
      label: "Permitted Schedule",
      passed: input.withinTimeWindow,
      detail: input.withinTimeWindow ? "Inside operating hours" : "Outside operating window",
    },
  ];

  let decision: PolicyDecisionStatus = "ALLOW";
  let reasonCode: PolicyReasonCode = "WITHIN_LIMITS";
  let plainMessage =
    "All deterministic checks passed. Action cleared for execution with user confirmation.";

  if (input.scamSignalDetected) {
    decision = "DENY";
    reasonCode = "SCAM_SHIELD_TRIGGERED";
    plainMessage =
      "Blocked automatically by Scam Shield. Prompt wording cannot override hard security denials.";
  } else if (input.poVariancePct > limits.maxPoVariancePct) {
    decision = "NEEDS_APPROVAL";
    reasonCode = "PO_PRICE_VARIANCE_EXCEEDED";
    plainMessage = `Flagged for finance review: invoice price exceeds PO contract by ${input.poVariancePct}% (max ${limits.maxPoVariancePct}%).`;
  } else if (input.actionType === "wire_transfer") {
    decision = "NEEDS_APPROVAL";
    reasonCode = "WIRE_APPROVAL_REQUIRED";
    plainMessage =
      "Paused for human sign-off: outbound transfers always require explicit approval.";
  } else if (input.amountPkr > limits.maxAmountPkr) {
    decision = "NEEDS_APPROVAL";
    reasonCode = "OVER_AMOUNT_LIMIT";
    plainMessage = `Paused for approval: PKR ${input.amountPkr.toLocaleString()} exceeds PKR ${limits.maxAmountPkr.toLocaleString()} per-action threshold.`;
  } else if (projectedDaily > limits.dailyCapPkr) {
    decision = "NEEDS_APPROVAL";
    reasonCode = "OVER_DAILY_CAP";
    plainMessage = `Paused for approval: daily total PKR ${projectedDaily.toLocaleString()} exceeds PKR ${limits.dailyCapPkr.toLocaleString()} cap.`;
  } else if (!input.knownDestination) {
    decision = "NEEDS_APPROVAL";
    reasonCode = "UNKNOWN_DESTINATION";
    plainMessage =
      "Paused for approval: destination/vendor is not on the verified allowlist.";
  } else if (!input.withinTimeWindow) {
    decision = "NEEDS_APPROVAL";
    reasonCode = "OUTSIDE_TIME_WINDOW";
    plainMessage = "Paused for approval: requested outside permitted operating hours.";
  }

  return {
    decision,
    reasonCode,
    plainMessage,
    checks,
    auditRecord: {
      engine: "deterministic-policy-gate/v1 (zero-llm)",
      mode: input.mode,
      action_type: input.actionType,
      amount_pkr: input.amountPkr,
      projected_daily_pkr: projectedDaily,
      po_variance_pct: input.poVariancePct,
      decision,
      reason_code: reasonCode,
      prompt_override_possible: false,
    },
  };
}
