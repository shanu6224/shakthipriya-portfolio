import { motion } from 'framer-motion';
import { ArrowDownRight, FileDown, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { NeuralVisual } from './NeuralVisual';

export function HeroSection() {
  const { personal, hero } = portfolioData;
  const resumeHref = encodeURI(
    `${import.meta.env.BASE_URL}${personal.resumePath.replace(/^\//, '')}`
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgba(59,130,246,0.18),rgba(139,92,246,0.08)_45%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 opacity-45 [mask-image:linear-gradient(to_bottom,white,transparent_85%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Narrative & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Prominent Name & Title */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-200">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                {personal.title}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {personal.location}
              </span>
            </div>

            <p className="text-lg font-semibold tracking-tight text-blue-300 sm:text-xl">
              {personal.name}
            </p>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              {hero.heading}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.introduction}
            </p>

            {/* Target Role Pills */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              aria-label="Target engineering roles"
            >
              {personal.targetRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-300"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Functional Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-900/40"
              >
                {hero.primaryCta}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={resumeHref}
                download="G_Shakthipriya_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-blue-400/50 hover:bg-slate-800"
              >
                <FileDown className="h-4 w-4 text-blue-400" aria-hidden="true" />
                {hero.secondaryCta}
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-400/25 bg-purple-500/10 px-5 py-3 text-sm font-semibold text-purple-200 transition-colors hover:border-purple-400/50 hover:bg-purple-500/20"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {hero.tertiaryCta}
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {personal.linkedinUrl && (
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  LinkedIn
                </a>
              )}
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Right Column: Subtle Animated AI Computational Visual */}
          <div className="lg:col-span-5">
            <NeuralVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
