import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { profile } from '../data/resume';

export default function Hero() {
  return (
    <section className="py-12 md:py-20 relative">
      <div className="max-w-[1140px] px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Rule of Thirds Editorial Cover: 2/3 text & identity, 1/3 architectural card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column (lg:col-span-8): Editorial Feature Cover */}
          <div className="lg:col-span-8 space-y-7 text-left">

            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--accent-primary)] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
              <span>Available for Python & Data Analytics Roles</span>
            </div>

            {/* Oversized Display Heading in Bricolage Grotesque */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] font-heading leading-[1.08] uppercase">
                MOHAMMAD ZEESHAN AHAMAD
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-[var(--accent-primary)] font-heading tracking-tight">
                {profile.title}
              </p>
            </div>

            {/* Executive Summary */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl font-normal">
              Computer Science graduate specializing in Python data engineering, automated ETL hygiene, and high-performance analytical pipelines. Hands-on experience developing vectorized outlier scrubbing routines with Pandas and architecting responsive web applications with precision viewport scaling.
            </p>

            {/* Hick's Law 3-Action Bar: 44px min touch targets */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-6 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] text-sm font-semibold transition-all duration-200 shadow-sm hover:-translate-y-0.5 group"
              >
                <FiLinkedin className="w-4 h-4 text-[var(--accent-primary)] group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-6 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] text-sm font-semibold transition-all duration-200 shadow-sm hover:-translate-y-0.5 group"
              >
                <FiGithub className="w-4 h-4 text-[var(--accent-primary)] group-hover:scale-110 transition-transform" />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-6 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[#FAF3E8] text-sm font-semibold transition-all duration-200 shadow-md hover:-translate-y-0.5 group"
              >
                <FiMail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>
            </div>

          </div>

          {/* Right Column (lg:col-span-4): Architectural Editorial Portrait Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-[var(--border-strong)]">
              {/* Nested Radius: R_inner = R_outer - padding = 16 - 14 = 8px (rounded-lg) */}
              <div className="relative overflow-hidden rounded-lg aspect-4/5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                <img
                  src={profile.photo}
                  alt="Mohammad Zeeshan Ahamad"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Architectural Caption Bar */}
              <div className="pt-3.5 pb-1 px-1 flex items-center justify-between text-xs font-mono font-medium text-[var(--text-secondary)]">
                <span className="flex items-center gap-1.5 text-[var(--text-primary)]">
                  <FiMapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span>VISAKHAPATNAM, IN</span>
                </span>
                <span className="text-[var(--accent-primary)] font-bold">B.SC. CS '26</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
