"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export const SCOPE_OPTIONS = [
  "Excel, Sheets & Business Automation",
  "AI Agent Workflows, APIs & Guardrails",
  "AI Web or Mobile MVP (Next.js / Flutter)",
  "Document / Invoice & Data Pipelines",
  "Power BI & Executive Dashboards",
  "Other / Custom Request",
] as const;

interface Props {
  defaultScope?: string;
  compact?: boolean;
}

export function ProjectBriefForm({ defaultScope, compact = false }: Props) {
  const [selectedScope, setSelectedScope] = useState<string>(
    defaultScope && SCOPE_OPTIONS.includes(defaultScope as (typeof SCOPE_OPTIONS)[number])
      ? defaultScope
      : SCOPE_OPTIONS[0]
  );
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const encoded = new URLSearchParams();
      formData.forEach((value, key) => {
        encoded.append(key, String(value));
      });
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });
    } catch {
      // Static local preview fallback
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-emerald-600" />
        <h3 className="mt-3 text-lg font-bold text-[#0b0f18]">Project Brief Received</h3>
        <p className="mt-1 max-w-md text-sm text-stone-600">
          Thank you—I&apos;ll review your scope and follow up within 24 hours. For urgent requests,
          DM me on{" "}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-800 underline"
          >
            LinkedIn
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
        >
          Submit another brief
        </button>
      </div>
    );
  }

  return (
    <form
      name="client-inquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <input type="hidden" name="form-name" value="client-inquiry" />
      <p className="hidden">
        <label>
          Leave blank: <input name="bot-field" />
        </label>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-stone-700">Your Name &amp; Company</label>
          <input
            required
            name="name"
            type="text"
            placeholder="Alex — Acme Labs"
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0f18] focus:border-blue-700 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-700">
            Work Email or LinkedIn URL
          </label>
          <input
            required
            name="contact"
            type="text"
            placeholder="alex@acmelabs.io"
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0f18] focus:border-blue-700 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-stone-700">
            What Do You Need Built or Automated?
          </label>
          <select
            name="scope"
            value={selectedScope}
            onChange={(e) => setSelectedScope(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0f18] focus:border-blue-700 focus:outline-none"
          >
            {SCOPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-700">Target Timeline</label>
          <select
            name="timeline"
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0f18] focus:border-blue-700 focus:outline-none"
          >
            <option>Immediate (This / Next Week)</option>
            <option>Within 30 Days</option>
            <option>Exploring Scope &amp; Feasibility</option>
          </select>
        </div>
      </div>

      {selectedScope === "Other / Custom Request" ? (
        <div>
          <label className="block text-xs font-semibold text-stone-700">
            Specify Your Custom Project / Request
          </label>
          <input
            required
            name="custom_scope"
            type="text"
            placeholder="e.g., Connect Gmail invoices to Google Sheets, or custom Python scraper"
            className="mt-1.5 w-full rounded-xl border border-blue-400 bg-white px-3.5 py-2.5 text-sm text-[#0b0f18] focus:border-blue-700 focus:outline-none"
          />
        </div>
      ) : (
        <input type="hidden" name="custom_scope" value="" />
      )}

      <div>
        <label className="block text-xs font-semibold text-stone-700">
          Describe Your Workflow, Idea, or Bottleneck
        </label>
        <textarea
          required
          name="message"
          rows={compact ? 3 : 4}
          placeholder="Tell me what manual work, spreadsheet, API, or AI product you want to build or automate—any budget or rough goal helps."
          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0f18] focus:border-blue-700 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b0f18] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Submitting Brief..." : "Send Project Inquiry"}
      </button>
    </form>
  );
}
