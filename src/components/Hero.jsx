import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../data/resume';

export default function Hero() {
  return (
    <section className="py-12 md:py-16 relative">
      <div className="max-w-6xl px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Swiss Poster & Specimen Hero: 12-column Swiss Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left 8 columns: Swiss Poster Panel with Corner Crosshairs */}
          <div className="lg:col-span-8 swiss-glass rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col justify-between relative overflow-hidden space-y-8">
            
            {/* Architectural Corner Crosshair Ticks */}
            <span 
              aria-hidden="true" 
              className="absolute top-3 left-3 font-mono text-xs text-[var(--accent-primary)]/70 select-none pointer-events-none"
            >
              +
            </span>
            <span 
              aria-hidden="true" 
              className="absolute bottom-3 right-3 font-mono text-xs text-[var(--accent-primary)]/70 select-none pointer-events-none"
            >
              +
            </span>

            {/* Top Swiss Status Strip */}
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--accent-primary)]" />
              </span>
              <span className="text-xs font-mono font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                SYS.STATUS // OPEN TO PYTHON & DATA ANALYTICS ROLES
              </span>
            </div>

            {/* Center Display Block */}
            <div className="space-y-3.5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-tight font-heading uppercase">
                MOHAMMAD ZEESHAN AHAMAD
              </h1>
              <p className="text-base sm:text-lg font-semibold text-[var(--accent-ice)] font-mono tracking-tight">
                Python Developer & Data Analytics Engineer
              </p>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl font-sans">
                Computer Science graduate specializing in Python data engineering, automated ETL hygiene, and high-performance analytical pipelines. Hands-on experience developing vectorized outlier scrubbing routines with Pandas and architecting responsive web applications with precision viewport scaling.
              </p>

              {/* 3-Cell Swiss Metadata Bar */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 border-t border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)]">
                <div className="p-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  <span className="text-[10px] text-[var(--accent-primary)] block font-bold">FOCUS</span>
                  <span className="text-[var(--text-primary)] font-medium">ETL & Python Pipelines</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  <span className="text-[10px] text-[var(--accent-primary)] block font-bold">BASE</span>
                  <span className="text-[var(--text-primary)] font-medium">Visakhapatnam, IN</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  <span className="text-[10px] text-[var(--accent-primary)] block font-bold">STATUS</span>
                  <span className="text-[var(--text-primary)] font-medium">Available for Roles</span>
                </div>
              </div>
            </div>

            {/* Bottom CTA Row (Hick's Law — strictly 3 buttons, min-h-[44px]) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:opacity-90 text-[#050707] font-mono text-xs font-bold transition-all shadow-sm"
              >
                <FiLinkedin className="w-4 h-4" />
                <span>LINKEDIN</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] font-mono text-xs font-semibold transition-all shadow-xs"
              >
                <FiGithub className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>GITHUB</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] font-mono text-xs font-semibold transition-all shadow-xs"
              >
                <FiMail className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>{profile.email}</span>
              </a>
            </div>

          </div>

          {/* Right 4 columns: Framed Specimen Portrait + Monospace Telemetry Strip */}
          <div className="lg:col-span-4 swiss-glass rounded-2xl p-3 flex flex-col justify-between">
            <div className="relative w-full h-[320px] sm:h-[360px] lg:h-[390px] rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-black/40">
              <img
                src={profile.photo}
                alt="Mohammad Zeeshan Ahamad"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>

            <div className="pt-2.5 border-t border-[var(--border-subtle)] mt-2 flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)] px-1">
              <span>ID // ZEESHAN-26</span>
              <span className="text-[var(--accent-primary)] font-bold">B.SC. CS</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
