/**
 * Unified neutral/warm editorial tech tag chip.
 */
export default function Chip({ label, level }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium font-mono bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
      <span>{label}</span>
      {level && (
        <span className="text-[10px] font-normal text-[var(--text-secondary)] border-l border-[var(--border-subtle)] pl-1.5">
          {level}
        </span>
      )}
    </span>
  );
}
