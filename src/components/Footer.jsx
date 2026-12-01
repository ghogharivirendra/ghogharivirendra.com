import { ArrowUp, Github, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO, WHATSAPP_URL } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-900/10 dark:border-white/10 bg-white/60 dark:bg-graphite-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-lg font-bold text-slate-900 dark:text-alabaster-50">
              {PERSONAL_INFO.name}
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-accent-deep dark:hover:text-accent-emerald transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-accent-emerald/50 transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-accent-emerald/50 transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-accent-emerald/50 transition-colors"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-900/10 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>© {year} {PERSONAL_INFO.name}. Built with React, Tailwind CSS, and Framer Motion.</p>
          <p className="font-mono">ghogharivirendra.github.io</p>
        </div>
      </div>
    </footer>
  );
}
