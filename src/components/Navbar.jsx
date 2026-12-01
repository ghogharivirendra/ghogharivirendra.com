import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-alabaster-50/85 dark:bg-graphite-950/85 backdrop-blur-md border-b border-slate-900/10 dark:border-white/10 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 rounded-lg py-1.5 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
            aria-label="Virendra Ghoghari — Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-graphite-900 dark:bg-graphite-800 border border-slate-900/15 dark:border-white/10 font-display text-sm font-bold tracking-tight text-white group-hover:border-accent-emerald/60 transition-colors">
              V<span className="text-accent-emerald">G</span>
            </span>
            <span className="hidden sm:inline-block font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-alabaster-50">
              {PERSONAL_INFO.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/70 dark:bg-graphite-900/80 border border-slate-900/10 dark:border-white/10 px-2 py-1.5 backdrop-blur-sm"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-slate-900/8 dark:bg-white/10 border border-slate-900/10 dark:border-white/10"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-graphite-900/80 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-accent-emerald/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={PERSONAL_INFO.resume.href}
              download={PERSONAL_INFO.resume.fileName}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-accent-deep dark:bg-accent-emerald px-4 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-graphite-950 hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald focus-visible:ring-offset-2 dark:focus-visible:ring-offset-graphite-950"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-graphite-900/80 text-slate-800 dark:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            className="lg:hidden overflow-hidden border-t border-slate-900/10 dark:border-white/10 bg-alabaster-50/95 dark:bg-graphite-950/95 backdrop-blur-lg"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-accent-emerald/15 text-accent-deep dark:text-accent-emerald border border-accent-emerald/30'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-2 w-2 rounded-full bg-accent-emerald" aria-hidden="true" />
                    ) : null}
                  </a>
                );
              })}
              <div className="pt-2">
                <a
                  href={PERSONAL_INFO.resume.href}
                  download={PERSONAL_INFO.resume.fileName}
                  onClick={handleNavClick}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-deep dark:bg-accent-emerald px-4 py-3 text-sm font-semibold text-white dark:text-graphite-950"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
