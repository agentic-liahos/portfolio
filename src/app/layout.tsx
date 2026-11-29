import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Sohail Sarwar — AI & Agentic Systems Engineer",
  description:
    "Building policy-gated AI agents, automated verification tools, and full-stack LLM software with real business guardrails.",
  openGraph: {
    title: "Sohail Sarwar — AI & Agentic Systems Engineer",
    description:
      "AI apps and agents built to follow your rules—with hard limits, human approvals, and clean audit logs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#fcfcfd] text-[#090d16] antialiased selection:bg-blue-100 selection:text-blue-950">
        {children}
      </body>
    </html>
  );
}
