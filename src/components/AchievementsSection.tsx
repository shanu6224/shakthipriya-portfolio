import { motion } from 'framer-motion';
import { Medal, Sparkles, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function AchievementsSection() {
  const { achievements } = portfolioData;
  const winners = achievements.filter((item) => item.category === 'winner');
  const participants = achievements.filter((item) => item.category === 'participant');

  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="achievements-heading"
          eyebrow="Achievements"
          title="Competitions, Hackathons & Symposia"
          description="Recognized awards and active technical participation across AI, safety detection, and engineering events."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Winners Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <Trophy className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <h3 className="text-base font-bold tracking-tight text-white uppercase">
                Competition Winners
              </h3>
            </div>

            <div className="space-y-4">
              {winners.map((item) => (
                <article
                  key={item.id}
                  className="glass-card glass-card-hover rounded-2xl border-amber-400/20 p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-300">
                      <Medal className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                        {item.badge}
                      </span>
                      <h4 className="mt-2 text-base font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-blue-300">
                        {item.event}
                      </p>
                      <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
                      {item.skills && item.skills.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-slate-700/80 bg-slate-900/75 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>

          {/* Participants Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-blue-300" aria-hidden="true" />
              <h3 className="text-base font-bold tracking-tight text-white uppercase">
                Hackathon &amp; Symposium Participation
              </h3>
            </div>

            <div className="space-y-4">
              {participants.map((item) => (
                <article
                  key={item.id}
                  className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-200">
                        {item.badge}
                      </span>
                      <h4 className="mt-2 text-base font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-purple-300">
                        {item.event}
                      </p>
                      <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
                      {item.skills && item.skills.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-slate-700/80 bg-slate-900/75 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
