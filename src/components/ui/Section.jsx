/**
 * Editorial Section container wrapper with architectural section numbering & header hairlines.
 */
export default function Section({
  id,
  title,
  subtitle,
  indexLabel,
  children,
  className = "",
  containerClassName = "max-w-[1140px] px-4 sm:px-6 lg:px-8 mx-auto"
}) {
  return (
    <section id={id} className={`py-14 md:py-20 scroll-mt-24 ${className}`}>
      <div className={containerClassName}>
        {title && (
          <div className="mb-10 space-y-3">
            {indexLabel && (
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] font-bold font-mono">
                  {indexLabel}
                </span>
                <span className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
              </div>
            )}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
              <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold tracking-tight text-[var(--text-primary)] font-heading leading-tight">
                {title}
              </h2>
              {subtitle && (
                <p className="text-sm text-[var(--text-secondary)] max-w-xl font-normal leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>
            {!indexLabel && (
              <div className="h-[1px] w-full bg-[var(--border-subtle)] mt-2" />
            )}
          </div>
        )}

        <div>
          {children}
        </div>
      </div>
    </section>
  );
}
