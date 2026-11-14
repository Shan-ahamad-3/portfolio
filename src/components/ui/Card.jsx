/**
 * Precision Swiss Glass Panel Card:
 * Frosted Chrome Silver glass with 20px backdrop-blur, subtle specular highlight,
 * and rounded-2xl outer geometry following the nested radius formula.
 */
export default function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 sm:p-8 transition-all duration-200 ${
        hover ? 'hover:border-[var(--border-strong)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
