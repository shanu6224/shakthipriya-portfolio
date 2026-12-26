import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Wrench,
} from 'lucide-react';
import { portfolioData, type SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  brain: BrainCircuit,
  chart: BarChart3,
  database: Database,
  layers: Layers,
  wrench: Wrench,
};

export function SkillsSection() {
  const { skillCategories } = portfolioData;

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical Skills"
          title="Core Capabilities & Tooling"
          description="Categorized technical foundations across programming, artificial intelligence, data analysis, and software development."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card glass-card-hover flex flex-col rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-2 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
