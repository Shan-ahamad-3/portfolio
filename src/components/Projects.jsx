import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiTerminal, FiLayers, FiExternalLink } from 'react-icons/fi';
import Section from './ui/Section';
import { experience, webProject } from '../data/resume';

const spotlightMetrics = [
  { label: 'Volume Cleaned', value: '100K+ Records' },
  { label: 'Outliers Filtered', value: '4.8% via IQR' },
  { label: 'Execution Time', value: '< 1.4s Vectorized' },
  { label: 'Lead-Time Impact', value: '28% Drop (>14d)' }
];

const restoHighlights = [
  'Semantic HTML5 landmark structure for accessible navigation',
  'Mobile-first CSS3 grid with interactive menu category views',
  'Client-side table reservation flow with form validation'
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('schema');
  const internship = experience[0];

  return (
    <Section 
      id="projects" 
      title="Projects"
      contextLabel="Data & Web"
    >
      <div className="space-y-12">
        
        {/* Featured Spotlight: Balanced 5/7 Split matched in height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left 5 Columns: Narrative + Compact 2x2 IBM Plex Mono KPI Grid + Takeaway */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="space-y-2 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                    Data Analytics Internship
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-[11.5px] font-mono font-medium bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                    {internship.period}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-[19px] font-semibold leading-snug text-[var(--text-primary)]">
                  {internship.org}
                </h3>
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  Hospital Appointment Data Pipeline
                </p>
              </div>

              <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.68] max-w-[62ch] text-[var(--text-secondary)]">
                {internship.summary}
              </p>
            </div>

            {/* Compact 2x2 IBM Plex Mono KPI Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-4 py-4 border-t border-b border-[var(--border-subtle)]">
              {spotlightMetrics.map((m) => (
                <div key={m.label} className="space-y-1">
                  <div className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                    {m.label}
                  </div>
                  <div className="font-mono text-sm sm:text-base font-medium text-[var(--text-primary)]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.68] max-w-[62ch] text-[var(--text-secondary)]">
              {internship.blocks.results.takeaway}
            </p>
          </div>

          {/* Right 7 Columns: Interactive Tabular Schema / Python Routine Viewer */}
          <div className="lg:col-span-7 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8 flex flex-col space-y-4">
            <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-3 text-xs font-mono">
              <button
                type="button"
                onClick={() => setActiveTab('schema')}
                className={`relative min-h-[44px] px-4 py-2 rounded-xl font-medium transition-colors duration-200 cursor-pointer flex items-center gap-2 ${
                  activeTab === 'schema'
                    ? 'text-[var(--text-on-accent)]'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]'
                }`}
              >
                {activeTab === 'schema' && (
                  <motion.span
                    layoutId="activeProjectTab"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[var(--accent-primary)]"
                  />
                )}
                <FiLayers className="relative z-10 w-3.5 h-3.5 shrink-0" />
                <span className="relative z-10">Tabular Schema</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('code')}
                className={`relative min-h-[44px] px-4 py-2 rounded-xl font-medium transition-colors duration-200 cursor-pointer flex items-center gap-2 ${
                  activeTab === 'code'
                    ? 'text-[var(--text-on-accent)]'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]'
                }`}
              >
                {activeTab === 'code' && (
                  <motion.span
                    layoutId="activeProjectTab"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[var(--accent-primary)]"
                  />
                )}
                <FiTerminal className="relative z-10 w-3.5 h-3.5 shrink-0" />
                <span className="relative z-10">Python Routine</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'schema' ? (
                <motion.div
                  key="schema"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex-1 p-4 sm:p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-x-auto text-xs font-mono"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-subtle)]">
                    <span className="font-medium text-[var(--text-primary)]">{internship.blocks.rawData.title}</span>
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                      {internship.blocks.rawData.records}
                    </span>
                  </div>
                  <table className="w-full text-left text-[11px] sm:text-xs">
                    <thead>
                      <tr className="text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
                        <th className="px-4 py-2.5 first:pl-0 font-medium">Field</th>
                        <th className="px-4 py-2.5 font-medium">Type</th>
                        <th className="px-4 py-2.5 last:pr-0 font-medium">Cleaning Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {internship.blocks.rawData.schema.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[var(--bg-elevated)]/50">
                          <td className="px-4 py-2.5 first:pl-0 font-medium text-[var(--text-primary)] whitespace-nowrap">{row.field}</td>
                          <td className="px-4 py-2.5 text-[var(--text-primary)] whitespace-nowrap">{row.type}</td>
                          <td className="px-4 py-2.5 last:pr-0 text-[var(--text-secondary)] font-sans">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              ) : (
                <motion.div
                  key="code"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex-1 p-4 sm:p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-x-auto text-xs font-mono"
                >
                  <pre className="text-[var(--text-primary)] leading-relaxed whitespace-pre">
                    {internship.blocks.stack}
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Secondary Editorial Showcase: Balanced 7/5 Split for Zeeshan Restaurant Website */}
        <div className="border-t border-[var(--border-subtle)] pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              {webProject.context}
            </div>

            <h3 className="font-display text-lg sm:text-[19px] font-semibold leading-snug text-[var(--text-primary)]">
              {webProject.title}
            </h3>

            <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.68] max-w-[62ch] text-[var(--text-secondary)]">
              {webProject.description}
            </p>

            <ul className="space-y-1.5 pt-1 text-sm text-[var(--text-secondary)] font-sans">
              {restoHighlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-6 space-y-5">
              <div className="space-y-1.5 border-b border-[var(--border-subtle)] pb-4">
                <div className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  Core Stack
                </div>
                <p className="font-mono text-sm font-medium text-[var(--text-primary)]">
                  {webProject.tech.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-sans">
                <a
                  href={webProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--text-on-accent)] font-semibold text-xs transition-colors"
                >
                  <FiExternalLink className="w-4 h-4 shrink-0" />
                  <span>Live Demo</span>
                </a>
                <a
                  href={webProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] font-semibold text-xs transition-colors"
                >
                  <FiGithub className="w-4 h-4 shrink-0" />
                  <span>Repository</span>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Section>
  );
}
