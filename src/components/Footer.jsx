export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] backdrop-blur-2xl py-8 px-6 transition-colors font-mono">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand & Full Legal Copyright */}
        <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[var(--text-primary)] text-center md:text-left">
          <span className="font-bold font-heading tracking-tight">
            ZEESHAN<span className="text-[var(--accent-primary)] font-extrabold">.</span>
          </span>
          <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
          <span className="text-[var(--text-secondary)] font-sans text-xs sm:text-sm">
            © 2026 Mohammad Zeeshan Ahamad. All rights reserved.
          </span>
        </div>

        {/* Right Side: Navigation Links & Resume Pill Button */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono font-medium">
          <a 
            href="#milestones" 
            className="min-h-[44px] inline-flex items-center px-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Milestones
          </a>
          <a 
            href="#projects" 
            className="min-h-[44px] inline-flex items-center px-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Deliverables
          </a>
          <a 
            href="#skills" 
            className="min-h-[44px] inline-flex items-center px-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Foundations
          </a>
          <a 
            href="#certifications" 
            className="min-h-[44px] inline-flex items-center px-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Credentials
          </a>
          <a 
            href="/resume.pdf" 
            target="_blank" 
            rel="noreferrer" 
            className="min-h-[44px] inline-flex items-center border border-[var(--accent-primary)]/40 text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 hover:bg-[var(--accent-primary)] hover:text-[#050707] rounded-lg px-3.5 py-1.5 transition-all shadow-xs font-bold"
          >
            Resume.pdf
          </a>
        </div>

      </div>
    </footer>
  );
}
