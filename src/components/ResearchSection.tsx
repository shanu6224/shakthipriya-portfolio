import { motion } from 'framer-motion';
import { BookMarked, Calendar, FileText, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ResearchSection() {
  const { research } = portfolioData;

  return (
    <section id="research" aria-labelledby="research-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="research-heading"
          eyebrow="Research & Conferences"
          title="Conference Presentations & Research Contributions"
          description="Academic research presentations in applied artificial intelligence, vehicle safety, and scam surveillance systems."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {research.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-xs font-semibold text-purple-200">
                    {item.acronym}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    {item.date}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-white sm:text-xl">
                  {item.conferenceTitle}
                </h3>

                {item.venue && (
                  <p className="mt-2.5 inline-flex items-start gap-2 text-sm text-slate-400">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                    <span>{item.venue}</span>
                  </p>
                )}
              </div>

              <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.contributionLabel}
                </div>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-100">
                  {item.contributionTitle}
                </p>

                {item.isbn && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300">
                    <BookMarked className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                    ISBN: {item.isbn}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
