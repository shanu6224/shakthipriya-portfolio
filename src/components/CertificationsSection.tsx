import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Clock, Eye, X } from 'lucide-react';
import { portfolioData, type CertificationItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const { certifications } = portfolioData;

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeCert]);

  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="certifications-heading"
          eyebrow="Certifications"
          title="Verified Technical Learning & Credentials"
          description="Structured coursework and certified training across software engineering, data science, artificial intelligence, cybersecurity, and IoT."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => {
            const hasFile = Boolean(cert.certificateUrl && cert.certificateUrl.trim().length > 0);
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="glass-card glass-card-hover flex flex-col rounded-2xl p-6"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <span className="rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-200">
                      {cert.issuer}
                    </span>
                    {cert.duration && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        <Clock className="h-3 w-3 text-slate-400" aria-hidden="true" />
                        {cert.duration}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold leading-snug text-white">
                  {cert.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                  {cert.description}
                </p>

                {hasFile && (
                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-500/20 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      View Certificate
                    </button>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Optional Certificate Viewer Modal */}
      <AnimatePresence>
        {activeCert && activeCert.certificateUrl && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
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
                    {activeCert.issuer}
                  </span>
                  <h3 id="cert-modal-title" className="text-lg font-bold text-white">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {activeCert.certificateUrl.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={`${import.meta.env.BASE_URL}${activeCert.certificateUrl.replace(/^\//, '')}`}
                  title={activeCert.title}
                  className="h-[65vh] w-full rounded-xl border border-slate-800 bg-slate-900"
                />
              ) : (
                <img
                  src={`${import.meta.env.BASE_URL}${activeCert.certificateUrl.replace(/^\//, '')}`}
                  alt={`${activeCert.title} certificate`}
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
