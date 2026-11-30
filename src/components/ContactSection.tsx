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
      // Static preview fallback
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section id="scope" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 rounded-3xl border border-stone-200 bg-[#f7f6f2] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
              Start an Engagement
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0b0f18] sm:text-3xl">
              Scope Your AI System or{" "}
              <span className="font-editorial font-normal italic text-blue-800">Guardrail</span>{" "}
              Audit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Tell me what workflow you&apos;re automating, where current LLM outputs feel fragile,
              and your target launch window. I reply directly within 24 hours.
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-3 text-xs font-bold text-[#0b0f18] transition hover:border-blue-500"
              >
                <span>Direct DM on LinkedIn (@agentic-liahos)</span>
                <ArrowUpRight className="h-4 w-4 text-blue-800" />
              </a>
              <a
                href={PROFILE.servicesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-3 text-xs font-bold text-[#0b0f18] transition hover:border-blue-500"
              >
                <span>LinkedIn Services Storefront</span>
                <ArrowUpRight className="h-4 w-4 text-blue-800" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-3 text-xs font-bold text-[#0b0f18] transition hover:border-blue-500"
              >
                <span>Inspect Repositories (@agentic-liahos)</span>
                <ArrowUpRight className="h-4 w-4 text-blue-800" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                <h3 className="mt-3 text-lg font-bold text-[#0b0f18]">Project Brief Received</h3>
                <p className="mt-1 max-w-md text-sm text-stone-600">
                  Thank you—I&apos;ll review your scope and follow up shortly. For urgent inquiries,
                  message me directly on{" "}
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
                    <label className="block text-xs font-semibold text-stone-700">
                      Your Name &amp; Company
                    </label>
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
                      Engagement Type
                    </label>
                    <select
                      name="scope"
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0f18] focus:border-blue-700 focus:outline-none"
                    >
                      <option>AI Guardrail &amp; Reliability Audit</option>
                      <option>End-to-End AI Web or Mobile MVP</option>
                      <option>Verification Workflows &amp; Predictive ML</option>
                      <option>Ongoing AI Technical Advisory</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Target Timeline
                    </label>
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

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Workflow &amp; Bottleneck Summary
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="What AI system or automation are you building, and what reliability or delivery challenge do you need solved?"
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0f18] focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b0f18] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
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
