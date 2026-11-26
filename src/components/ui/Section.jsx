import { motion } from 'framer-motion';

/**
 * Cohesive max-w-5xl Editorial Magazine Grid Section wrapper:
 * Unified horizontal header (H2 title on left, hairline divider in middle, concise context label on right).
 */
export default function Section({
  id,
  title,
  contextLabel,
  contextMono = false,
  children,
  className = ""
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-5xl mx-auto px-6 py-12 lg:py-14 border-t border-[var(--border-subtle)] scroll-mt-24 ${className}`}
    >
      {title && (
        <div className="mb-8 lg:mb-10 flex items-center gap-4 sm:gap-6">
          <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-tight shrink-0">
            {title}
          </h2>
          <div className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
          {contextLabel && (
            <span
              className={`${
                contextMono ? 'font-mono' : 'font-sans'
              } text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)] shrink-0`}
            >
              {contextLabel}
            </span>
          )}
        </div>
      )}

      <div>{children}</div>
    </motion.section>
  );
}
