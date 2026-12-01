import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, ExternalLink, Layers, Target, UserCheck, X } from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';
import ProjectPreviewMockup from './ProjectPreviewMockup';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-900/15 dark:border-white/15 bg-alabaster-50 dark:bg-graphite-900 text-slate-900 dark:text-alabaster-50 shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-slate-900/10 dark:border-white/10 bg-alabaster-50/95 dark:bg-graphite-900/95 backdrop-blur-md px-5 sm:px-8 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="rounded-full bg-accent-emerald/15 px-3 py-0.5 font-mono text-xs font-medium text-accent-deep dark:text-accent-emerald">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.organization}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-alabaster-50"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-850 text-slate-700 dark:text-slate-200 hover:border-accent-emerald/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-8 space-y-8">
              <ProjectPreviewMockup project={project} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-850 p-5">
                  <div className="flex items-center gap-2 font-display text-base font-semibold mb-2">
                    <Layers className="h-4 w-4 text-accent-deep dark:text-accent-emerald" aria-hidden="true" />
                    <h4>Project Overview</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.overview}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-850 p-5">
                  <div className="flex items-center gap-2 font-display text-base font-semibold mb-2">
                    <Target className="h-4 w-4 text-accent-deep dark:text-accent-emerald" aria-hidden="true" />
                    <h4>Purpose &amp; Objectives</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.purpose}
                  </p>
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-850 px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Functionalities & Contributions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
                    Implemented Functionalities
                  </h4>
                  <ul className="space-y-2.5">
                    {project.functionalities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="h-4 w-4 mt-0.5 shrink-0 text-accent-deep dark:text-accent-emerald"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <h4>My Role &amp; Contributions</h4>
                  </div>
                  <ul className="space-y-2.5">
                    {project.roleContributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="h-4 w-4 mt-0.5 shrink-0 text-accent-deep dark:text-accent-emerald"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-900/10 dark:border-white/10">
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent-deep dark:bg-accent-emerald px-5 py-3 text-sm font-semibold text-white dark:text-graphite-950 hover:opacity-90 transition-opacity"
                  >
                    <span>View Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 font-mono text-xs font-medium text-amber-700 dark:text-amber-300">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Demo Coming Soon (Configure URL in src/data/projectsData.js)</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-900/15 dark:border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5 transition-colors"
                >
                  Close Details
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
