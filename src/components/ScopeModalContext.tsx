"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";
import { PROFILE } from "@/data/portfolio";

interface ScopeModalContextValue {
  openScopeModal: (defaultScope?: string) => void;
}

const ScopeModalContext = createContext<ScopeModalContextValue>({
  openScopeModal: () => {},
});

export function useScopeModal() {
  return useContext(ScopeModalContext);
}

export function ScopeModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [defaultScope, setDefaultScope] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openScopeModal = (scope?: string) => {
    setDefaultScope(scope);
    setOpen(true);
  };

  return (
    <ScopeModalContext.Provider value={{ openScopeModal }}>
      {children}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-scope-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0f18]/65 p-4 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-stone-200 bg-[#f7f6f2] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-800">
                  Direct Advisory • 24h Response
                </p>
                <h2 id="quick-scope-title" className="mt-1 text-xl font-bold text-[#0b0f18]">
                  Tell Me What You Want to Automate or Build
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-stone-300 bg-white p-2 text-stone-600 hover:bg-stone-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-stone-200 bg-white p-5">
              <ProjectBriefForm defaultScope={defaultScope} compact />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
              <span>Prefer direct chat?</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-800 hover:underline"
              >
                Message on LinkedIn (@agentic-liahos)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </ScopeModalContext.Provider>
  );
}
