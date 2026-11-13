import { useState } from 'react';
import { FiMenu, FiX, FiFileText } from 'react-icons/fi';
import ThemeToggle from './ui/ThemeToggle';
import { profile } from '../data/resume';

const navLinks = [
  { label: 'Milestones', href: '#milestones' },
  { label: 'Deliverables', href: '#projects' },
  { label: 'Foundations', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Leadership', href: '#volunteering' },
  { label: 'Pursuits', href: '#pursuits' },
];

export default function Navbar({ activeSection, theme, toggleTheme, onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <header className="sticky top-4 z-40 px-4 sm:px-6 lg:px-8 mb-6">
      <div className="max-w-[1140px] mx-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] backdrop-blur-xl px-5 sm:px-6 py-2.5 flex items-center justify-between shadow-lg transition-all duration-300">
        
        {/* Brand Text: Bricolage Grotesque with Burnt Amber period */}
        <a 
          href="#" 
          className="font-bold text-xl sm:text-2xl font-heading text-[var(--text-primary)] tracking-tight hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          ZEESHAN<span className="text-[var(--accent-primary)] font-extrabold">.</span>
        </a>

        {/* Desktop Navigation: Centered Editorial Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.label}
                href={link.href}
                className={`relative px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors whitespace-nowrap min-h-[44px] inline-flex items-center ${
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-[var(--accent-primary)] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={handleContactClick}
            type="button"
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)] transition-all cursor-pointer whitespace-nowrap min-h-[44px] inline-flex items-center shadow-xs"
          >
            Contact
          </button>

          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[#FAF3E8] transition-all whitespace-nowrap shadow-md min-h-[44px]"
            title="Download verified resume (PDF)"
          >
            <FiFileText className="w-4 h-4" />
            <span>Resume (PDF)</span>
          </a>

          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        {/* Mobile Navigation Controls */}
        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            aria-label="Toggle navigation menu"
            className="p-2.5 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center border border-[var(--border-subtle)]"
          >
            {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="max-w-[1140px] mx-auto mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] backdrop-blur-2xl px-6 py-5 space-y-3 sm:hidden shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleNavClick}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-primary)] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col gap-2">
            <button
              onClick={handleContactClick}
              type="button"
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)]"
            >
              Contact
            </button>
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noreferrer"
              onClick={handleNavClick}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--accent-primary)] text-[#FAF3E8] font-bold text-xs"
            >
              <FiFileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
