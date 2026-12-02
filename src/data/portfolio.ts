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
  priceAnchor: string;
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
  studioLabel: "Excel, Ops & AI Automation",
  roleLabel: "Business Automation & AI Systems Engineer",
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
    tag: "SAFE AI ASSISTANT • FAMILY APPROVALS",
    name: "Sahara",
    title: "Sahara — Everyday AI Assistant With Family Safety Limits",
    subtitle:
      "Helps elderly users book rides or order essentials by voice/text while blocking scams and pausing high-spend requests for family approval.",
    category: "AI Agents & Audits",
    focusMetric: "0 Unapproved Payments",
    focusLabel: "Spending caps, trusted contacts & scam blocks run in code before any action fires.",
    image: "/assets/sahara-architecture.jpg",
    imageAlt: "SAHARA 4-stage safety-gated AI assistant diagram",
    whyPromptOnlyFails:
      "Polite or urgent scam messages can trick a plain chatbot into ignoring instructions and approving risky transfers or unfamiliar vendors.",
    architecture: [
      "Simple high-contrast interface designed for non-technical and elderly users.",
      "Dedicated safety checker returns Allow, Ask Family, or Block before money ever moves.",
      "Enforces daily spending limits, approved vendor lists, and active time windows automatically.",
      "Scam filter catches urgency tricks and logs every request for transparent family review.",
    ],
    verifiedImpact: [
      "Zero accidental or unapproved high-value actions across tested edge cases.",
      "Clear plain-English approval log showing why every request passed, paused, or blocked.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "Automated Tests"],
  },
  {
    id: "finsight-ai",
    tag: "INVOICE & BILLING AUDIT AI",
    name: "FinSight AI",
    title: "FinSight AI — Automated Invoice & PO Auditor",
    subtitle:
      "Checks vendor invoices against your Purchase Orders and delivery receipts, catches overcharges or duplicate bills, and drafts clear review notes.",
    category: "AI Agents & Audits",
    focusMetric: "5-Step Invoice Audit",
    focusLabel: "Checks supplier approval, PO match, price gap, delivery receipt & duplicates automatically.",
    whyPromptOnlyFails:
      "Standard AI chats miss small price discrepancies, hallucinate totals, or skip duplicate invoice numbers across messy tables.",
    architecture: [
      "5-step verification flow checks supplier status, PO match, price tolerance, goods receipt, and duplicates.",
      "AI reads the verified check results and writes a plain-English summary for your finance reviewer.",
      "Consistent repeatable rules protect against overbilling before payment approval.",
    ],
    verifiedImpact: [
      "Replaces tedious spreadsheet cross-checking while keeping invoice math 100% exact.",
      "Outputs clear discrepancy memos aligned directly with company finance policy.",
    ],
    stack: ["Python", "Streamlit", "Gemini API", "Rule Engine", "Automated Tests"],
  },
  {
    id: "biteops",
    tag: "AI MOBILE PRODUCT MVP",
    name: "BiteOps",
    title: "BiteOps — Photo Food Logger & Precision Macro Coach",
    subtitle:
      "Estimates meals from a quick food note or photo while calculating daily calories and nutrition targets with exact math—offline-ready and private.",
    category: "AI Products",
    focusMetric: "100% Exact Nutrition Math",
    focusLabel: "AI handles meal recognition and coaching; verified formulas own every calorie & macro.",
    whyPromptOnlyFails:
      "Pure AI fitness chatbots miscount daily calories, lose progress offline, and accidentally send private photo location data to third parties.",
    architecture: [
      "Offline-first mobile app keeps meal logs fast and encrypted directly on the user's phone.",
      "Strips GPS and personal photo metadata on the device before any image reaches the AI.",
      "Splits roles cleanly: AI estimates ingredients while exact formulas calculate protein, carbs, and fats.",
      "Quick user confirmation step lets people adjust portions before logging their meal.",
    ],
    verifiedImpact: [
      "Zero exposed API keys and zero location metadata leakage from meal photos.",
      "Reliable calorie and macro tracking whether the phone is online or offline.",
    ],
    stack: ["Flutter", "Dart", "Encrypted Local DB", "Supabase", "Gemini API"],
  },
  {
    id: "metrocast",
    tag: "TRAFFIC & FORECASTING AI",
    name: "MetroCast",
    title: "MetroCast — Highway Congestion Forecasting Engine",
    subtitle:
      "Predicts highway traffic speeds 15 to 60 minutes ahead by learning how connected road corridors push congestion downstream.",
    category: "Predictive AI",
    focusMetric: "#1 of 6 Models — Up to 16% More Accurate",
    focusLabel: "Beat 5 established forecasting models across 17,000+ real urban highway test windows.",
    image: "/assets/hgt-traffic-architecture.jpg",
    imageAlt: "MetroCast HGT-Traffic forecasting architecture",
    whyPromptOnlyFails:
      "Basic trend lines miss sudden bottlenecks spreading across connected intersections and highway interchanges.",
    architecture: [
      "Models both physical road connections and shifting peak-hour congestion patterns.",
      "Tracks sudden traffic slowdowns alongside longer city-wide rush-hour trends.",
      "Tested thoroughly across two real public highway networks (Los Angeles METR-LA and Bay Area PEMS-BAY).",
    ],
    verifiedImpact: [
      "Ranked #1 across 6 tested forecasting architectures—reducing prediction error by up to 16.3%.",
      "Delivered consistent accuracy across 15-minute, 30-minute, and 60-minute horizons.",
    ],
    stack: ["Python", "PyTorch", "Graph AI", "Time-Series Forecasting"],
  },
  {
    id: "ops-automation",
    tag: "EXCEL, POWER BI & OPS AUTOMATION",
    name: "OpsFlow",
    title: "OpsFlow — Automated Excel Cleanup & Power BI Reporting",
    subtitle:
      "Cleans messy multi-sheet spreadsheets, catches duplicate bills and broken formulas, and turns raw exports into executive Power BI dashboards.",
    category: "Excel & BI Automation",
    focusMetric: "700K+ Rows Automated • 20% Faster Closing",
    focusLabel: "Proven in regulated banking operations and multi-year clinical & workforce analytics.",
    whyPromptOnlyFails:
      "Copy-pasting daily reports across spreadsheets wastes hours and quietly breaks whenever dates, vendor names, or formulas drift.",
    architecture: [
      "Automated Excel VBA macros & Power Query pipelines eliminate manual daily copy-paste.",
      "Interactive Power BI KPI dashboards turning 700,000+ raw rows into clear department bottleneck views.",
      "Python cleanup scripts fix inconsistent dates, whitespace duplicates, and broken `#REF!` cells automatically.",
    ],
    verifiedImpact: [
      "Cut daily branch reconciliation closing time by 20% with zero compliance errors.",
      "Pinpointed a 168-day department waitlist bottleneck across 700K+ healthcare records.",
    ],
    stack: ["Excel / VBA", "Power BI (DAX)", "Power Query", "Python", "SQL"],
  },
];

export const ENGAGEMENTS: EngagementOffer[] = [
  {
    id: "excel-bi-automation",
    code: "01 / SPREADSHEET & OPS",
    timeline: "3–7 Days",
    priceAnchor: "From $50",
    title: "Excel, Power BI & Business Automation",
    idealFor: "Small businesses & ops teams tired of manual spreadsheets",
    summary:
      "Clean messy Excel/Google Sheets, automate daily reconciliations, connect email/PDF invoices to sheets, and build interactive Power BI dashboards.",
    deliverables: [
      "Automated Excel VBA / Power Query / Python cleanup scripts",
      "Executive Power BI or Google Sheets KPI dashboards",
      "Clear SOP & Loom walkthrough so your team runs it easily",
    ],
    stack: ["Excel / VBA", "Power BI", "Python", "SQL"],
    formScope: "Excel, Sheets & Business Automation",
  },
  {
    id: "guardrail-sprint",
    code: "02 / AI AGENTS & WORKFLOWS",
    timeline: "1–2 Weeks",
    priceAnchor: "From $75",
    title: "Custom AI Assistants, Bots & Workflow Agents",
    idealFor: "Teams automating customer/vendor requests safely",
    summary:
      "Build practical chatbots, document/invoice checkers, and automated email/Slack workflows with human approval gates before actions fire.",
    deliverables: [
      "Custom AI chatbot, inbox triage, or invoice-matching pipeline",
      "Built-in spend/policy checks and 1-click human approval",
      "Clean documentation & verified test cases before handover",
    ],
    stack: ["Python", "FastAPI", "OpenAI / Gemini", "n8n / Make"],
    formScope: "AI Agent Workflows, APIs & Guardrails",
  },
  {
    id: "ai-mvp-build",
    code: "03 / PRODUCT MVPS",
    timeline: "3–7 Day Sprint",
    priceAnchor: "From $120",
    title: "Interactive Product MVPs",
    idealFor: "Founders launching a testable product fast",
    summary:
      "Design and ship a clean customer-facing web app (Next.js) or mobile app (Flutter) with real AI workflows and reliable calculations.",
    deliverables: [
      "Clean web interface (Next.js) or mobile app (Flutter)",
      "Secure backend API integration with protected AI keys",
      "Testable staging build ready for user demos & investors",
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
