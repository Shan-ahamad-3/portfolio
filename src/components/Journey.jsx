import { motion } from 'framer-motion';
import Section from './ui/Section';
import { education } from '../data/resume';

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

const rowVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Journey() {
  const bsc = education.find((e) => e.stage.includes('B.Sc')) || education[2];
  const inter = education.find((e) => e.stage.includes('Intermediate')) || education[1];
  const ssc = education.find((e) => e.stage.includes('SSC')) || education[0];

  const milestones = [
    {
      stage: bsc.stage,
      school: bsc.school,
      period: bsc.year,
      score: '80% Aggregate • 9.00 SGPA Final Sem'
    },
    {
      stage: inter.stage,
      school: inter.school,
      period: inter.year,
      score: '62% Aggregate'
    },
    {
      stage: ssc.stage,
      school: ssc.school,
      period: ssc.year,
      score: '99% Aggregate'
    }
  ];

  return (
    <Section 
      id="education" 
      title="Education"
      contextLabel="2021 — 2026"
      contextMono
    >
      {/* Full-width 3-Column Horizontal Ledger separated by vertical hairline dividers */}
      <motion.div
        variants={listVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {milestones.map((item, idx) => (
          <motion.div
            key={item.stage}
            variants={rowVariants}
            className={`flex flex-col justify-between ${
              idx > 0
                ? 'pt-6 border-t border-[var(--border-subtle)] md:pt-0 md:border-t-0 md:border-l md:border-[var(--border-subtle)] md:pl-8'
                : ''
            }`}
          >
            <div className="space-y-2">
              <div className="font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                {item.period}
              </div>
              <h3 className="font-display text-lg sm:text-[19px] font-semibold leading-snug text-[var(--text-primary)]">
                {item.stage}
              </h3>
              <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.68] text-[var(--text-secondary)]">
                {item.school}
              </p>
            </div>

            <div className="pt-5 mt-auto">
              <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-medium font-mono bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] whitespace-nowrap">
                {item.score}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
