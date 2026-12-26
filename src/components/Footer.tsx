import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { personal, footer } = portfolioData;

  return (
    <footer className="border-t border-slate-800/80 bg-[#050814] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-white">
            {personal.name}
          </p>
          <p className="mt-0.5 text-sm font-medium text-blue-300">
            {personal.title}
          </p>
          <p className="mt-1 text-xs text-slate-400">{footer.tagline}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${personal.email}`}
            aria-label="Send email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          {personal.linkedinUrl && (
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
