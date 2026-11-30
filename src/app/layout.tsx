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
    default: "Sohail Sarwar — AI & Agentic Systems Engineer",
    template: "%s | Sohail Sarwar",
  },
  description:
    "Sohail Sarwar (agentic-liahos) builds rule-enforced AI agents, automated financial verification tools, and full-stack AI software with deterministic guardrails.",
  keywords: [
    "Sohail Sarwar",
    "agentic-liahos",
    "Agentic AI Engineer",
    "AI Solutions Developer",
    "LLM Integration",
    "Policy-Gated AI",
    "Sahara AI",
    "BiteOps",
    "FinSight AI",
    "MetroCast HGT-Traffic",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sohail Sarwar — AI & Agentic Systems Engineer",
    description:
      "AI systems built for real rules—not just pitch demos. Interactive demos for Sahara, BiteOps, FinSight AI, and MetroCast.",
    url: SITE_URL,
    siteName: "Sohail Sarwar — AI & Agentic Systems",
    type: "website",
    images: [
      {
        url: "/assets/sahara-architecture.jpg",
        width: 1376,
        height: 768,
        alt: "Sohail Sarwar — AI & Agentic Systems Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sohail Sarwar — AI & Agentic Systems Engineer",
    description:
      "Rule-enforced AI agents, automated verification workflows, and full-stack AI MVPs.",
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sohail Sarwar",
  alternateName: "agentic-liahos",
  jobTitle: "AI & Agentic Systems Engineer",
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
    "Agentic AI",
    "LLM Integration",
    "Deterministic Policy Guardrails",
    "FastAPI",
    "Next.js",
    "Flutter",
    "PyTorch",
    "Data Engineering",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <ScopeModalProvider>{children}</ScopeModalProvider>
      </body>
    </html>
  );
}
