import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Eye,
  ExternalLink,
} from 'lucide-react';
import { PROJECTS_LIST, PROJECTS_SECTION_META } from '../data/projectsData';
import { EASE_EDITORIAL, SectionHeader } from './MotionPrimitives';
import ProjectDetailModal from './ProjectDetailModal';
import ProjectPreviewMockup from './ProjectPreviewMockup';

const CATEGORY_FILTERS = [
  'All Projects',
  'E-commerce Website',
  'Business Management System',
  'Shopify E-commerce Website',
];

const THEME_SHELLS = {
  luxury:
    'border-[#D4AF37]/30 bg-gradient-to-br from-[#13110E] via-white/95 to-white dark:from-[#16130F] dark:via-graphite-900 dark:to-graphite-900',
  enterprise:
    'border-[#C9A24D]/25 bg-white dark:bg-graphite-900',
  editorial:
    'border-stone-300/70 dark:border-white/15 bg-white dark:bg-graphite-900',
};

const CATEGORY_BADGES = {
  luxury: 'bg-[#D4AF37]/15 text-[#9A7524] dark:text-[#E7C873] border border-[#D4AF37]/35',
  enterprise: 'bg-accent-emerald/15 text-accent-deep dark:text-accent-emerald border border-accent-emerald/30',
  editorial: 'bg-stone-200/80 dark:bg-white/10 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-white/15',
};

export default function FeaturedProject() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [activeProject, setActiveProject] = useState(null);

  const visibleProjects =
    selectedCategory === 'All Projects'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28 border-t border-slate-900/10 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-14">
          <div className="max-w-2xl">
            <SectionHeader
              id="projects-heading"
              eyebrow={PROJECTS_SECTION_META.eyebrow}
              title={PROJECTS_SECTION_META.title}
              description={PROJECTS_SECTION_META.description}
            />
          </div>

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 lg:mb-16"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-2 font-mono text-xs transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald ${
                    isSelected
                      ? 'bg-accent-deep dark:bg-accent-emerald text-white dark:text-graphite-950 font-semibold shadow-sm'
                      : 'border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 text-slate-700 dark:text-slate-300 hover:border-accent-emerald/50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-Project Showcase Grid */}
        <motion.div layout className="space-y-10">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const isReversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  className={`group rounded-3xl border overflow-hidden shadow-card-light dark:shadow-card-dark transition-colors hover:border-accent-emerald/50 ${
                    THEME_SHELLS[project.themeVariant] || THEME_SHELLS.enterprise
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Large Visual Preview Column */}
                    <div
                      className={`lg:col-span-7 p-5 sm:p-7 lg:p-8 bg-alabaster-100/80 dark:bg-graphite-950/75 flex flex-col justify-center ${
                        isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                      } border-b lg:border-b-0 border-slate-900/10 dark:border-white/10`}
                    >
                      <div className="transition-transform duration-500 group-hover:scale-[1.01]">
                        <ProjectPreviewMockup project={project} />
                      </div>
                    </div>

                    {/* Details & Actions Column */}
                    <div
                      className={`lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white/95 dark:bg-graphite-900 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                              CATEGORY_BADGES[project.themeVariant]
                            }`}
                          >
                            {project.category}
                          </span>
                          <span className="font-mono text-xs text-slate-400">
                            0{index + 1}
                          </span>
                        </div>

                        <div>
                          <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{project.organization}</span>
                          </div>
                          <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-alabaster-50">
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {project.overview}
                          </p>
                        </div>

                        {/* Top Highlights */}
                        <ul className="space-y-2 pt-1">
                          {project.functionalities.slice(0, 4).map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                            >
                              <CheckCircle2
                                className="h-4 w-4 mt-0.5 shrink-0 text-accent-deep dark:text-accent-emerald"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech Badges */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-900/10 dark:border-white/10 bg-alabaster-50 dark:bg-graphite-850 px-2.5 py-1 font-mono text-[11px] text-slate-800 dark:text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Project Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-900/10 dark:border-white/10">
                        {project.liveDemoUrl ? (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-accent-deep dark:bg-accent-emerald px-4 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-graphite-950 hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
                          >
                            <span>View Live Demo</span>
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            title="Add liveDemoUrl in src/data/projectsData.js when deployed"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 font-mono text-xs font-medium text-amber-700 dark:text-amber-300"
                          >
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Demo Coming Soon</span>
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 dark:border-white/15 bg-white dark:bg-graphite-850 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 dark:text-alabaster-50 hover:border-accent-emerald/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
                        >
                          <Eye className="h-4 w-4 text-accent-deep dark:text-accent-emerald" aria-hidden="true" />
                          <span>View Project Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
