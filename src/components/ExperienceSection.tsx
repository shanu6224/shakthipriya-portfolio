import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Calendar, Clock, Eye, X } from 'lucide-react';
import { portfolioData, type InternshipItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  const [activeInternship, setActiveInternship] = useState<InternshipItem | null>(null);
  const { internships } = portfolioData;

  useEffect(() => {
    if (!activeInternship) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveInternship(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeInternship]);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Internship Experience"
          title="Industry Training & Practical Experience"
          description="Hands-on software development internships focused on Java engineering and full-stack application delivery."
        />

        <div className="relative space-y-8 pl-6 sm:pl-8 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-gradient-to-b before:from-blue-400/60 before:via-purple-400/40 before:to-transparent sm:before:left-3">
          {internships.map((item, index) => {
            const hasCertificate = Boolean(
              item.certificateUrl && item.certificateUrl.trim().length > 0
            );

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative"
              >
                {/* Timeline marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-blue-400 bg-[#070B19] sm:-left-[26px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                </span>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white sm:text-xl">
                          {item.organization}
                        </h3>
                        <p className="text-sm text-blue-300">
                          <span className="font-medium text-slate-400">
                            {item.roleOrProjectLabel}:{' '}
                          </span>
                          <span className="font-semibold">{item.roleOrProjectValue}</span>
                        </p>
                      </div>
                    </div>

                    {item.dateLabel && (
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-400">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {item.dateLabel}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {item.description}
                  </p>

                  {(item.statusLabel || hasCertificate) && (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {item.statusLabel && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
                          <Clock className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                          {item.statusLabel}
                        </span>
                      )}

                      {hasCertificate && (
                        <button
                          type="button"
                          onClick={() => setActiveInternship(item)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-500/20 hover:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          View Certificate
                        </button>
                      )}
                    </div>
                  )}

                  {item.highlights && item.highlights.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-300"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Internship Certificate Viewer Modal */}
      <AnimatePresence>
        {activeInternship && activeInternship.certificateUrl && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="internship-cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveInternship(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1124] p-5 shadow-2xl sm:p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-blue-300">
                    {activeInternship.organization}
                  </span>
                  <h3 id="internship-cert-modal-title" className="text-lg font-bold text-white">
                    {activeInternship.roleOrProjectValue} — Certificate
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveInternship(null)}
                  aria-label="Close certificate viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {activeInternship.certificateUrl.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={encodeURI(
                    `${import.meta.env.BASE_URL}${activeInternship.certificateUrl.replace(/^\//, '')}`
                  )}
                  title={`${activeInternship.organization} Certificate`}
                  className="h-[65vh] w-full rounded-xl border border-slate-800 bg-slate-900"
                />
              ) : (
                <img
                  src={encodeURI(
                    `${import.meta.env.BASE_URL}${activeInternship.certificateUrl.replace(/^\//, '')}`
                  )}
                  alt={`${activeInternship.organization} certificate`}
                  className="max-h-[70vh] w-full rounded-xl border border-slate-800 object-contain"
                />
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
