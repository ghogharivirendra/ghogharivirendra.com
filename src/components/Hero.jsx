import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Database,
  Download,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Terminal,
} from 'lucide-react';
import { HERO_CODE_TABS, PERSONAL_INFO, WHATSAPP_URL } from '../data/portfolioData';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function Hero() {
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [activeTabId, setActiveTabId] = useState(HERO_CODE_TABS[0].id);
  const [copied, setCopied] = useState(false);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % PERSONAL_INFO.animatedSubtitles.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, []);

  const activeTab = HERO_CODE_TABS.find((tab) => tab.id === activeTabId) || HERO_CODE_TABS[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[calc(100vh-1rem)] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      {/* Subtle architectural background */}
      <div className="absolute inset-0 bg-architect-grid opacity-45 pointer-events-none" aria-hidden="true" />
      <motion.div
        style={{ y: orbY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-accent-emerald/15 dark:bg-accent-emerald/12 blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Identity & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-graphite-900/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
              </span>
              <span>Junior Laravel Developer at Aviratinfo</span>
              <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-accent-deep dark:text-accent-emerald" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
            >
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-slate-950 dark:text-alabaster-50">
                {PERSONAL_INFO.uppercaseName}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-display text-xl sm:text-2xl font-semibold text-accent-deep dark:text-accent-emerald">
                  {PERSONAL_INFO.title}
                </span>
                <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">/</span>
                <div className="relative h-7 min-w-[260px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PERSONAL_INFO.animatedSubtitles[subtitleIndex]}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="block font-mono text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-7"
                    >
                      {PERSONAL_INFO.animatedSubtitles[subtitleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_EDITORIAL }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {PERSONAL_INFO.heroSummary}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-accent-deep dark:bg-accent-emerald px-5 py-3 text-sm font-semibold text-white dark:text-graphite-950 shadow-glow-emerald hover:opacity-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald focus-visible:ring-offset-2 dark:focus-visible:ring-offset-graphite-950"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PERSONAL_INFO.resume.href}
                download={PERSONAL_INFO.resume.fileName}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-900/15 dark:border-white/15 bg-white dark:bg-graphite-900 px-4 py-3 text-sm font-semibold text-slate-900 dark:text-alabaster-50 hover:border-accent-emerald/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
              >
                <Download className="h-4 w-4 text-accent-deep dark:text-accent-emerald" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-900/15 dark:border-white/15 bg-transparent px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Developer Code & Architecture Visual */}
          <motion.div
            style={{ y: visualY }}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL }}
            className="lg:col-span-6 relative"
          >
            {/* Subtle Ambient Lighting Behind Card */}
            <div
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-accent-emerald/15 via-transparent to-accent-lime/10 blur-2xl opacity-75 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative rounded-2xl border border-slate-900/15 dark:border-white/10 bg-graphite-900 text-alabaster-50 shadow-card-dark overflow-hidden">
              {/* Editor Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-graphite-950/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    laravel-backend-workbench
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label={`Copy ${activeTab.filename} snippet`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
                >
                  {copied ? (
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

              {/* File Tabs */}
              <div
                role="tablist"
                aria-label="Backend Code Examples"
                className="flex items-center gap-1 overflow-x-auto border-b border-white/10 bg-graphite-900 px-3 py-2"
              >
                {HERO_CODE_TABS.map((tab) => {
                  const isSelected = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald ${
                        isSelected
                          ? 'bg-graphite-800 text-accent-lime border border-accent-emerald/35'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      {tab.filename}
                    </button>
                  );
                })}
              </div>

              {/* Code Viewport */}
              <div className="p-4 sm:p-5 overflow-x-auto bg-graphite-900/95">
                <AnimatePresence mode="wait">
                  <motion.pre
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200"
                  >
                    <code>{activeTab.code}</code>
                  </motion.pre>
                </AnimatePresence>
              </div>

              {/* Bottom Status Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-graphite-950/90 px-4 py-2.5 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-accent-emerald">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeTab.language}
                </span>
                <span className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Database className="h-3 w-3 text-slate-400" aria-hidden="true" />
                    MySQL Relational
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3 w-3 text-slate-400" aria-hidden="true" />
                    RBAC Ready
                  </span>
                </span>
              </div>
            </div>

            {/* Subtle Floating Technology Pills */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2 absolute -bottom-4 -left-4 rounded-xl border border-slate-900/15 dark:border-white/15 bg-white dark:bg-graphite-850 px-3.5 py-2 shadow-lg"
            >
              <span className="h-2 w-2 rounded-full bg-accent-emerald" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-slate-800 dark:text-alabaster-50">
                PHP · Laravel · MySQL
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
