import { useState } from 'react';
import { FiMenu, FiX, FiFileText } from 'react-icons/fi';
import ThemeToggle from './ui/ThemeToggle';
import { profile } from '../data/resume';

const navLinks = [
  { label: 'MILESTONES', href: '#milestones' },
  { label: 'DELIVERABLES', href: '#projects' },
  { label: 'FOUNDATIONS', href: '#skills' },
  { label: 'CREDENTIALS', href: '#certifications' },
  { label: 'LEADERSHIP', href: '#volunteering' },
  { label: 'PURSUITS', href: '#pursuits' },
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
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 backdrop-blur-2xl transition-colors">
      <div className="max-w-[1140px] mx-auto flex items-center justify-between h-16 px-4 sm:px-6">
        
        {/* Left: ZEESHAN. with Glacial Ice Blue period and // ARCHITECT tag */}
        <a 
          href="#" 
          className="flex items-center gap-2 group whitespace-nowrap"
        >
          <span className="font-bold text-lg sm:text-xl font-heading text-[var(--text-primary)] tracking-tight">
            ZEESHAN<span className="text-[var(--accent-primary)] font-extrabold">.</span>
          </span>
          <span className="hidden sm:inline text-[11px] font-mono tracking-widest text-[var(--text-secondary)] opacity-70 group-hover:opacity-100 transition-opacity">
            // ARCHITECT
          </span>
        </a>

        {/* Center: Apple/Swiss Segmented Glass Navigation Bar */}
        <nav 
          className="hidden lg:flex items-center p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.label}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] font-bold shadow-xs border border-[var(--border-subtle)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]/50'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Contact Trigger */}
          <button
            onClick={handleContactClick}
            type="button"
            className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer whitespace-nowrap"
          >
            CONTACT
          </button>

          {/* Crisp Resume (PDF) Glass Button */}
          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-bold border border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[#050707] transition-all whitespace-nowrap shadow-xs"
            title="Download verified resume (PDF)"
          >
            <FiFileText className="w-3.5 h-3.5" />
            <span>RESUME (PDF)</span>
          </a>

          {/* Theme Toggle (44x44px minimum touch target) */}
          <div className="min-h-[44px] min-w-[44px] flex items-center justify-center">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
        </div>

        {/* Mobile Navigation Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="min-h-[44px] min-w-[44px] flex items-center justify-center">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            aria-label="Toggle navigation menu"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
          >
            {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleNavClick}
              className="block px-3 py-2.5 rounded-md text-xs font-mono tracking-wider text-[var(--text-secondary)] hover:bg-[var(--accent-muted)] hover:text-[var(--accent-primary)] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2.5">
            <button
              onClick={handleContactClick}
              type="button"
              className="w-full min-h-[44px] py-2.5 rounded-lg text-xs font-mono font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] text-center"
            >
              CONTACT
            </button>
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noreferrer"
              onClick={handleNavClick}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] font-bold font-mono text-xs"
            >
              <FiFileText className="w-4 h-4" />
              <span>RESUME (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
