"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#why-it-breaks", label: "Approach" },
  { href: "#workbench", label: "Guardrail Workbench" },
  { href: "#systems", label: "Case Studies" },
  { href: "#engagements", label: "Engagements" },
  { href: "#track-record", label: "Track Record" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#fcfcfd]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#" className="flex items-baseline gap-2.5">
          <span className="text-base font-bold tracking-tight text-[#090d16]">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-[11px] font-medium text-slate-500 sm:inline">
            / {PROFILE.brandTitle}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-slate-600 transition-colors hover:text-[#090d16]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#scope"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#090d16] px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            Scope a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#scope"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-[#090d16] px-4 py-2.5 text-center text-xs font-semibold text-white"
            >
              Scope a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
