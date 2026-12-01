import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO, WHATSAPP_URL } from '../data/portfolioData';
import { SectionHeader, SectionReveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email.value);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 border-t border-slate-900/10 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-heading"
          eyebrow="Contact"
          title="Let's connect on Laravel & backend opportunities."
          description="Reach out directly via WhatsApp, phone, or email for software development roles, technical discussions, or project collaborations."
        />

        {/* Direct Highlight Banner */}
        <SectionReveal className="mb-8">
          <div className="rounded-2xl border border-emerald-600/25 bg-gradient-to-br from-emerald-500/10 via-white to-white dark:from-emerald-500/10 dark:via-graphite-900 dark:to-graphite-900 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-card-light dark:shadow-card-dark">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent-deep dark:text-accent-emerald">
                Fastest Response
              </span>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-alabaster-50">
                Start a direct WhatsApp conversation
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                Opens WhatsApp with a pre-filled introduction message to {PERSONAL_INFO.phoneDisplay}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-graphite-950 hover:brightness-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.email.href}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 dark:border-white/15 bg-white dark:bg-graphite-850 px-5 py-3 text-sm font-semibold text-slate-900 dark:text-alabaster-50 hover:border-accent-emerald/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
              >
                <Mail className="h-4 w-4 text-accent-deep dark:text-accent-emerald" aria-hidden="true" />
                <span>Email Me</span>
              </a>
            </div>
          </div>
        </SectionReveal>

        {/* Contact Options Grid */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Email Card */}
          <StaggerItem>
            <div className="h-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 shadow-card-light dark:shadow-card-dark flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-alabaster-100 dark:bg-graphite-850 text-accent-deep dark:text-accent-emerald">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {PERSONAL_INFO.email.isPlaceholder ? (
                    <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300">
                      Placeholder
                    </span>
                  ) : null}
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-alabaster-50">
                  Email Me
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm break-all text-slate-600 dark:text-slate-300">
                  {PERSONAL_INFO.email.value}
                </p>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <a
                  href={PERSONAL_INFO.email.href}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-alabaster-100 dark:bg-graphite-850 px-3 py-2 text-xs font-semibold text-slate-900 dark:text-alabaster-50 hover:border-accent-emerald/50 border border-transparent transition-colors"
                >
                  <span>Compose Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/10 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent-emerald" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </StaggerItem>

          {/* Phone / Call Me Card */}
          <StaggerItem>
            <a
              href={PERSONAL_INFO.phoneHref}
              className="group h-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/50 transition-colors flex flex-col justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-alabaster-100 dark:bg-graphite-850 text-accent-deep dark:text-accent-emerald">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 group-hover:text-accent-emerald transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-alabaster-50">
                  Call Me
                </h3>
                <p className="mt-1 font-mono text-sm text-slate-600 dark:text-slate-300">
                  {PERSONAL_INFO.phoneDisplay}
                </p>
              </div>
              <span className="font-mono text-xs text-accent-deep dark:text-accent-emerald">
                Direct phone call
              </span>
            </a>
          </StaggerItem>

          {/* WhatsApp Card */}
          <StaggerItem>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/50 transition-colors flex flex-col justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 group-hover:text-accent-emerald transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-alabaster-50">
                  WhatsApp Me
                </h3>
                <p className="mt-1 font-mono text-sm text-slate-600 dark:text-slate-300">
                  {PERSONAL_INFO.phoneDisplay}
                </p>
              </div>
              <span className="font-mono text-xs text-accent-deep dark:text-accent-emerald">
                Opens chat in new tab
              </span>
            </a>
          </StaggerItem>

          {/* Location Card */}
          <StaggerItem>
            <div className="h-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 shadow-card-light dark:shadow-card-dark flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-alabaster-100 dark:bg-graphite-850 text-accent-deep dark:text-accent-emerald">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-alabaster-50">
                  Location
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {PERSONAL_INFO.location}
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Available for Surat &amp; remote teams
              </span>
            </div>
          </StaggerItem>

          {/* GitHub Card */}
          <StaggerItem>
            <a
              href={PERSONAL_INFO.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/50 transition-colors flex flex-col justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-alabaster-100 dark:bg-graphite-850 text-accent-deep dark:text-accent-emerald">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 group-hover:text-accent-emerald transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-alabaster-50">
                  GitHub
                </h3>
                <p className="mt-1 font-mono text-sm text-slate-600 dark:text-slate-300">
                  {PERSONAL_INFO.github.label}
                </p>
              </div>
              <span className="font-mono text-xs text-accent-deep dark:text-accent-emerald">
                View GitHub profile
              </span>
            </a>
          </StaggerItem>

          {/* LinkedIn Card */}
          <StaggerItem>
            <a
              href={PERSONAL_INFO.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group h-full rounded-2xl p-6 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/50 transition-colors flex flex-col justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald ${PERSONAL_INFO.linkedin.isPlaceholder
                ? 'border border-dashed border-slate-900/20 dark:border-white/15 bg-white/80 dark:bg-graphite-900/80'
                : 'border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900'
                }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-alabaster-100 dark:bg-graphite-850 ${PERSONAL_INFO.linkedin.isPlaceholder
                      ? 'text-slate-500 dark:text-slate-400 group-hover:text-accent-emerald transition-colors'
                      : 'text-accent-deep dark:text-accent-emerald'
                      }`}
                  >
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex items-center gap-2">
                    {PERSONAL_INFO.linkedin.isPlaceholder ? (
                      <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300">
                        Placeholder
                      </span>
                    ) : null}
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 group-hover:text-accent-emerald transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-alabaster-50">
                  LinkedIn
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {PERSONAL_INFO.linkedin.label}
                </p>
              </div>
              <span
                className={`font-mono ${PERSONAL_INFO.linkedin.isPlaceholder
                  ? 'text-[11px] text-slate-500 dark:text-slate-400'
                  : 'text-xs text-accent-deep dark:text-accent-emerald'
                  }`}
              >
                {PERSONAL_INFO.linkedin.isPlaceholder
                  ? PERSONAL_INFO.linkedin.note
                  : 'View LinkedIn profile'}
              </span>
            </a>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}
