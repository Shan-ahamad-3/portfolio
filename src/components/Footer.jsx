export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10 px-6 transition-colors">
      <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand & Full Legal Copyright */}
        <div className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-[var(--text-primary)] text-center md:text-left">
          <span className="font-extrabold font-heading tracking-tight text-base">
            ZEESHAN<span className="text-[var(--accent-primary)] font-extrabold">.</span>
          </span>
          <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
          <span className="text-[var(--text-secondary)] font-sans">
            © 2026 Mohammad Zeeshan Ahamad. All rights reserved.
          </span>
        </div>

        {/* Right Side: Editorial Navigation Links & Resume Pill Button */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm font-medium font-sans">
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
            Projects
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
            Certifications
          </a>
          <a 
            href="#volunteering" 
            className="min-h-[44px] inline-flex items-center px-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Leadership
          </a>
          <a 
            href="#pursuits" 
            className="min-h-[44px] inline-flex items-center px-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            Pursuits
          </a>
          <a 
            href="/resume.pdf" 
            target="_blank" 
            rel="noreferrer" 
            className="min-h-[44px] inline-flex items-center border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] bg-[var(--bg-canvas)] rounded-lg px-3.5 py-1.5 transition-all text-xs font-mono font-bold shadow-xs"
          >
            Resume (PDF)
          </a>
        </div>

      </div>
    </footer>
  );
}
