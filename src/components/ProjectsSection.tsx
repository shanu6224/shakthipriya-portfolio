import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Info } from 'lucide-react';
import { portfolioData, type ProjectItem, type ProjectStatus } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ProjectVisual } from './ProjectVisual';
import { ProjectModal } from './ProjectModal';

const STATUS_BADGE_CLASSES: Record<ProjectStatus, string> = {
  'Deployed PWA': 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  Completed: 'border-blue-400/30 bg-blue-500/10 text-blue-300',
  'In Development': 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  Ongoing: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  Prototype: 'border-purple-400/30 bg-purple-500/10 text-purple-300',
  'Research & Prototype': 'border-purple-400/30 bg-purple-500/10 text-purple-300',
  'Editable Placeholder': 'border-slate-500/40 bg-slate-800/70 text-slate-300',
};

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { projects } = portfolioData;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="projects-heading"
          eyebrow="Featured Projects"
          title="Applied AI, IoT & Full-Stack Engineering"
          description="Selected academic, internship, and independent projects across environmental AI, vehicle safety, full-stack software, and emerging concepts."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group glass-card glass-card-hover flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative">
                <ProjectVisual project={project} className="h-44" />
                <span
                  className={`absolute top-3.5 right-3.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md ${
                    STATUS_BADGE_CLASSES[project.status]
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-xs font-medium text-blue-300">
                  {project.name}
                </span>

                <h3 className="mt-1.5 text-lg font-bold leading-snug text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {project.objective && (
                  <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-900/55 p-3">
                    <span className="block text-[11px] font-semibold tracking-wider text-blue-300 uppercase">
                      Objective
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {project.objective}
                    </p>
                  </div>
                )}

                {/* Key Features Preview */}
                {project.features.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-400">
                    {project.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.editableNote && (
                  <p className="mt-4 flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-900/60 p-2.5 text-xs text-slate-400">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>{project.editableNote}</span>
                  </p>
                )}

                {/* Technology Tags */}
                {project.technologies.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-700/80 bg-slate-900/75 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Actions (unavailable links hidden automatically) */}
                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500/15 px-3.5 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-500/25 hover:text-white"
                  >
                    View Project Details
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live demo`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-purple-400/40 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
