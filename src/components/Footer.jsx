import { useState } from 'react';
import { FiGithub, FiLinkedin, FiCopy, FiCheck, FiFileText } from 'react-icons/fi';
import { profile } from '../data/resume';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-8 transition-colors">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Single crisp colophon bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          {/* Left: Brand & Copyright */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 shrink-0">
            <a
              href="#"
              className="font-bold font-display tracking-tight text-lg text-[var(--text-primary)] hover:opacity-85 transition-opacity whitespace-nowrap"
            >
              ZEESHAN<span className="text-[var(--accent-primary)] font-bold">.</span>
            </a>
            <span className="text-xs text-[var(--text-secondary)] font-sans whitespace-nowrap">
              © 2026 Mohammad Zeeshan Ahamad
            </span>
          </div>

          {/* Right: Copy Email, GitHub, LinkedIn, Resume (PDF) */}
          <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email ${profile.email}`}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <FiCheck className="w-4 h-4 shrink-0 text-[var(--accent-primary)]" />
                  <span className="text-[var(--accent-primary)] font-semibold">Copied</span>
                </>
              ) : (
                <>
                  <FiCopy className="w-4 h-4 shrink-0" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap"
            >
              <FiGithub className="w-4 h-4 shrink-0" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap"
            >
              <FiLinkedin className="w-4 h-4 shrink-0" />
              <span>LinkedIn</span>
            </a>

            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--text-on-accent)] text-xs font-mono font-bold transition-colors whitespace-nowrap"
            >
              <FiFileText className="w-4 h-4 shrink-0" />
              <span>Resume (PDF)</span>
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
