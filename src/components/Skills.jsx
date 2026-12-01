import { Database, GitBranch, Globe, Server, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader, StaggerGrid, StaggerItem } from './MotionPrimitives';

const CATEGORY_ICONS = {
  backend: Server,
  database: Database,
  frontend: Globe,
  tools: GitBranch,
  additional: Sparkles,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 border-t border-slate-900/10 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-heading"
          eyebrow="Technical Skills"
          title="Core stack & practical capabilities."
          description="Focused on PHP, Laravel, and MySQL backend development, complemented by responsive frontend tooling, version control, and supporting web disciplines."
        />

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group) => {
            const Icon = CATEGORY_ICONS[group.id] || Server;
            const isWide = group.id === 'additional';
            return (
              <StaggerItem
                key={group.id}
                className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <article className="group h-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/45 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-alabaster-50">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {group.description}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 dark:border-white/10 bg-alabaster-100 dark:bg-graphite-850 text-accent-deep dark:text-accent-emerald group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-900/10 dark:border-white/10 bg-alabaster-50 dark:bg-graphite-850 px-3 py-2 text-sm hover:border-accent-emerald/50 transition-colors"
                      >
                        <span className="font-medium text-slate-900 dark:text-alabaster-50">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {skill.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
