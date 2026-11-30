import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#f7f6f2] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-stone-500 sm:flex-row sm:px-6">
        <div>
          <span className="font-semibold text-[#0b0f18]">{PROFILE.name}</span> —{" "}
          {PROFILE.studioLabel}
        </div>
        <div className="flex items-center gap-6">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0b0f18]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0b0f18]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.servicesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0b0f18]"
          >
            Services
          </a>
        </div>
      </div>
    </footer>
  );
}
