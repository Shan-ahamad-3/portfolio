/**
 * Editorial Architectural Surface Card:
 * 30% bg-surface, fine border-subtle, backdrop-blur-xl, and rounded-2xl geometry.
 */
export default function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
        hover ? 'hover:border-[var(--border-strong)] hover:-translate-y-0.5' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
