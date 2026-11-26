import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FiMenu, FiX, FiFileText } from 'react-icons/fi';
import ThemeToggle from './ui/ThemeToggle';
import { profile } from '../data/resume';

const navLinks = [
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Volunteering', href: '#volunteering' },
  { label: 'Interests', href: '#interests' },
];

export default function Navbar({ activeSection, theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/88 backdrop-blur-md transition-colors duration-250">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        
        {/* Brand Text: ZEESHAN. */}
        <a 
          href="#" 
          className="font-bold text-xl sm:text-2xl font-display text-[var(--text-primary)] tracking-tight hover:opacity-85 transition-opacity whitespace-nowrap"
        >
          ZEESHAN<span className="text-[var(--accent-primary)] font-bold">.</span>
        </a>

        {/* Desktop Navigation with Framer Motion layoutId active indicator */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.label}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap min-h-[44px] inline-flex items-center ${
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    className="absolute bottom-1.5 left-3 right-3 h-[2px] bg-[var(--accent-primary)] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Resume (PDF) + ThemeToggle */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--text-on-accent)] transition-colors whitespace-nowrap min-h-[44px]"
            title="Download verified resume (PDF)"
          >
            <FiFileText className="w-4 h-4 shrink-0" />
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
            className="p-2.5 rounded-xl text-[var(--text-primary)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center border border-[var(--border-subtle)]"
          >
            {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* 2px Scroll-Progress Indicator Bar along bottom edge of Navbar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent-primary)] origin-left pointer-events-none"
      />

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-5 space-y-2 sm:hidden">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={handleNavClick}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] flex items-center ${
                  isActive
                    ? 'text-[var(--accent-primary)] bg-[var(--bg-elevated)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-[var(--border-subtle)]">
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="flex items-center justify-center gap-2 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--text-on-accent)] font-bold text-xs"
            >
              <FiFileText className="w-4 h-4 shrink-0" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
