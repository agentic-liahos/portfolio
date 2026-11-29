"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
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

  return (
    <section id="scope" className="bg-[#fcfcfd] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700">
              Start an Engagement
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#090d16] sm:text-3xl">
              Scope Your AI System or Guardrail Audit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Tell me what workflow you&apos;re automating, where current LLM outputs feel fragile,
              and your target launch window. I reply directly within 24 hours.
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#fcfcfd] px-4 py-3 text-xs font-bold text-[#090d16] transition hover:border-blue-400"
              >
                <span>Direct DM on LinkedIn (@agentic-liahos)</span>
                <ArrowUpRight className="h-4 w-4 text-blue-700" />
              </a>
              <a
                href={PROFILE.servicesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#fcfcfd] px-4 py-3 text-xs font-bold text-[#090d16] transition hover:border-blue-400"
              >
                <span>LinkedIn Services Storefront</span>
                <ArrowUpRight className="h-4 w-4 text-blue-700" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#fcfcfd] px-4 py-3 text-xs font-bold text-[#090d16] transition hover:border-blue-400"
              >
                <span>Inspect Repositories (@agentic-liahos)</span>
                <ArrowUpRight className="h-4 w-4 text-blue-700" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#fcfcfd] p-6 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                <h3 className="mt-3 text-lg font-bold text-[#090d16]">Project Brief Received</h3>
                <p className="mt-1 max-w-md text-sm text-slate-600">
                  Thank you—I&apos;ll review your scope and follow up shortly. For urgent inquiries,
                  message me directly on{" "}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 underline"
                  >
                    LinkedIn
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Submit another brief
                </button>
              </div>
            ) : (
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
                    <label className="block text-xs font-semibold text-slate-700">
                      Your Name &amp; Company
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="Alex — Acme Labs"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#090d16] focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Work Email or LinkedIn URL
                    </label>
                    <input
                      required
                      name="contact"
                      type="text"
                      placeholder="alex@acmelabs.io"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#090d16] focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Engagement Type
                    </label>
                    <select
                      name="scope"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#090d16] focus:border-blue-600 focus:outline-none"
                    >
                      <option>AI Architecture &amp; Guardrail Audit</option>
                      <option>End-to-End AI Product MVP (2–4 Wks)</option>
                      <option>Custom ML / Verification Pipeline</option>
                      <option>Ongoing AI Technical Advisory</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Target Timeline
                    </label>
                    <select
                      name="timeline"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#090d16] focus:border-blue-600 focus:outline-none"
                    >
                      <option>Immediate (This / Next Week)</option>
                      <option>Within 30 Days</option>
                      <option>Exploring Scope &amp; Feasibility</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Workflow &amp; Bottleneck Summary
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="What AI system or automation are you building, and what reliability or delivery challenge do you need solved?"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#090d16] focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#090d16] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Submitting Brief..." : "Submit Project Brief"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
