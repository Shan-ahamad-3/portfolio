import { useState } from 'react';
import { FiExternalLink, FiGithub, FiTerminal, FiLayers, FiDatabase } from 'react-icons/fi';
import Section from './ui/Section';
import Chip from './ui/Chip';
import { experience, webProject } from '../data/resume';

export default function Projects() {
  const [activeTab, setActiveTab] = useState('schema');
  const internship = experience[0];

  return (
    <Section 
      id="projects" 
      title="Internships & Deliverables" 
      tag="[ 02 // DELIVERABLES ]"
    >
      <div className="font-mono">
        
        {/* Top Featured Case Study: Unified Swiss Glass Container */}
        <div className="swiss-glass rounded-2xl overflow-hidden">
          
          {/* Header Strip with Segmented Control Switcher */}
          <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--accent-primary)] uppercase tracking-wider">
                  DATA ANALYTICS INTERNSHIP
                </span>
                <span className="text-xs text-[var(--text-secondary)]">•</span>
                <span className="text-xs text-[var(--text-secondary)]">{internship.period}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-[var(--text-primary)] leading-tight mt-0.5">
                {internship.org}
              </h3>
            </div>

            {/* Apple/Swiss Segmented Control Switcher */}
            <div className="p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('schema')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'schema'
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] font-bold shadow-xs border border-[var(--border-subtle)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <FiLayers className="w-3.5 h-3.5" />
                <span>TABULAR SCHEMA</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('code')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'code'
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] font-bold shadow-xs border border-[var(--border-subtle)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <FiTerminal className="w-3.5 h-3.5" />
                <span>PYTHON ROUTINE</span>
              </button>
            </div>
          </div>

          {/* Body Split: Left 8 cols (Schema/Code), Right 4 cols (3 Stacked KPI Cells) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)]">
            
            {/* Left 8 columns: Narrative & Interactive Table / Code */}
            <div className="lg:col-span-8 p-6 space-y-5">
              <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
                {internship.summary}
              </p>

              {activeTab === 'schema' ? (
                <div className="p-4 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] overflow-x-auto text-xs">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--border-subtle)]">
                    <span className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                      <FiDatabase className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                      <span>{internship.blocks.rawData.title}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[var(--accent-muted)] text-[var(--accent-primary)] border border-[var(--accent-border)] tabular-nums">
                      {internship.blocks.rawData.records}
                    </span>
                  </div>
                  <table className="w-full text-left text-xs min-w-[460px]">
                    <thead>
                      <tr className="text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
                        <th className="pb-2">Field</th>
                        <th className="pb-2">Type</th>
                        <th className="pb-2">Hygiene Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {internship.blocks.rawData.schema.map((row, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.02]">
                          <td className="py-2 font-bold text-[var(--text-primary)]">{row.field}</td>
                          <td className="py-2 text-[var(--accent-primary)]">{row.type}</td>
                          <td className="py-2 text-[var(--text-secondary)] font-sans">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] overflow-x-auto text-xs font-mono">
                  <pre className="text-[var(--accent-primary)] leading-relaxed">
                    {internship.blocks.stack}
                  </pre>
                </div>
              )}
            </div>

            {/* Right 4 columns: 3 Stacked Tabular KPI Cells + Correlation Note */}
            <div className="lg:col-span-4 divide-y divide-[var(--border-subtle)] flex flex-col justify-between">
              
              {/* Cell 1: Dataset Scale */}
              <div className="p-5 flex-1 flex flex-col justify-center">
                <span className="text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                  DATASET SCALE
                </span>
                <div className="text-3xl sm:text-4xl font-bold font-mono text-[var(--accent-primary)] tabular-nums mt-1">
                  100k+
                </div>
                <span className="text-xs text-[var(--text-secondary)] font-sans mt-0.5">
                  Hospital appointment records ingested
                </span>
              </div>

              {/* Cell 2: Outlier Scrubbing */}
              <div className="p-5 flex-1 flex flex-col justify-center">
                <span className="text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                  OUTLIER SCRUBBING
                </span>
                <div className="text-3xl sm:text-4xl font-bold font-mono text-[var(--accent-primary)] tabular-nums mt-1">
                  4.8%
                </div>
                <span className="text-xs text-[var(--text-secondary)] font-sans mt-0.5">
                  Filtered via automated IQR validation
                </span>
              </div>

              {/* Cell 3: Execution Latency */}
              <div className="p-5 flex-1 flex flex-col justify-center">
                <span className="text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                  EXECUTION LATENCY
                </span>
                <div className="text-3xl sm:text-4xl font-bold font-mono text-[var(--accent-primary)] tabular-nums mt-1">
                  &lt; 1.4s
                </div>
                <span className="text-xs text-[var(--text-secondary)] font-sans mt-0.5">
                  Vectorized Pandas pipeline execution
                </span>
              </div>

              {/* Correlation Insight Note */}
              <div className="p-5 bg-[var(--bg-canvas)]/40 text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                <span className="font-bold text-[var(--text-primary)] font-mono block mb-1">
                  STATISTICAL FINDING
                </span>
                Uncovered 28% no-show correlation linked to SMS notification latency exceeding 48 hours.
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Compact Deliverable Bar: Zeeshan Restaurant Website */}
        <div className="mt-6 swiss-glass rounded-2xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[var(--accent-primary)] uppercase tracking-wider">
                HACKATHON SPRINT
              </span>
              <span className="text-xs text-[var(--text-secondary)]">•</span>
              <span className="text-xs text-[var(--text-secondary)]">{webProject.context}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-[var(--text-primary)]">
              {webProject.title}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
              {webProject.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {webProject.tech.map((t) => (
                <Chip key={t} label={t} variant="default" />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={webProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] text-[#050707] font-mono font-bold text-xs transition-all shadow-sm hover:opacity-90"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              <span>LIVE DEMO</span>
            </a>

            <a
              href={webProject.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] font-mono font-semibold text-xs transition-colors shadow-xs"
            >
              <FiGithub className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span>REPOSITORY</span>
            </a>
          </div>
        </div>

      </div>
    </Section>
  );
}
