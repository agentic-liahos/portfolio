"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useScopeModal } from "@/components/ScopeModalContext";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/#systems", label: "Selected Work" },
  { href: "/work", label: "Interactive Demo Lab" },
  { href: "/#engagements", label: "Engagements" },
  { href: "/#track-record", label: "Background" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { openScopeModal } = useScopeModal();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#f7f6f2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2.5">
          <span className="text-base font-bold tracking-tight text-[#0b0f18]">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-[11px] font-medium text-stone-500 sm:inline">
            / {PROFILE.studioLabel}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-stone-600 transition-colors hover:text-[#0b0f18]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => openScopeModal()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0f18] px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
          >
            Scope a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white p-2 text-stone-700 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-[#f7f6f2] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium text-stone-700 hover:bg-white"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openScopeModal();
              }}
              className="mt-2 rounded-full bg-[#0b0f18] px-4 py-2.5 text-center text-xs font-semibold text-white"
            >
              Scope a Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
