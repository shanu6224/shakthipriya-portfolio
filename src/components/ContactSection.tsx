import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ContactSection() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const hasLinkedIn = Boolean(personal.linkedinUrl && personal.linkedinUrl.trim().length > 0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const handleMailtoSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Recruiter'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${senderName.trim() || 'Visitor'}`
    );
    window.location.href = `mailto:${personal.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Get in Touch"
          description="Open to AI/ML engineering internships, entry-level roles, and collaborative technical projects."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="mt-1 block break-all text-sm font-semibold text-white transition-colors hover:text-blue-300 sm:text-base"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    GitHub
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                    {personal.githubHandle}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>

            {/* LinkedIn Card (Editable Placeholder or Live Link) */}
            {hasLinkedIn ? (
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      LinkedIn
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                      Connect on LinkedIn
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>
            ) : (
              <div className="glass-card flex items-center gap-3.5 rounded-2xl p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-400">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    LinkedIn
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-300">
                    {personal.linkedinPlaceholderText}
                  </p>
                </div>
              </div>
            )}

            {/* Location Card */}
            <div className="glass-card flex items-center gap-3.5 rounded-2xl p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Location
                </p>
                <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                  {personal.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Direct Email Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-bold text-white sm:text-xl">
              Send a Direct Email
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Compose your message below to open it directly in your default email application addressed to{' '}
              <span className="font-mono text-blue-300">{personal.email}</span>.
            </p>

            <form onSubmit={handleMailtoSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter or colleague name"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI/ML Opportunity or Collaboration"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project scope, or interview availability..."
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-all hover:from-blue-500 hover:to-indigo-500"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Compose Email
                </button>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-xs font-medium text-slate-400 underline-offset-4 hover:text-blue-300 hover:underline"
                >
                  Or open blank email directly
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
