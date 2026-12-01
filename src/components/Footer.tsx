import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-[#0b0f18] py-10 text-stone-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 pb-6 text-xs sm:flex-row sm:px-6 sm:pb-0">
        <div>
          <span className="font-semibold text-white">{PROFILE.name}</span> —{" "}
          {PROFILE.studioLabel}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:pr-12">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            GitHub
          </a>
          <a
            href={PROFILE.servicesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            Services
          </a>
        </div>
      </div>
    </footer>
  );
}
