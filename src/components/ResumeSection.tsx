import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileDown, FileText, Info } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ResumeSection() {
  const { personal, about } = portfolioData;
  const resumeHref = encodeURI(
    `${import.meta.env.BASE_URL}${personal.resumePath.replace(/^\//, '')}`
  );
  const [hasResumePdf, setHasResumePdf] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch(resumeHref, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        setHasResumePdf(res.ok && contentType.toLowerCase().includes('pdf'));
      })
      .catch(() => {
        if (active) setHasResumePdf(false);
      });

    return () => {
      active = false;
    };
  }, [resumeHref]);

  return (
    <section id="resume" aria-labelledby="resume-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="resume-heading"
          eyebrow="Resume"
          title="Curriculum Vitae"
          description="Preview or download the latest PDF resume for recruitment and technical review."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="glass-card overflow-hidden rounded-2xl"
        >
          {/* Top bar with download & open controls */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 bg-slate-900/50 px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  {personal.name} — Resume
                </h3>
                <p className="font-mono text-xs text-slate-400">
                  public/{personal.resumePath}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {hasResumePdf ? (
                <>
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Open PDF
                  </a>
                  <a
                    href={resumeHref}
                    download="G_Shakthipriya_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-indigo-500"
                  >
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                </>
              ) : (
                <a
                  href={resumeHref}
                  download="G_Shakthipriya_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/15 px-4 py-2.5 text-sm font-semibold text-blue-200 transition-colors hover:bg-blue-500/25 hover:text-white"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download Resume (PDF)
                </a>
              )}
            </div>
          </div>

          {/* Preview body */}
          {hasResumePdf ? (
            <div className="bg-slate-950/60 p-4 sm:p-6">
              <iframe
                src={resumeHref}
                title={`${personal.name} Resume PDF Preview`}
                className="h-[540px] w-full rounded-xl border border-slate-800 bg-slate-900"
              />
            </div>
          ) : (
            <div className="p-6 sm:p-10">
              <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-slate-700/90 bg-slate-900/45 p-6 text-center sm:p-8">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-bold text-white">
                  Resume PDF Ready for Upload
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {personal.name} ({about.degree}, CGPA {about.cgpa})
                </p>
                <div className="mt-5 inline-flex items-start gap-2 rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-left text-xs text-slate-300">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>
                    Place your actual resume PDF at{' '}
                    <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-blue-200">
                      public/{personal.resumePath}
                    </code>{' '}
                    to automatically enable the inline document preview and direct download.
                  </span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
