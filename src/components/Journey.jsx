import { education } from '../data/resume';
import Section from './ui/Section';

export default function Journey() {
  const bsc = education.find((e) => e.stage.includes('B.Sc')) || education[2];
  const inter = education.find((e) => e.stage.includes('Intermediate')) || education[1];
  const ssc = education.find((e) => e.stage.includes('SSC')) || education[0];

  const milestones = [
    {
      coordinate: "01.0",
      years: "2023–2026",
      degree: "B.SC. COMPUTER SCIENCE",
      school: bsc.school,
      summary: "Specialized in core Computer Science fundamentals, analytical computing, and automated Python data engineering routines.",
      scores: [
        { label: "80% Aggregate", highlight: false },
        { label: "9.00 SGPA Final Semester", highlight: true }
      ]
    },
    {
      coordinate: "02.0",
      years: "2021–2023",
      degree: "INTERMEDIATE",
      school: inter.school,
      summary: "Mathematics, Physics & Chemistry focus building strong logical foundations and quantitative analytical reasoning.",
      scores: [
        { label: "62% Aggregate", highlight: false }
      ]
    },
    {
      coordinate: "03.0",
      years: "2021",
      degree: "SSC",
      school: ssc.school,
      summary: "Secondary school foundational curriculum completed with academic distinction and top quantitative standing.",
      scores: [
        { label: "99% Aggregate", highlight: true }
      ]
    }
  ];

  return (
    <Section 
      id="milestones" 
      title="Academic Milestones" 
      tag="[ 01 // MILESTONES ]"
    >
      {/* Unified 3-Column Swiss Ledger: Single swiss-glass container with internal hairline dividers */}
      <div className="swiss-glass rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)] font-mono">
        {milestones.map((item) => (
          <div 
            key={item.coordinate} 
            className="p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            {/* Top row: Monospace coordinate & year */}
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
              <span className="text-xs font-bold text-[var(--accent-primary)] tracking-wider">
                {item.coordinate} //
              </span>
              <span className="text-xs text-[var(--text-secondary)] font-medium">
                {item.years}
              </span>
            </div>

            {/* Middle: Degree, Institution, & concise summary */}
            <div className="space-y-2 flex-1">
              <span className="text-[11px] font-bold text-[var(--accent-ice)] uppercase tracking-wider block">
                {item.degree}
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-heading text-[var(--text-primary)] leading-snug">
                {item.school}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed pt-1">
                {item.summary}
              </p>
            </div>

            {/* Bottom: Tabular whitespace-nowrap metric badges */}
            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
              {item.scores.map((score, idx) => (
                <span
                  key={idx}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold whitespace-nowrap tabular-nums shadow-xs ${
                    score.highlight
                      ? 'bg-[var(--accent-muted)] border border-[var(--accent-border)] text-[var(--accent-primary)]'
                      : 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  {score.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
