import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0B1124] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/80 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectVisual project={project} className="h-48 sm:h-56" />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-0.5 text-xs font-medium text-blue-300">
                  {project.status}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {project.name}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-xl font-bold text-white sm:text-2xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.overview}
              </p>

              {project.objective && (
                <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
                  <h4 className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
                    Objective
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {project.objective}
                  </p>
                </div>
              )}

              {project.editableNote && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5 text-xs text-slate-300">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>{project.editableNote}</span>
                </div>
              )}

              {project.features.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Key Features
                  </h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Technologies
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-blue-400/50 hover:text-white"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub Repository
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
