export type ProjectCategory = "All" | "AI Agents & Audits" | "AI Apps" | "Forecasting & ML";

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
  id: string;
  tag: string;
  title: string;
  clientProblem: string;
  category: Exclude<ProjectCategory, "All">;
  role: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  schematicSteps: { code: string; title: string; detail: string }[];
  whyNaiveLlmFails: string;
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
  brandTitle: "AI & Agentic Systems",
  roleLabel: "AI & Agentic Systems Engineer",
  handle: "agentic-liahos",
  headline: "AI apps and agents built to follow your rules—not just demo nicely.",
  subheadline:
    "I build policy-gated AI agents, automated verification tools, and full-stack web and mobile AI software for founders and teams who need reliability with real users, data, and money.",
  location: "Lahore, Pakistan • Working Remotely Worldwide",
  githubUrl: "https://github.com/agentic-liahos",
  linkedinUrl: "https://www.linkedin.com/in/agentic-liahos/",
  servicesUrl: "https://www.linkedin.com/services/page/28046634203b957a0a/",
  headshotPath: "/assets/sohail-headshot.jpg",
  guarantees: [
    {
      title: "Rules Live in Code, Not Just Prompts",
      detail: "Spending limits, allowlists, and approvals are enforced in software so the AI cannot bypass them.",
    },
    {
      title: "Exact Math & Auditability",
      detail: "AI handles language and intent; tested code handles calculations, policy checks, and activity logs.",
    },
    {
      title: "Clean Handover & Full Ownership",
      detail: "You get documented code, automated tests, and zero third-party wrapper lock-in.",
    },
  ],
  proofStrip: [
    { metric: "Sahara", label: "Policy-gated AI assistant with hard spend caps & scam shield" },
    { metric: "FinSight AI", label: "5-step automated invoice & purchase-order checker" },
    { metric: "GPal", label: "Offline-first mobile app with encrypted privacy & AI coaching" },
    { metric: "HGT-Traffic", label: "Forecasting model beating 5 benchmarks across 17,000+ windows" },
  ],
};

export const FAILURE_CONTRAST = [
  {
    risk: "Safety depends on prompt instructions",
    naive: "Urgent phrasing, long chats, or tricky user inputs cause the AI to ignore spending or permission limits.",
    mine: "A hard rule check sits between the AI and every real action—so disallowed steps never execute.",
  },
  {
    risk: "AI calculates prices, totals, or compliance checks",
    naive: "Small arithmetic errors, missed duplicate invoices, and wrong numbers slip straight into user workflows.",
    mine: "AI extracts intent and explains results in plain English; tested code runs every number and rule check.",
  },
  {
    risk: "No clear trace when something goes wrong",
    naive: "Teams are left digging through chat transcripts wondering why an agent approved or flagged a request.",
    mine: "Every decision writes a structured activity log showing which rules passed, paused for review, or blocked.",
  },
];

export const ENGAGEMENTS: EngagementOffer[] = [
  {
    id: "guardrail-sprint",
    code: "01 / RELIABILITY",
    timeline: "1–2 Week Sprint",
    title: "AI Guardrail & Reliability Overhaul",
    idealFor: "Teams with an AI prototype that breaks on edge cases",
    summary:
      "Turn an unpredictable AI demo into dependable software with hard approval gates, structured outputs, and automated tests.",
    deliverables: [
      "Rule engine separating business limits from AI prompts",
      "Human-in-the-loop approval flows & safe fallbacks",
      "Automated test suite covering edge cases and failure states",
    ],
    stack: ["Python", "FastAPI", "OpenAI / Gemini", "PyTest"],
  },
  {
    id: "ai-mvp-build",
    code: "02 / PRODUCT BUILD",
    timeline: "2–4 Week Build",
    title: "End-to-End AI Web or Mobile MVP",
    idealFor: "Founders launching a customer-facing AI product",
    summary:
      "Design and ship a clean, fast web or mobile AI app—from user interface and backend APIs to secure server-side AI keys.",
    deliverables: [
      "Clean Next.js web app or cross-platform Flutter mobile build",
      "Server-side AI API proxy (no keys exposed on user devices)",
      "User approval screens, role permissions, and clear audit logs",
    ],
    stack: ["Next.js", "TypeScript", "Flutter", "Supabase"],
  },
  {
    id: "ml-data-systems",
    code: "03 / DATA & VERIFICATION",
    timeline: "Scoped Build",
    title: "Verification Workflows & ML Pipelines",
    idealFor: "Operations & data-heavy teams",
    summary:
      "Automate document/invoice reconciliation, data cleaning pipelines, and custom forecasting models with clear evaluation.",
    deliverables: [
      "Automated Python & SQL data validation and cleaning pipelines",
      "Custom forecasting models benchmarked against baselines",
      "Clear discrepancy explanations and executive reporting",
    ],
    stack: ["Python", "PyTorch", "SQL", "Pandas"],
  },
];

export const DELIVERY_PROCESS = [
  {
    step: "01",
    title: "Map Rules vs. AI Leverage",
    detail:
      "We lock down what must be 100% predictable (payments, permissions, calculations) and where the AI adds speed.",
  },
  {
    step: "02",
    title: "Build With Clear Contracts",
    detail:
      "Build the interface, APIs, and rule checks around strict data shapes and automated tests—not ad-hoc glue code.",
  },
  {
    step: "03",
    title: "Test & Hand Off Cleanly",
    detail:
      "You receive a tested repository, activity logging, and straightforward docs your own team can extend.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "sahara",
    tag: "AI AGENT GUARDRAILS",
    title: "Sahara — Policy-Gated Digital Assistant",
    clientProblem: "Safe AI task automation with family limits and scam protection",
    category: "AI Agents & Audits",
    role: "Product & AI Architecture Lead",
    summary:
      "Digital assistant helping elderly users complete everyday tasks (rides, pharmacy, bill checks) inside family-set spending caps, allowlists, and scam checks.",
    image: "/assets/sahara-architecture.jpg",
    imageAlt: "SAHARA 4-stage policy-gated agentic architecture diagram",
    schematicSteps: [
      { code: "01", title: "Simple UI", detail: "Voice & large-button web interface" },
      { code: "02", title: "Rule Check", detail: "Code-enforced caps (zero LLM)" },
      { code: "03", title: "Scam Shield", detail: "Flags risky requests for family review" },
      { code: "04", title: "Activity Log", detail: "Permanent record per decision" },
    ],
    whyNaiveLlmFails:
      "Relying on prompt instructions alone fails when scammers use urgency or phrasing tricks to push an AI into taking unauthorized actions.",
    architecture: [
      "Accessible Next.js / TypeScript frontend with large 56px+ tap targets and voice support.",
      "Deterministic FastAPI Policy Gate (zero LLM inside) returning ALLOW, NEEDS_APPROVAL, or DENY.",
      "Checks single-action amount limit, daily PKR cap, destination allowlist, and allowed time window.",
      "Table-driven PyTest suite (30+ cases) and Playwright end-to-end UI scenario verification.",
    ],
    verifiedImpact: [
      "No AI prompt can override spending limits, blocked destinations, or scam warnings.",
      "Every action produces a human-readable reason and permanent audit entry.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PyTest", "Playwright"],
  },
  {
    id: "finsight-ai",
    tag: "FINANCIAL VERIFICATION",
    title: "FinSight AI — Automated Invoice Checker",
    clientProblem: "Catching invoice errors, duplicates, and price mismatches fast",
    category: "AI Agents & Audits",
    role: "Lead Builder (NETSOL)",
    summary:
      "Accounts-payable review tool that runs strict invoice-to-purchase-order checks in code, then uses Gemini to write clear plain-English discrepancy summaries.",
    schematicSteps: [
      { code: "01", title: "Invoice Read", detail: "Ingests vendor invoice & PO data" },
      { code: "02", title: "5-Step Rules", detail: "Vendor, PO, price, delivery, duplicates" },
      { code: "03", title: "AI Summary", detail: "Gemini explains flagged variances" },
      { code: "04", title: "Tested Logic", detail: "Automated PyTest regression checks" },
    ],
    whyNaiveLlmFails:
      "Asking an LLM to review spreadsheets or invoices directly causes missed cent/percentage mismatches and overlooked duplicate invoice numbers.",
    architecture: [
      "5-step deterministic validation engine: vendor authorization, purchase-order match, price variance check, goods receipt verification, and duplicate detection.",
      "Google Gemini API grounded strictly on deterministic findings to explain violations against company policy.",
      "Interactive Streamlit audit interface protected by automated PyTest test suites.",
    ],
    verifiedImpact: [
      "100% consistent numeric rule checking paired with fast, readable compliance notes for reviewers.",
      "Eliminates manual cross-checking across routine invoice batches.",
    ],
    stack: ["Python", "Streamlit", "Google Gemini API", "PyTest", "Rule Engine"],
  },
  {
    id: "gpal",
    tag: "MOBILE AI PRODUCT",
    title: "GPal — Private AI Fitness & Nutrition App",
    clientProblem: "Mobile AI coaching without hallucinated math or leaked photos",
    category: "AI Apps",
    role: "Creator & Mobile Developer",
    summary:
      "Offline-first mobile tracker that stores user logs encrypted on-device, strips private photo metadata, and keeps all nutrition math in tested code.",
    schematicSteps: [
      { code: "01", title: "On-Device Vault", detail: "Encrypted offline local storage" },
      { code: "02", title: "Photo Privacy", detail: "Strips GPS/EXIF before upload" },
      { code: "03", title: "Secure Proxy", detail: "Server-side rate-limited AI calls" },
      { code: "04", title: "Exact Targets", detail: "Code calculates; user confirms" },
    ],
    whyNaiveLlmFails:
      "Pure AI coaching apps miscalculate calorie math, stop working on weak mobile connections, and expose API keys or photo GPS tags.",
    architecture: [
      "Local-first Flutter / Riverpod architecture backed by Drift SQLite with 256-bit SQLCipher encryption and offline UUID sync.",
      "Client-side EXIF/GPS sanitization removes location metadata before any food photo reaches an API.",
      "Decouples Gemini multimodal meal estimation from the deterministic 4P+4C+9F macro engine, requiring user confirmation before logging.",
      "Supabase Edge Functions proxy all AI keys and enforce strict 4-way Postgres Row-Level Security.",
    ],
    verifiedImpact: [
      "Zero API secrets stored on the phone and zero location metadata leaked from user photos.",
      "Consistent, hallucination-free daily calorie and macro adjustments.",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Drift SQLCipher", "Supabase", "Gemini API"],
  },
  {
    id: "hgt-traffic",
    tag: "DEEP LEARNING RESEARCH",
    title: "HGT-Traffic — Urban Traffic Forecasting Model",
    clientProblem: "Accurate short- and long-horizon forecasting on sensor networks",
    category: "Forecasting & ML",
    role: "Principal Researcher (MS Thesis)",
    summary:
      "Deep learning forecasting model trained and rigorously tested on two public California highway datasets, outperforming five established baseline models.",
    image: "/assets/hgt-traffic-architecture.jpg",
    imageAlt: "HGT-Traffic dual-branch spatio-temporal architecture diagram",
    schematicSteps: [
      { code: "01", title: "Road Sensors", detail: "207–325 highway speed nodes" },
      { code: "02", title: "Spatial Pattern", detail: "Road connections + learned links" },
      { code: "03", title: "Time Pattern", detail: "Short trends + long-range attention" },
      { code: "04", title: "Forecast", detail: "15 / 30 / 60-min speed predictions" },
    ],
    whyNaiveLlmFails:
      "Large-scale continuous sensor networks depend on physical road connectivity and fast multi-horizon temporal patterns rather than text-style prediction.",
    architecture: [
      "Dual Spatial Branch combining physical diffusion graph convolution with adaptive learned graph connections.",
      "Parallel Hybrid Temporal Branch uniting dilated causal convolutions and multi-head self-attention, merged via gated fusion.",
      "Evaluated across 6,850 test windows on METR-LA (n=3 seeds) and 10,419 test windows on PEMS-BAY with full ablation tests.",
    ],
    verifiedImpact: [
      "3.091 overall MAE on METR-LA—outperforming Graph WaveNet (3.15), DCRNN (3.27), AGCRN (3.38), ASTGCN (3.39), and STGCN (3.61).",
      "1.334 15-min MAE (1.575 overall) on PEMS-BAY, confirmed via Wilcoxon signed-rank tests (p < 0.05) and 10,000 moving-block bootstrap CIs.",
    ],
    stack: ["Python", "PyTorch", "Graph Neural Networks", "Transformers", "Bootstrap CIs"],
  },
];

export const AUTHORITY_PILLARS: AuthorityPillar[] = [
  {
    domain: "PRACTICAL RIGOR",
    title: "Built From Real Financial Operations",
    org: "Previously Allied Bank Limited (2023 – 2025)",
    summary:
      "Before moving full-time into AI engineering, I worked inside state-bank-audited daily reconciliation—which is why I naturally design software around exact math, approval controls, and clear audit logs.",
    proofPoints: [
      "Maintained zero discrepancies across 300+ daily Core Banking transactions.",
      "Automated recurring branch reconciliation sheets, cutting closing delays by 20%.",
    ],
  },
  {
    domain: "ENTERPRISE AI",
    title: "Verified Enterprise Workflow Delivery",
    org: "NETSOL Technologies Pakistan (2026)",
    summary:
      "Built the FinSight AI invoice auditing prototype and modular Python data workflows inside one of Pakistan's premier enterprise software companies.",
    proofPoints: [
      "Combined Gemini explanations with a 5-stage rule engine so finance checks never guess.",
      "Protected core business rules with automated regression test suites.",
    ],
  },
  {
    domain: "TECHNICAL DEPTH",
    title: "Strong Math & Empirical Validation",
    org: "MS Data Science (UOL) • BS Mathematics (COMSATS)",
    summary:
      "Formal training in mathematics and applied ML means I measure whether a model or workflow actually works—instead of trusting vibes.",
    proofPoints: [
      "Built HGT-Traffic, outperforming 5 established forecasting baselines on public datasets.",
      "Grounded every claim in multi-seed runs and statistical confidence intervals.",
    ],
  },
];

export const POLICY_PRESETS: PolicyScenarioPreset[] = [
  {
    id: "safe-ride",
    label: "Routine Ride Booking",
    tag: "SAHARA",
    description: "Known clinic, PKR 850, inside daytime hours.",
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
    label: "Invoice +14% Price Gap",
    tag: "FINSIGHT AI",
    description: "Vendor bill exceeds agreed contract price.",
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
    label: "Large Pharmacy Order",
    tag: "SAHARA",
    description: "Trusted pharmacy, but PKR 8,500 exceeds single limit.",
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
    description: "Urgent prompt tries an unverified money transfer.",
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
