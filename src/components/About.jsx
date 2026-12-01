import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Database,
  Download,
  Layers,
  MapPin,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { EASE_EDITORIAL, SectionReveal } from './MotionPrimitives';

const ENGINEERING_HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Laravel MVC',
    detail: 'Structured controllers, models & routing',
  },
  {
    icon: Database,
    title: 'MySQL Design',
    detail: 'Normalized tables & query discipline',
  },
  {
    icon: ShieldCheck,
    title: 'Auth & RBAC',
    detail: 'Secure sessions & role permissions',
  },
  {
    icon: Code2,
    title: 'Clean Code',
    detail: 'Readable, maintainable architecture',
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-28 border-t border-slate-900/10 dark:border-white/10 overflow-hidden"
    >
      {/* Subtle Architectural Texture Matching Hero */}
      <div
        className="pointer-events-none absolute inset-0 bg-architect-grid opacity-25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 -left-24 h-80 w-80 rounded-full bg-accent-emerald/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT SIDE: Editorial "ABOUT ME" Typography + Developer Composition */}
          <SectionReveal className="lg:col-span-5 space-y-6">
            {/* Identity Label & Large Editorial Title */}
            <div>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-px w-6 bg-accent-emerald" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent-deep dark:text-accent-emerald font-medium">
                  LARAVEL DEVELOPER
                </span>
              </div>

              <div
                aria-hidden="true"
                className="font-display text-5xl sm:text-6xl font-bold tracking-tight leading-[0.95] text-slate-950 dark:text-alabaster-50 select-none"
              >
                ABOUT
                <span className="block text-accent-deep dark:text-accent-emerald">
                  ME.
                </span>
              </div>
            </div>

            {/* Custom Developer-Themed Visual Composition */}
            <div className="relative pt-2">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                className="group relative rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/45 transition-colors"
              >
                {/* Top Monogram & Developer Header */}
                <div className="flex items-center gap-4 pb-5 border-b border-slate-900/10 dark:border-white/10">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-graphite-900 dark:bg-graphite-850 border border-accent-emerald/35 font-display text-xl font-bold text-white shadow-sm">
                    V<span className="text-accent-emerald">G</span>
                    <span
                      className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white dark:border-graphite-900 bg-accent-emerald"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-bold text-slate-900 dark:text-alabaster-50 truncate">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="font-mono text-xs text-accent-deep dark:text-accent-emerald">
                      Junior Laravel Developer
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{PERSONAL_INFO.location}</span>
                    </p>
                  </div>
                </div>

                {/* Developer Workspace Spec Block */}
                <div className="mt-5 rounded-xl border border-slate-900/10 dark:border-white/10 bg-alabaster-50 dark:bg-graphite-950/85 p-4 font-mono text-xs space-y-2.5">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-900/10 dark:border-white/10">
                    <span className="inline-flex items-center gap-1.5 text-accent-deep dark:text-accent-emerald">
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>developer.profile</span>
                    </span>
                    <span>BCA 2021–2025</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">organization</span>
                    <span className="text-slate-900 dark:text-alabaster-50 text-right font-medium">
                      Aviratinfo – Software &amp; Services
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">primary_focus</span>
                    <span className="text-accent-deep dark:text-accent-emerald text-right font-medium">
                      Backend &amp; Database Systems
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">code_principle</span>
                    <span className="text-slate-900 dark:text-alabaster-50 text-right font-medium">
                      Clean &amp; Maintainable
                    </span>
                  </div>
                </div>

                {/* Restrained Technology Labels */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {['PHP', 'Laravel', 'MySQL', 'Git & GitHub'].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-900/10 dark:border-white/10 bg-alabaster-50 dark:bg-graphite-850 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300 group-hover:border-accent-emerald/35 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Subtle Floating Tech Pill */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:inline-flex items-center gap-2 absolute -bottom-3.5 right-4 rounded-xl border border-slate-900/15 dark:border-white/15 bg-white dark:bg-graphite-850 px-3.5 py-1.5 shadow-lg"
              >
                <span className="h-2 w-2 rounded-full bg-accent-emerald" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium text-slate-800 dark:text-alabaster-50">
                  PHP · Laravel · MySQL
                </span>
              </motion.div>
            </div>
          </SectionReveal>

          {/* RIGHT SIDE: Introduction Headline, Story & CTAs */}
          <SectionReveal delay={0.1} className="lg:col-span-7 space-y-6">
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-slate-900 dark:text-alabaster-50"
            >
              Building reliable backend systems with{' '}
              <span className="text-accent-deep dark:text-accent-emerald">
                Laravel
              </span>
              ,{' '}
              <span className="text-accent-deep dark:text-accent-emerald">
                PHP
              </span>{' '}
              &amp;{' '}
              <span className="text-accent-deep dark:text-accent-emerald">
                MySQL
              </span>
              .
            </h2>

            <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                Hello, I&apos;m{' '}
                <span className="font-semibold text-slate-900 dark:text-alabaster-50">
                  Virendra Ghoghari
                </span>
                , a{' '}
                <span className="font-medium text-accent-deep dark:text-accent-emerald">
                  Laravel Developer
                </span>{' '}
                passionate about building efficient, reliable and user-focused web
                applications.
              </p>

              <p>
                My development journey focuses on{' '}
                <span className="font-medium text-accent-deep dark:text-accent-emerald">
                  PHP
                </span>
                ,{' '}
                <span className="font-medium text-accent-deep dark:text-accent-emerald">
                  Laravel
                </span>{' '}
                and{' '}
                <span className="font-medium text-accent-deep dark:text-accent-emerald">
                  MySQL
                </span>
                , where I enjoy creating backend functionality, managing databases
                and developing practical solutions for real-world business
                requirements.
              </p>

              <p>
                Through my professional experience at{' '}
                <span className="font-semibold text-slate-900 dark:text-alabaster-50">
                  Aviratinfo – Software &amp; Services
                </span>
                , I have worked on web applications,{' '}
                <span className="font-medium text-accent-deep dark:text-accent-emerald">
                  inventory management systems
                </span>
                ,{' '}
                <span className="font-medium text-accent-deep dark:text-accent-emerald">
                  database operations
                </span>{' '}
                and application performance improvements.
              </p>

              <p>
                I continuously explore modern web technologies and focus on writing{' '}
                <span className="font-medium text-accent-deep dark:text-accent-emerald">
                  clean, maintainable code
                </span>{' '}
                while improving my development skills.
              </p>
            </div>

            {/* Compact 2x2 Engineering Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {ENGINEERING_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900/80 p-4 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/45 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="h-4 w-4 shrink-0 text-accent-deep dark:text-accent-emerald"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-alabaster-50">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Action CTAs Matching Existing Button Styles */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.resume.href}
                download={PERSONAL_INFO.resume.fileName}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-900/15 dark:border-white/15 bg-white dark:bg-graphite-900 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-alabaster-50 hover:border-accent-emerald/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
              >
                <Download
                  className="h-4 w-4 text-accent-deep dark:text-accent-emerald"
                  aria-hidden="true"
                />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-accent-deep dark:bg-accent-emerald px-5 py-2.5 text-sm font-semibold text-white dark:text-graphite-950 shadow-glow-emerald hover:opacity-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald focus-visible:ring-offset-2 dark:focus-visible:ring-offset-graphite-950"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
