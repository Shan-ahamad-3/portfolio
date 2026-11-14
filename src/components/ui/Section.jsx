/**
 * Swiss Modular Section wrapper:
 * Clean, broad horizontal space (max-w-6xl) with modular coordinate tag and bold SF Pro Display header.
 * Zero verbose filler subheadings.
 */
export default function Section({
  id,
  title,
  tag,
  index,
  children,
  className = "",
  containerClassName = "max-w-6xl px-4 sm:px-6 lg:px-8 mx-auto"
}) {
  const displayTag = tag || (index ? `[ ${index} // ${title.toUpperCase()} ]` : null);

  return (
    <section id={id} className={`py-14 md:py-18 scroll-mt-20 ${className}`}>
      <div className={containerClassName}>
        {title && (
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] font-heading">
              {title}
            </h2>
            {displayTag && (
              <span className="text-xs font-mono tracking-wider text-[var(--accent-primary)] font-medium">
                {displayTag}
              </span>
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
