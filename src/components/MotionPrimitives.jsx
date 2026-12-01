import { motion } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export function SectionReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ eyebrow, title, description, id }) {
  return (
    <SectionReveal className="max-w-2xl mb-12 md:mb-16">
      <div className="inline-flex items-center gap-2.5 mb-3">
        <span className="h-px w-6 bg-accent-emerald" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-deep dark:text-accent-emerald font-medium">
          {eyebrow}
        </span>
      </div>
      <h2
        id={id}
        className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-alabaster-50"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>
      ) : null}
    </SectionReveal>
  );
}

export function StaggerGrid({ children, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.07,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE_EDITORIAL },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
