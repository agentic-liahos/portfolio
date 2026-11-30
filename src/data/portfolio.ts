export type ProjectCategory =
  | "All"
  | "AI Agents & Audits"
  | "AI Products"
  | "Excel & BI Automation"
  | "Predictive AI";

export interface EngagementOffer {
  id: string;
  code: string;
  timeline: string;
  title: string;
  idealFor: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  formScope: string;
}

export interface CaseStudy {
  id: "sahara" | "biteops" | "finsight-ai" | "metrocast" | "ops-automation";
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
  studioLabel: "AI, Automation & Data Systems",
  roleLabel: "AI & Automation Systems Engineer",
  handle: "agentic-liahos",
  subheadline:
    "I build rule-enforced AI agents, automated Excel & invoice pipelines, and full-stack web and mobile AI apps—for businesses automating manual ops and founders shipping reliable products.",
  location: "Lahore, Pakistan • Working Globally",
  githubUrl: "https://github.com/agentic-liahos",
  linkedinUrl: "https://www.linkedin.com/in/agentic-liahos/",
  servicesUrl: "https://www.linkedin.com/services/page/28046634203b957a0a/",
  headshotPath: "/assets/sohail-headshot.jpg",
  guarantees: [
    {
      title: "Business Rules Enforced in Code",
      detail:
        "Spending limits, allowlists, and human-in-the-loop approvals live in software—never left to prompt luck.",
    },
    {
      title: "Zero Hallucinated Math or Spreadsheets",
      detail:
        "AI parses documents and explains issues; verified Python, Power Query, and SQL code handles all numbers.",
    },
    {
      title: "Clean Handover & SOP Walkthrough",
      detail:
        "You own the full repository, automated tests, and clear handover guide so your team runs it independently.",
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
      name: "FinSight AI",
      slug: "/work/finsight-ai",
      metric: "5-Point Auto Audit",
      detail: "Automated invoice & PO verification",
    },
    {
      name: "BiteOps",
      slug: "/work/biteops",
      metric: "100% Exact Targets",
      detail: "Precision nutrition & AI coaching engine",
    },
    {
      name: "OpsFlow",
      slug: "/work/ops-automation",
      metric: "700K+ Rows Automated",
      detail: "Excel cleanup, ETL & Power BI reporting",
    },
  ],
};

export const WHO_I_BUILD_FOR = [
  {
    audience: "Businesses Automating Excel & Ops",
    need: "Tired of manual Excel copy-paste, broken reconciliation sheets, and slow weekly reporting across CSVs or emails.",
    proof: "See OpsFlow",
    href: "/work/ops-automation",
  },
  {
    audience: "Teams Hardening AI Agents & APIs",
    need: "Need FastAPI/Python AI workflows, email/invoice parsers, or agents with strict human approvals and prompt-injection safety.",
    proof: "See Sahara & FinSight AI",
    href: "/work/sahara",
  },
  {
    audience: "Founders Launching AI Products",
    need: "Need a clean Next.js web app or Flutter mobile MVP with encrypted data, server-side AI keys, and zero hallucinated math.",
    proof: "See BiteOps",
    href: "/work/biteops",
  },
];

export const FAILURE_CONTRAST = [
  {
    risk: "Safety lives inside the AI prompt",
    naive: "Urgent wording, long conversations, or tricky inputs push an agent past intended spending or access limits.",
    mine: "A hard code gate inspects every requested tool call first—unauthorized actions are blocked before execution.",
  },
  {
    risk: "AI calculates prices, macros, or spreadsheets",
    naive: "Silent arithmetic drift, duplicate bills, and broken formula logic quietly break finance and operational trust.",
    mine: "AI handles natural language and PDF/image parsing; verified Python, SQL, and Power Query run every calculation.",
  },
  {
    risk: "No clear record when automation runs",
    naive: "Teams waste hours digging through raw logs or broken sheets when a client asks what happened.",
    mine: "Every run generates a clean audit log and exception report showing what passed, paused for review, or failed.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "sahara",
    tag: "AI AGENT GUARDRAILS • HITL",
    name: "Sahara",
    title: "Sahara — Rule-Enforced AI Task Assistant",
    subtitle:
      "Multi-step agent workflows with structured tool calling, scam protection, and human-in-the-loop approval before money moves.",
    category: "AI Agents & Audits",
    focusMetric: "0 Unapproved Actions",
    focusLabel: "Every request clears hard caps, allowlists & family approval before running.",
    image: "/assets/sahara-architecture.jpg",
    imageAlt: "SAHARA 4-stage policy-gated agentic architecture diagram",
    whyPromptOnlyFails:
      "Prompt-based instructions degrade under urgency framing or indirect prompt injection—making unguarded AI agents unsafe near real money.",
    architecture: [
      "Accessible Next.js / TypeScript frontend featuring voice flow and minimum 56px tap targets.",
      "Zero-LLM FastAPI Policy Gate returning ALLOW, NEEDS_APPROVAL, or DENY on every action.",
      "Deterministic checks for per-action caps, daily spending limits, allowlisted destinations, and time windows.",
      "Scam Shield filter plus 30+ table-driven PyTest cases and Playwright end-to-end verification.",
    ],
    verifiedImpact: [
      "Zero prompt-dependent safety decisions across sensitive execution paths.",
      "Full traceability: every request writes an immutable decision and approval audit log.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PyTest", "Playwright"],
  },
  {
    id: "finsight-ai",
    tag: "DOCUMENT & INVOICE AUTOMATION",
    name: "FinSight AI",
    title: "FinSight AI — Automated Invoice & PO Auditor",
    subtitle:
      "Extracting vendor bills against purchase orders, catching overcharges and duplicates automatically, and drafting plain-English audit notes.",
    category: "AI Agents & Audits",
    focusMetric: "5-Point Automated Audit",
    focusLabel: "Vendor auth, PO match, price variance, delivery check & duplicate detection in one flow.",
    whyPromptOnlyFails:
      "Asking an LLM to audit invoice tables directly causes overlooked cent variances, missed duplicate invoice IDs, and unrepeatable outputs.",
    architecture: [
      "5-stage deterministic verification engine checking vendor authorization, PO matching, pricing tolerance, goods receipt, and duplicates.",
      "Google Gemini API strictly grounded on verified engine output to draft readable compliance summaries for reviewers.",
      "Interactive audit console protected by automated PyTest regression suites.",
    ],
    verifiedImpact: [
      "Eliminates manual spreadsheet cross-checking while preserving 100% deterministic numeric accuracy.",
      "Delivers plain-English discrepancy notes aligned directly with internal finance policies.",
    ],
    stack: ["Python", "Streamlit", "Google Gemini API", "PyTest", "Rule Engine"],
  },
  {
    id: "biteops",
    tag: "FULL-STACK AI PRODUCT MVP",
    name: "BiteOps",
    title: "BiteOps — Precision Nutrition & AI Coaching Engine",
    subtitle:
      "Pairing multimodal AI food recognition with deterministic nutrition math and encrypted offline storage so user targets are never hallucinated.",
    category: "AI Products",
    focusMetric: "100% Deterministic Targets",
    focusLabel: "AI estimates meals & coaches; verified calculation engines own every macro.",
    whyPromptOnlyFails:
      "Pure AI coaching chatbots miscalculate calorie progressions, break on weak mobile connections, and expose API keys or private photo GPS tags.",
    architecture: [
      "Local-first Flutter / Riverpod architecture backed by Drift SQLite with 256-bit SQLCipher encryption and offline UUID sync.",
      "Client-side EXIF/GPS image stripping ensures location metadata never leaves the user's phone.",
      "Decoupled pipeline: Gemini multimodal API estimates meal contents while tested code computes macro targets (4P+4C+9F).",
      "Mandatory user confirmation step before logging AI estimates, proxied via rate-limited Supabase Edge Functions with 4-way RLS.",
    ],
    verifiedImpact: [
      "Zero client-exposed AI credentials and zero location metadata leakage.",
      "Consistent, math-verified calorie and macro adjustments across offline and online sessions.",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Drift SQLCipher", "Supabase", "Gemini API"],
  },
  {
    id: "metrocast",
    tag: "PREDICTIVE FORECASTING AI",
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
      "Beat Graph WaveNet, DCRNN, AGCRN, ASTGCN, and STGCN with confirmed statistical significance (Wilcoxon p < 0.05 & Bootstrap CIs).",
    ],
    stack: ["Python", "PyTorch", "Graph Neural Networks", "Transformers", "Bootstrap CIs"],
  },
  {
    id: "ops-automation",
    tag: "EXCEL, POWER BI & OPS AUTOMATION",
    name: "OpsFlow",
    title: "OpsFlow — Automated Excel, Power Query & BI Reporting",
    subtitle:
      "Eliminating copy-paste spreadsheets, duplicate entries, and slow daily closings with automated Python/VBA cleanup and executive Power BI dashboards.",
    category: "Excel & BI Automation",
    focusMetric: "700K+ Rows Automated • 20% Faster Closing",
    focusLabel: "Proven across regulated banking VBA macros and multi-year clinical & hiring datasets.",
    whyPromptOnlyFails:
      "Manual spreadsheets and fragile copy-paste macros break silently on messy CSVs, inconsistent dates, and multi-department reporting refreshes.",
    architecture: [
      "Automated Excel VBA macros & Power Query M transformations eliminating manual daily reconciliation and formula errors.",
      "Healthcare & Job-Market Power BI star-schema models processing 700,000+ operational records with DAX KPI measures and drill-through views.",
      "Python (Pandas) ingestion scripts normalizing messy CSV/Excel dumps with automated deduplication and bottleneck alerts.",
    ],
    verifiedImpact: [
      "Reduced daily branch reconciliation closing latency by 20% with zero audit discrepancies.",
      "Isolated an 11% YoY clinical waitlist surge and 168-day department bottleneck across 700K+ records for resource reallocation.",
    ],
    stack: ["Excel / VBA", "Power BI (DAX)", "Power Query", "Python (Pandas)", "SQL"],
  },
];

export const ENGAGEMENTS: EngagementOffer[] = [
  {
    id: "excel-bi-automation",
    code: "01 / SPREADSHEET & OPS",
    timeline: "Fast Turnaround",
    title: "Excel, Power BI & Business Automation",
    idealFor: "SMBs & ops teams replacing manual spreadsheets",
    summary:
      "Automate messy Excel/Google Sheets, daily reconciliations, email/PDF-to-Sheet parsing, and live Power BI KPI dashboards with clear SOP handovers.",
    deliverables: [
      "Automated Excel VBA / Power Query / Python data cleanup & deduplication",
      "Executive Power BI (DAX) or Sheets dashboards with scheduled refreshes",
      "Email/PDF invoice-to-tracker automation & team handover guide",
    ],
    stack: ["Excel / VBA", "Power BI", "Python", "SQL"],
    formScope: "Excel, Sheets & Business Automation",
  },
  {
    id: "guardrail-sprint",
    code: "02 / AI AGENTS & APIS",
    timeline: "1–2 Week Sprint",
    title: "AI Agent Workflows, FastAPI & Safety Audits",
    idealFor: "Teams automating workflows or hardening fragile AI",
    summary:
      "Build production FastAPI AI backends, tool-calling agents with human approval gates, prompt-injection defenses, and automated pytest evaluation.",
    deliverables: [
      "FastAPI microservices & structured LLM tool-calling pipelines",
      "Deterministic policy gates, HITL approvals & retry/audit logging",
      "Automated PyTest / Playwright suites protecting critical edge cases",
    ],
    stack: ["Python", "FastAPI", "OpenAI / Gemini", "PyTest"],
    formScope: "AI Agent Workflows, APIs & Guardrails",
  },
  {
    id: "ai-mvp-build",
    code: "03 / PRODUCT MVPS",
    timeline: "2–4 Week Build",
    title: "End-to-End AI Web or Mobile MVP",
    idealFor: "Founders shipping a clean, trustworthy product fast",
    summary:
      "Full build of customer-facing AI software—from responsive Next.js interfaces to encrypted offline-first Flutter apps with server-side AI keys.",
    deliverables: [
      "Production frontend (Next.js) or cross-platform mobile app (Flutter)",
      "Secure Supabase / Edge Function AI proxy (zero client-exposed keys)",
      "User review UX, role permissions & transparent activity logs",
    ],
    stack: ["Next.js", "TypeScript", "Flutter", "Supabase"],
    formScope: "AI Web or Mobile MVP (Next.js / Flutter)",
  },
];

export const DELIVERY_PROCESS = [
  {
    step: "01",
    title: "Map Bottlenecks & Rules",
    detail:
      "Identify manual copy-paste work or risky AI steps so deterministic code owns calculations, approvals, and data integrity.",
  },
  {
    step: "02",
    title: "Build Clean Pipelines & APIs",
    detail:
      "Engineer modular Python, Excel/Power BI, or Next.js/FastAPI workflows tested against messy real-world inputs.",
  },
  {
    step: "03",
    title: "Hand Over With Clear SOPs",
    detail:
      "Deliver tested code, audit logs, and straightforward documentation or walkthroughs your team can run immediately.",
  },
];

export const AUTHORITY_PILLARS: AuthorityPillar[] = [
  {
    domain: "FINANCIAL & EXCEL RIGOR",
    title: "Zero-Discrepancy Banking & VBA Automation",
    org: "Previously Allied Bank Limited",
    summary:
      "Worked inside central-bank-audited daily reconciliation and built Excel VBA automation—so whether you need spreadsheet cleanup or financial AI guardrails, numbers stay exact.",
    proofPoints: [
      "Maintained zero discrepancies across 300+ daily Core Banking transactions.",
      "Built Excel VBA reconciliation macros that cut daily branch closing latency by 20%.",
    ],
  },
  {
    domain: "ENTERPRISE AI & BI",
    title: "Automated Verification & 700K+ Row Pipelines",
    org: "NETSOL Technologies • Power BI & Python",
    summary:
      "Built the FinSight AI accounts-payable audit workflow alongside multi-year Power Query/Power BI pipelines handling 700K+ operational records.",
    proofPoints: [
      "Paired a 5-stage deterministic rule engine with grounded Gemini explanations.",
      "Transformed raw clinical and job-market dumps into decision-ready Power BI models.",
    ],
  },
  {
    domain: "EMPIRICAL DEPTH",
    title: "Mathematics & Benchmarked ML",
    org: "MS Data Science • BS Mathematics",
    summary:
      "Formal quantitative training means every forecasting model and automation pipeline is measured rigorously against strong baselines.",
    proofPoints: [
      "Built MetroCast (HGT-Traffic), ranking #1 across 6 tested forecasting models.",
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
