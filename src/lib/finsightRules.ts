export interface FinSightInvoiceInput {
  invoiceNo: string;
  vendor: string | null | undefined;
  poNumber: string;
  poTotal: number;
  billedTotal: number;
  vendorApproved: boolean;
  poMatch: boolean;
  delivered: boolean;
  duplicate: boolean;
  currency?: string;
  poCurrency?: string;
  daysSincePrev?: number;
}

export interface FinSightLedgerEntry {
  invoiceNo: string;
  vendor: string;
  billedTotal: number;
  daysAgo: number;
}

export type FinSightDecision = "CLEARED" | "HOLD" | "BLOCKED";

export interface FinSightEvaluation {
  decision: FinSightDecision;
  diffDollar: number;
  diffPct: number;
  priceOk: boolean;
  currencyOk: boolean;
  vendorValid: boolean;
  isDuplicate: boolean;
  nearDuplicate: boolean;
  allOk: boolean;
  blocked: boolean;
}

/**
 * Deterministic 5-stage rule engine for FinSight AI.
 * Shared by FinSightMvp.tsx and the verification scripts in scripts/finsight-benchmark/.
 */
export function evaluateFinSightRules(
  inv: FinSightInvoiceInput,
  recentLedger: FinSightLedgerEntry[] = []
): FinSightEvaluation {
  const diffDollar = inv.billedTotal - inv.poTotal;
  const rawDiffPct =
    inv.poTotal > 0 ? (diffDollar / inv.poTotal) * 100 : inv.billedTotal > 0 ? 100 : 0;
  const diffPct = Number(rawDiffPct.toFixed(1));

  const invoiceCurrency = inv.currency ?? "USD";
  const poCurrency = inv.poCurrency ?? "USD";
  const currencyOk = invoiceCurrency === poCurrency;
  const priceOk = inv.poTotal > 0 ? Math.abs(rawDiffPct) <= 2 : inv.billedTotal === 0;

  const vendorValid =
    Boolean(inv.vendor && typeof inv.vendor === "string" && inv.vendor.trim().length > 0) &&
    inv.vendorApproved;

  const nearDuplicate = recentLedger.some(
    (prev) =>
      prev.vendor === inv.vendor &&
      Math.abs(prev.billedTotal - inv.billedTotal) <= 0.01 * Math.max(inv.billedTotal, 1) &&
      prev.invoiceNo !== inv.invoiceNo &&
      (inv.daysSincePrev ?? prev.daysAgo) <= 30
  );
  const isDuplicate = inv.duplicate || nearDuplicate;

  const allOk =
    vendorValid && inv.poMatch && priceOk && currencyOk && inv.delivered && !isDuplicate;
  const blocked = !vendorValid || isDuplicate;
  const decision: FinSightDecision = allOk ? "CLEARED" : blocked ? "BLOCKED" : "HOLD";

  return {
    decision,
    diffDollar,
    diffPct,
    priceOk,
    currencyOk,
    vendorValid,
    isDuplicate,
    nearDuplicate,
    allOk,
    blocked,
  };
}
