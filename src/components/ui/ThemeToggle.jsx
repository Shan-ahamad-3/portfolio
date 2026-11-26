import { FiSun, FiMoon } from 'react-icons/fi';

/**
 * Accessible light/dark mode switch button.
 * Enforces >= 4.5:1 contrast in both Light Mode and Dark Mode.
 */
export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] focus:outline-hidden focus:ring-2 focus:ring-[var(--accent-primary)] transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
      title={`Toggle theme (currently ${theme} mode)`}
    >
      {isDark ? (
        <FiSun className="w-4 h-4 text-[#52B788]" />
      ) : (
        <FiMoon className="w-4 h-4 text-[#14532D]" />
      )}
    </button>
  );
}
