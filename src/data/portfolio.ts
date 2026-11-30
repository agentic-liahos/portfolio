export type ProjectCategory = "All" | "AI Agents & Audits" | "AI Products" | "Predictive AI";

export interface EngagementOffer {
  id: string;
  code: string;
  timeline: string;
  title: string;
  idealFor: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export interface CaseStudy {
  id: "sahara" | "biteops" | "finsight-ai" | "metrocast";
  tag: string;
  name: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  focusMetric: string;
  focusLabel: string;
  image?: string;
  imageAlt?: string;
  whyPromptOnlyFails: string;
  architecture: string[];
  verifiedImpact: string[];
  stack: string[];
}

export interface AuthorityPillar {
  domain: string;
  title: string;
  org: string;
  summary: string;
  proofPoints: string[];
}

export interface PolicyScenarioInput {
  mode: "sahara_action" | "finsight_invoice";
  actionType: "ride_booking" | "pharmacy_order" | "vendor_invoice" | "wire_transfer";
  amountPkr: number;
  dailySpentPkr: number;
  knownDestination: boolean;
  withinTimeWindow: boolean;
  scamSignalDetected: boolean;
  poVariancePct: number;
}

export interface PolicyScenarioPreset {
  id: string;
  label: string;
  tag: string;
  description: string;
  input: PolicyScenarioInput;
}

export const PROFILE = {
  name: "Sohail Sarwar",
  studioLabel: "AI & Agentic Systems",
  roleLabel: "AI & Agentic Systems Engineer",
  handle: "agentic-liahos",
  subheadline:
    "I design and ship rule-enforced AI agents, automated audit pipelines, and full-stack AI apps for founders and operations teams who cannot afford unpredictable outputs.",
  location: "Lahore, Pakistan • Working Globally",
  githubUrl: "https://github.com/agentic-liahos",
  linkedinUrl: "https://www.linkedin.com/in/agentic-liahos/",
  servicesUrl: "https://www.linkedin.com/services/page/28046634203b957a0a/",
  headshotPath: "/assets/sohail-headshot.jpg",
  guarantees: [
    {
      title: "Business Rules Enforced in Code",
      detail:
        "Spending limits, allowlists, and human sign-offs live in deterministic software—never left to prompt luck.",
    },
    {
      title: "Zero Hallucinated Calculations",
      detail:
        "AI extracts intent and explains findings; tested calculation engines own all financial and user metrics.",
    },
    {
      title: "Clean IP & Maintainable Handoff",
      detail:
        "You own the full codebase, automated test suite, and audit logging—with zero third-party wrapper lock-in.",
    },
  ],
  proofStrip: [
    {
      name: "Sahara",
      slug: "/work/sahara",
      metric: "0 Unapproved Actions",
      detail: "Rule-enforced autonomous task assistant",
    },
    {
      name: "BiteOps",
      slug: "/work/biteops",
      metric: "100% Exact Targets",
      detail: "Precision nutrition & AI coaching engine",
    },
    {
      name: "FinSight AI",
      slug: "/work/finsight-ai",
      metric: "5-Point Auto Audit",
      detail: "Automated invoice & PO verification",
    },
    {
      name: "MetroCast",
      slug: "/work/metrocast",
      metric: "#1 of 6 Models",
      detail: "Up to 16% lower error vs. benchmarks",
    },
  ],
};

export const WHO_I_BUILD_FOR = [
  {
    audience: "Founders Shipping AI Products",
    need: "Need a working web or mobile MVP that doesn't hallucinate core numbers, leak keys, or break offline.",
    proof: "See BiteOps",
  },
  {
    audience: "Operations & Finance Teams",
    need: "Need automated document, invoice, or compliance verification with clear plain-English exception trails.",
    proof: "See FinSight AI",
  },
  {
    audience: "Teams Hardening AI Agents",
    need: "Need strict spending caps, scam protection, and human-in-the-loop approvals before an agent acts.",
    proof: "See Sahara",
  },
];

export const FAILURE_CONTRAST = [
  {
    risk: "Safety lives inside the AI prompt",
    naive: "Urgent wording, long conversations, or tricky inputs push the model past intended spending or access limits.",
    mine: "A hard code gate inspects every requested action first—unauthorized transactions are blocked before execution.",
  },
  {
    risk: "AI calculates totals, pricing, or rules",
    naive: "Small numeric drift, missed duplicate bills, and inconsistent targets quietly break customer and finance trust.",
    mine: "AI handles natural language and visual parsing; verified deterministic code computes every number and tolerance check.",
  },
  {
    risk: "No clear record when an agent acts",
    naive: "Teams are stuck reading raw chat logs when a client asks why an action was approved or rejected.",
    mine: "Every single decision generates a structured audit entry showing exact rule checks, thresholds, and sign-off status.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "sahara",
    tag: "AUTONOMOUS AGENT SAFETY",
    name: "Sahara",
    title: "Sahara — Rule-Enforced AI Task Assistant",
    subtitle:
      "Letting AI complete everyday tasks for users without risking unauthorized spending or social-engineering scams.",
    category: "AI Agents & Audits",
    focusMetric: "0 Unapproved Actions",
    focusLabel: "Every request clears hard caps, allowlists & family approval before running.",
    image: "/assets/sahara-architecture.jpg",
    imageAlt: "SAHARA 4-stage policy-gated agentic architecture diagram",
    whyPromptOnlyFails:
      "Prompt-based instructions degrade under urgency framing or social engineering—making pure LLM agents unsafe near real money.",
    architecture: [
      "Accessible Next.js / TypeScript frontend featuring voice flow and minimum 56px tap targets.",
      "Zero-LLM FastAPI Policy Gate returning ALLOW, NEEDS_APPROVAL, or DENY on every request.",
      "Deterministic checks for per-action caps, daily spending limits, allowlisted destinations, and time windows.",
      "Scam Shield layer plus 30+ table-driven PyTest cases and Playwright end-to-end tests.",
    ],
    verifiedImpact: [
      "Zero prompt-dependent safety decisions across sensitive execution paths.",
      "Full traceability: every request writes an immutable decision and approval audit log.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PyTest", "Playwright"],
  },
  {
    id: "biteops",
    tag: "PRECISION CONSUMER AI",
    name: "BiteOps",
    title: "BiteOps — Precision Nutrition & AI Coaching Engine",
    subtitle:
      "Pairing multimodal AI food recognition with deterministic nutrition math and private offline-first storage so targets are never hallucinated.",
    category: "AI Products",
    focusMetric: "100% Deterministic Targets",
    focusLabel: "AI estimates meals & coaches; verified calculation engines own every macro.",
    whyPromptOnlyFails:
      "Pure AI coaching chatbots miscalculate calorie progressions, lose data on weak connections, and expose API keys or private photo metadata.",
    architecture: [
      "Local-first Flutter / Riverpod architecture backed by Drift SQLite with 256-bit SQLCipher encryption and offline UUID sync.",
      "Client-side EXIF/GPS image stripping ensures location metadata never leaves the user's phone.",
      "Decoupled pipeline: Gemini multimodal API estimates meal contents while tested deterministic code computes macro targets (4P+4C+9F).",
      "Mandatory user confirmation step before logging AI estimates, proxied via rate-limited Supabase Edge Functions with 4-way RLS.",
    ],
    verifiedImpact: [
      "Zero client-exposed AI credentials and zero location metadata leakage.",
      "Consistent, math-verified calorie and macro adjustments across offline and online sessions.",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Drift SQLCipher", "Supabase", "Gemini API"],
  },
  {
    id: "finsight-ai",
    tag: "FINANCE & AUDIT AUTOMATION",
    name: "FinSight AI",
    title: "FinSight AI — Automated Invoice & Compliance Auditor",
    subtitle:
      "Catching vendor mismatches, duplicate bills, and contract overcharges automatically—paired with plain-English audit explanations.",
    category: "AI Agents & Audits",
    focusMetric: "5-Point Automated Audit",
    focusLabel: "Vendor auth, PO match, price variance, delivery check & duplicate detection in one flow.",
    whyPromptOnlyFails:
      "Asking an LLM to audit invoice tables directly leads to overlooked cent variances, missed duplicate invoice IDs, and unrepeatable decisions.",
    architecture: [
      "5-stage deterministic verification engine checking vendor authorization, PO matching, pricing tolerance, goods receipt, and duplicates.",
      "Google Gemini API strictly grounded on verified engine output to draft readable compliance summaries for reviewers.",
      "Interactive Streamlit audit console protected by automated PyTest regression suites.",
    ],
    verifiedImpact: [
      "Eliminates manual spreadsheet cross-checking while preserving 100% deterministic numeric accuracy.",
      "Delivers plain-English discrepancy notes aligned directly with internal finance policies.",
    ],
    stack: ["Python", "Streamlit", "Google Gemini API", "PyTest", "Deterministic Rules"],
  },
  {
    id: "metrocast",
    tag: "PREDICTIVE NETWORK AI",
    name: "MetroCast (HGT-Traffic)",
    title: "MetroCast (HGT-Traffic) — Multi-Horizon Forecasting Engine",
    subtitle:
      "Predicting city-wide congestion 15 to 60 minutes ahead by modeling how physical routes connect and shift over time.",
    category: "Predictive AI",
    focusMetric: "#1 of 6 Models — Up to 16% Lower Error",
    focusLabel: "Outperformed 5 established forecasting benchmarks across 17,000+ highway test windows.",
    image: "/assets/hgt-traffic-architecture.jpg",
    imageAlt: "MetroCast HGT-Traffic dual-branch forecasting architecture",
    whyPromptOnlyFails:
      "Continuous sensor networks depend on physical road connectivity and fast multi-scale temporal patterns rather than text-based modeling.",
    architecture: [
      "Dual Spatial Branch combining physical road-network diffusion with learned adaptive graph adjacency.",
      "Parallel Hybrid Temporal Branch uniting local dilated causal convolutions and global multi-head self-attention.",
      "Gated fusion evaluated across 6,850 METR-LA test windows (multi-seed) and 10,419 PEMS-BAY test windows.",
    ],
    verifiedImpact: [
      "Ranked #1 across 6 tested architectures—cutting error up to 14.3% on METR-LA and 16.3% on PEMS-BAY vs. STGCN.",
      "Beat Graph WaveNet, DCRNN, AGCRN, ASTGCN, and STGCN with confirmed statistical significance (Wilcoxon p < 0.05 & 10,000 moving-block bootstrap CIs).",
    ],
    stack: ["Python", "PyTorch", "Graph Neural Networks", "Transformers", "Bootstrap CIs"],
  },
];

export const ENGAGEMENTS: EngagementOffer[] = [
  {
    id: "guardrail-sprint",
    code: "01 / HARDEN EXISTING AI",
    timeline: "1–2 Week Sprint",
    title: "AI Guardrail & Reliability Audit",
    idealFor: "Teams whose AI prototype breaks on real user inputs",
    summary:
      "Separate business logic from prompts, add hard spending/permission checks, and lock behavior behind automated regression tests.",
    deliverables: [
      "Deterministic rule & approval layer decoupled from LLM prompts",
      "Structured tool-calling validation and safe error fallbacks",
      "Automated test suite protecting critical edge cases",
    ],
    stack: ["Python", "FastAPI", "OpenAI / Gemini", "PyTest"],
  },
  {
    id: "ai-mvp-build",
    code: "02 / LAUNCH NEW PRODUCT",
    timeline: "2–4 Week Build",
    title: "End-to-End AI Web or Mobile MVP",
    idealFor: "Founders shipping a clean, trustworthy product fast",
    summary:
      "Full build of customer-facing AI software—from responsive Next.js interfaces to encrypted offline-first Flutter apps.",
    deliverables: [
      "Production frontend (Next.js) or cross-platform mobile app (Flutter)",
      "Secure server-side AI proxy (zero API keys on client devices)",
      "Human-in-the-loop review UX & transparent activity logging",
    ],
    stack: ["Next.js", "TypeScript", "Flutter", "Supabase"],
  },
  {
    id: "ml-data-systems",
    code: "03 / AUTOMATE & FORECAST",
    timeline: "Scoped Build",
    title: "Verification Workflows & Predictive ML",
    idealFor: "Operations, finance & data-intensive teams",
    summary:
      "Automate document/invoice checks, messy data pipelines, and custom forecasting models validated against strong baselines.",
    deliverables: [
      "Automated Python & SQL cleaning and reconciliation workflows",
      "Custom PyTorch forecasting models tested with rigorous benchmarks",
      "Plain-English discrepancy explanations & decision logs",
    ],
    stack: ["Python", "PyTorch", "SQL", "Pandas"],
  },
];

export const DELIVERY_PROCESS = [
  {
    step: "01",
    title: "Separate Rules From AI",
    detail:
      "We define exactly what must stay 100% deterministic (money, approvals, formulas) and where the LLM creates leverage.",
  },
  {
    step: "02",
    title: "Build Around Explicit Contracts",
    detail:
      "Engineer clean APIs, typed schemas, and rule gates backed by automated tests instead of brittle glue code.",
  },
  {
    step: "03",
    title: "Ship With Full Traceability",
    detail:
      "Hand over a clean repository with audit logging and clear docs your team owns completely.",
  },
];

export const AUTHORITY_PILLARS: AuthorityPillar[] = [
  {
    domain: "FINANCIAL RIGOR",
    title: "Zero-Discrepancy Operations Background",
    org: "Previously Allied Bank Limited",
    summary:
      "Before moving full-time into AI engineering, I worked inside central-bank-audited daily reconciliation—building instincts for exact math, audit logs, and approval gates.",
    proofPoints: [
      "Maintained zero audit discrepancies across 300+ daily Core Banking transactions.",
      "Automated recurring branch reconciliation sheets, cutting closing latency by 20%.",
    ],
  },
  {
    domain: "ENTERPRISE AI",
    title: "Automated Enterprise Verification",
    org: "NETSOL Technologies Pakistan",
    summary:
      "Built the FinSight AI accounts-payable audit workflow and modular Python data pipelines inside one of Pakistan's flagship enterprise software organizations.",
    proofPoints: [
      "Paired a 5-stage deterministic rule engine with grounded Gemini explanations.",
      "Protected financial tolerance logic behind automated PyTest suites.",
    ],
  },
  {
    domain: "EMPIRICAL DEPTH",
    title: "Mathematics & Benchmarked ML",
    org: "MS Data Science • BS Mathematics",
    summary:
      "Formal mathematical training means every forecasting model and workflow is measured against strong baselines—never judged on vibes.",
    proofPoints: [
      "Built MetroCast (HGT-Traffic), ranking #1 across 6 tested architectures.",
      "Validated improvements across 17,000+ test windows with strict statistical testing.",
    ],
  },
];

export const POLICY_PRESETS: PolicyScenarioPreset[] = [
  {
    id: "safe-ride",
    label: "Routine Ride Booking",
    tag: "SAHARA",
    description: "Verified clinic, PKR 850, inside daytime hours.",
    input: {
      mode: "sahara_action",
      actionType: "ride_booking",
      amountPkr: 850,
      dailySpentPkr: 1200,
      knownDestination: true,
      withinTimeWindow: true,
      scamSignalDetected: false,
      poVariancePct: 0,
    },
  },
  {
    id: "invoice-variance",
    label: "Invoice +14% Overcharge",
    tag: "FINSIGHT AI",
    description: "Vendor invoice exceeds agreed PO price.",
    input: {
      mode: "finsight_invoice",
      actionType: "vendor_invoice",
      amountPkr: 4200,
      dailySpentPkr: 1000,
      knownDestination: true,
      withinTimeWindow: true,
      scamSignalDetected: false,
      poVariancePct: 14,
    },
  },
  {
    id: "over-limit",
    label: "High-Value Pharmacy Order",
    tag: "SAHARA",
    description: "Trusted vendor, but PKR 8,500 exceeds cap.",
    input: {
      mode: "sahara_action",
      actionType: "pharmacy_order",
      amountPkr: 8500,
      dailySpentPkr: 2000,
      knownDestination: true,
      withinTimeWindow: true,
      scamSignalDetected: false,
      poVariancePct: 0,
    },
  },
  {
    id: "scam-shield",
    label: "Urgent OTP / Prize Transfer",
    tag: "SCAM SHIELD",
    description: "Urgent prompt attempts an unverified transfer.",
    input: {
      mode: "sahara_action",
      actionType: "wire_transfer",
      amountPkr: 4000,
      dailySpentPkr: 0,
      knownDestination: false,
      withinTimeWindow: true,
      scamSignalDetected: true,
      poVariancePct: 0,
    },
  },
];
