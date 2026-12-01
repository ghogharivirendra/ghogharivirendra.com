import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { SectionHeader, StaggerGrid, StaggerItem } from './MotionPrimitives';

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-28 border-t border-slate-900/10 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          eyebrow="Experience"
          title="Practical Laravel & backend engineering journey."
          description="Progression from intensive PHP, Laravel, and DBMS training into production Laravel application development and team collaboration."
        />

        <StaggerGrid className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-px before:bg-slate-900/15 dark:before:bg-white/10">
          {EXPERIENCE_LIST.map((exp, index) => (
            <StaggerItem key={exp.id} className="relative">
              {/* Timeline Indicator Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[22px] sm:-left-[34px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                  index === 0
                    ? 'border-accent-emerald bg-graphite-950 shadow-glow-emerald'
                    : 'border-slate-400 dark:border-slate-600 bg-alabaster-50 dark:bg-graphite-900'
                }`}
              >
                {index === 0 ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
                ) : null}
              </span>

              <article className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-graphite-900 p-6 sm:p-8 shadow-card-light dark:shadow-card-dark hover:border-accent-emerald/40 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-5 border-b border-slate-900/10 dark:border-white/10">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-deep dark:text-accent-emerald mb-1.5">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{exp.status}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-alabaster-50">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
                      {exp.company}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start md:self-center rounded-lg border border-slate-900/10 dark:border-white/10 bg-alabaster-50 dark:bg-graphite-850 px-3.5 py-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-accent-deep dark:text-accent-emerald" aria-hidden="true" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="h-4 w-4 mt-1 shrink-0 text-accent-deep dark:text-accent-emerald"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
