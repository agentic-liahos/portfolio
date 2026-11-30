import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Sohail Sarwar — AI & Agentic Systems Engineering",
  description:
    "Rule-enforced AI agents, financial audit automation, and full-stack AI software built to hold up in production.",
  openGraph: {
    title: "Sohail Sarwar — AI & Agentic Systems Engineering",
    description:
      "AI systems built for real rules—not just demos. Guardrailed agents, precision consumer AI, and forecasting engines.",
    type: "website",
  },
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
        {children}
      </body>
    </html>
  );
}
