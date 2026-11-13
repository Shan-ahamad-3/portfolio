import { FiCalendar, FiArrowUpRight } from 'react-icons/fi';
import Section from './ui/Section';
import Card from './ui/Card';
import { education } from '../data/resume';

export default function Journey() {
  const bsc = education.find((e) => e.stage.includes('B.Sc')) || education[2];
  const inter = education.find((e) => e.stage.includes('Intermediate')) || education[1];
  const ssc = education.find((e) => e.stage.includes('SSC')) || education[0];

  const milestones = [
    {
      numeral: '01',
      stage: bsc.stage,
      school: bsc.school,
      period: bsc.year,
      desc: 'Specialized in core Computer Science fundamentals, analytical computing, and automated Python data engineering pipelines.',
      metrics: [
        { label: '80% Aggregate', primary: true },
        { label: '9.00 SGPA Final Semester', primary: false }
      ]
    },
    {
      numeral: '02',
      stage: inter.stage,
      school: inter.school,
      period: inter.year,
      desc: 'Mathematics, Physics & Chemistry focus building analytical rigor, algorithmic problem solving, and quantitative reasoning.',
      metrics: [
        { label: '62% Aggregate', primary: false }
      ]
    },
    {
      numeral: '03',
      stage: ssc.stage,
      school: ssc.school,
      period: ssc.year,
      desc: 'Secondary school foundational curriculum completed with top academic distinction and distinction in mathematics.',
      metrics: [
        { label: '99% Aggregate', primary: true }
      ]
    }
  ];

  return (
    <Section 
      id="milestones" 
      indexLabel="01 // ACADEMIC MILESTONES"
      title="Academic Ledger" 
      subtitle="Structured educational trajectory building from foundational mathematics to Computer Science."
    >
      {/* 3-Column Architectural Ledger: Compact, uniform height */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {milestones.map((item) => (
          <Card 
            key={item.numeral}
            className="p-6 md:p-7 flex flex-col justify-between border-[var(--border-subtle)] bg-[var(--bg-surface)] backdrop-blur-xl hover:border-[var(--border-strong)] transition-all duration-300 shadow-sm"
          >
            <div>
              {/* Top: Large Editorial Index Numeral + Timeframe pill */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 mb-5">
                <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[var(--accent-primary)] leading-none">
                  {item.numeral}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  <FiCalendar className="w-3 h-3 text-[var(--accent-primary)]" />
                  <span className="whitespace-nowrap">{item.period}</span>
                </span>
              </div>

              {/* Middle: Stage & Institution */}
              <div className="space-y-2 mb-4">
                <span className="text-xs uppercase tracking-wider font-bold text-[var(--accent-secondary)] font-mono">
                  {item.stage}
                </span>
                <h3 className="text-xl font-bold font-heading text-[var(--text-primary)] leading-snug">
                  {item.school}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed pt-1">
                  {item.desc}
                </p>
              </div>
            </div>

            {/* Bottom: Hairline Footer with clean score badges */}
            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
              {item.metrics.map((m, idx) => (
                <span 
                  key={idx}
                  className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap shadow-xs ${
                    m.primary
                      ? 'bg-[var(--accent-primary)] text-[#FAF3E8]'
                      : 'bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  {m.label}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
