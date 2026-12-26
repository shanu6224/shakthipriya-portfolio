import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="About Me"
          title="Academic Foundation & Engineering Focus"
          description="Combining computer science fundamentals with applied artificial intelligence and software development."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>

            <span className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
              Education
            </span>
            <h3 className="mt-2 text-lg font-bold leading-snug text-white sm:text-xl">
              {about.degree}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-300">
              {about.institution}
            </p>

            <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-5">
              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 text-slate-400">
                  <Calendar className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  Academic Period
                </span>
                <span className="font-mono font-medium text-slate-200">
                  {about.duration}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 text-slate-400">
                  <Award className="h-4 w-4 text-purple-400" aria-hidden="true" />
                  CGPA
                </span>
                <span className="rounded-md border border-purple-400/25 bg-purple-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-purple-200">
                  {about.cgpa}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Professional Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-2.5 text-sm font-semibold text-slate-200">
              <BookOpen className="h-4 w-4 text-blue-400" aria-hidden="true" />
              Professional Summary
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-5">
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Core Areas of Work
              </h4>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {about.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-900/50 px-3.5 py-2.5 text-xs font-medium text-slate-200 sm:text-sm"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
