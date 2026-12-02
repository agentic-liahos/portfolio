import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ScopeModalProvider } from "@/components/ScopeModalContext";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://agentic-liahos.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sohail Sarwar — Excel, Ops & AI Automation",
    template: "%s | Sohail Sarwar",
  },
  description:
    "Sohail Sarwar (agentic-liahos) automates messy Excel workbooks, Power BI reporting, invoice audits, and reliable AI workflows—shipping testable prototypes in days.",
  keywords: [
    "Sohail Sarwar",
    "agentic-liahos",
    "Excel Automation",
    "Power BI Dashboards",
    "Invoice Audit AI",
    "Business Ops Automation",
    "FinSight AI",
    "OpsFlow",
    "Sahara AI",
    "BiteOps",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sohail Sarwar — Excel, Ops & AI Automation",
    description:
      "Automate messy spreadsheets, invoices & daily ops. Testable live prototypes in 3–7 days with 20% faster daily close.",
    url: SITE_URL,
    siteName: "Sohail Sarwar — Excel, Ops & AI Automation",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sohail Sarwar — Automate messy spreadsheets, invoices & daily ops (20% faster daily close)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sohail Sarwar — Excel, Ops & AI Automation",
    description:
      "Automate messy spreadsheets, invoices & daily ops. Testable live prototypes in 3–7 days.",
    images: [
      {
        url: "/assets/og-image.jpg",
        alt: "Sohail Sarwar — Automate messy spreadsheets, invoices & daily ops (20% faster daily close)",
      },
    ],
  },
};

const SCHEMA_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Person", "ProfessionalService"],
      name: "Sohail Sarwar",
      alternateName: "agentic-liahos",
      jobTitle: "Business Automation & AI Systems Engineer",
      url: SITE_URL,
      image: `${SITE_URL}/assets/sohail-headshot.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressCountry: "PK",
      },
      sameAs: [
        "https://www.linkedin.com/in/agentic-liahos/",
        "https://github.com/agentic-liahos",
        "https://www.linkedin.com/services/page/28046634203b957a0a/",
      ],
      knowsAbout: [
        "Excel VBA & Power Query Automation",
        "Power BI Dashboards",
        "Invoice & PO Audit Workflows",
        "AI Agents & Human Approval Gates",
        "Python & FastAPI",
        "Next.js",
        "Flutter",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Automation & AI Services",
        itemListElement: [
          {
            "@type": "Offer",
            price: "50",
            priceCurrency: "USD",
            itemOffered: {
              "@type": "Service",
              name: "Excel, Power BI & Business Automation",
              description:
                "Clean messy Excel/Google Sheets, automate daily reconciliations, connect email/PDF invoices to sheets, and build interactive Power BI dashboards.",
            },
          },
          {
            "@type": "Offer",
            price: "75",
            priceCurrency: "USD",
            itemOffered: {
              "@type": "Service",
              name: "Custom AI Assistants, Bots & Workflow Agents",
              description:
                "Build practical chatbots, document/invoice checkers, and automated email/Slack workflows with human approval gates before actions fire.",
            },
          },
          {
            "@type": "Offer",
            price: "120",
            priceCurrency: "USD",
            itemOffered: {
              "@type": "Service",
              name: "Interactive Product MVPs",
              description:
                "Design and ship a clean customer-facing web app (Next.js) or mobile app (Flutter) with real AI workflows and reliable calculations.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How fast can you deliver a working AI or Excel MVP?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Focused automation scripts, Power BI / Excel cleanup tools, and single-workflow AI prototypes typically ship in 3 to 7 days. Policy-gated multi-agent apps or full-stack MVPs ship as testable milestones within 2 to 4 weeks.",
          },
        },
        {
          "@type": "Question",
          name: "How do you stop AI agents from hallucinating or making unsafe decisions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "I keep LLMs strictly in the extraction and reasoning layer while hard business rules—spending caps, allowlists, price-variance tolerances, and human-in-the-loop approvals—run inside deterministic validation code before any external action fires.",
          },
        },
        {
          "@type": "Question",
          name: "Can you automate messy Excel workbooks or Power BI without building a web app?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Many small business engagements focus directly on Excel VBA macros, Power Query pipelines, SQL cleanup, and Power BI (DAX) KPI dashboards so your team keeps using the tools you already own.",
          },
        },
        {
          "@type": "Question",
          name: "How do we get started on a project?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Test any of the 5 live MVPs above first, then submit a quick brief using 'Scope a Project' (or the form below). I reply with a concrete architecture sketch, timeline, and fixed milestone estimate.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#f7f6f2] text-[#0b0f18] antialiased selection:bg-[#0b0f18] selection:text-[#f7f6f2]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_JSON_LD) }}
        />
        <ScopeModalProvider>{children}</ScopeModalProvider>
      </body>
    </html>
  );
}
