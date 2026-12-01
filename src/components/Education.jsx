import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';
import { SectionHeader, StaggerGrid, StaggerItem } from './MotionPrimitives';

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 sm:py-28 border-t border-slate-900/10 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="education-heading"
          eyebrow="Education"
          title="Academic foundation in computer applications."
          description="Formal academic background supporting software engineering, database management, and structured application development."
        />

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_LIST.map((edu) => (
            <StaggerItem key={edu.id}>
              <article className="h-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 sm:p-8 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/40 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/10 dark:border-white/10 bg-alabaster-100 dark:bg-graphite-850 text-accent-deep dark:text-accent-emerald">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-slate-900/10 dark:border-white/10 bg-alabaster-50 dark:bg-graphite-850 px-3 py-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                      {edu.duration}
                    </span>
                  </div>

                  <span className="font-mono text-xs uppercase tracking-widest text-accent-deep dark:text-accent-emerald">
                    {edu.level}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-alabaster-50">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>
                </div>

                <p className="mt-5 pt-4 border-t border-slate-900/10 dark:border-white/10 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {edu.focus}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
