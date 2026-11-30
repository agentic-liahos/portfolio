"use client";

import { ArrowUpRight } from "lucide-react";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="scope" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 rounded-3xl border border-stone-200 bg-[#f7f6f2] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
              Start an Engagement
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0b0f18] sm:text-3xl">
              Tell Me What You Want to{" "}
              <span className="font-editorial font-normal italic text-blue-800">Automate</span>{" "}
              or Build
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Whether it&apos;s replacing manual Excel sheets, wiring an AI workflow with strict
              approvals, or launching an MVP—tell me your bottleneck and I&apos;ll reply within 24
              hours.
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
            <ProjectBriefForm />
          </div>
        </div>
      </div>
    </section>
  );
}
