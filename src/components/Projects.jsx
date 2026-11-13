import { useState } from 'react';
import { FiExternalLink, FiGithub, FiTerminal, FiLayers, FiTrendingUp } from 'react-icons/fi';
import Section from './ui/Section';
import Card from './ui/Card';
import Chip from './ui/Chip';
import { experience, webProject } from '../data/resume';

export default function Projects() {
  const [activeTab, setActiveTab] = useState('schema');
  const internship = experience[0];

  return (
    <Section 
      id="projects" 
      indexLabel="02 // INTERNSHIPS & DELIVERABLES"
      title="Selected Engineering Works" 
      subtitle="Engineered data pipelines, quantitative outlier filtering, and responsive web platforms."
    >
      <div className="space-y-6">
        
        {/* Top Featured Spread (12 Columns split into 8 cols left & 4 cols right) */}
        <div className="p-6 md:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] backdrop-blur-xl shadow-lg transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 8 Columns: Narrative, stack & interactive deck */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[var(--accent-primary)] font-mono">
                    Internship Case Study
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                    {internship.period}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[var(--text-primary)] leading-tight">
                  {internship.org}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
                {internship.summary}
              </p>

              {/* Interactive Inspection Deck */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-2 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setActiveTab('schema')}
                    className={`px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-2 ${
                      activeTab === 'schema'
                        ? 'bg-[var(--accent-primary)] text-[#FAF3E8] shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <FiLayers className="w-3.5 h-3.5" />
                    <span>Tabular Schema</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('code')}
                    className={`px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-2 ${
                      activeTab === 'code'
                        ? 'bg-[var(--accent-primary)] text-[#FAF3E8] shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <FiTerminal className="w-3.5 h-3.5" />
                    <span>Python Routine</span>
                  </button>
                </div>

                {activeTab === 'schema' ? (
                  <div className="p-4 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] overflow-x-auto text-xs font-mono">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--border-subtle)]">
                      <span className="font-bold text-[var(--accent-primary)]">{internship.blocks.rawData.title}</span>
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[var(--accent-secondary)]/15 text-[var(--accent-secondary)] border border-[var(--accent-secondary)]/30">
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
                          <tr key={idx} className="hover:bg-black/5 dark:hover:bg-white/5">
                            <td className="py-2 font-bold text-[var(--text-primary)]">{row.field}</td>
                            <td className="py-2 text-[var(--accent-primary)]">{row.type}</td>
                            <td className="py-2 text-[var(--text-secondary)]">{row.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-4 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] overflow-x-auto text-xs font-mono">
                    <pre className="text-[var(--accent-secondary)] leading-relaxed">
                      {internship.blocks.stack}
                    </pre>
                  </div>
                )}
              </div>
            </div>

            {/* Right 4 Columns: Vertical Editorial Impact Ledger */}
            <div className="lg:col-span-4 p-5 sm:p-6 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex flex-col justify-between space-y-6">
              <div className="space-y-1 border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-primary)] uppercase tracking-wider font-mono">
                  <FiTrendingUp className="w-4 h-4" />
                  <span>Impact Ledger</span>
                </div>
                <h4 className="text-base font-bold font-heading text-[var(--text-primary)]">
                  {internship.blocks.results.headline}
                </h4>
              </div>

              {/* 3 Metrics separated by horizontal hairlines */}
              <div className="divide-y divide-[var(--border-subtle)]">
                {internship.blocks.results.metrics.map((m, idx) => (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="text-xs uppercase font-mono text-[var(--text-secondary)] tracking-wider">
                      {m.label}
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[var(--text-primary)] mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                {internship.blocks.results.takeaway}
              </div>
            </div>

          </div>
        </div>

        {/* Secondary Feature Row: Sleek Horizontal Editorial Showcase Card */}
        <Card className="p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="font-bold text-[var(--accent-primary)] uppercase tracking-wider">
                Hackathon Sprint
              </span>
              <span className="text-[var(--text-secondary)]">•</span>
              <span className="text-[var(--text-secondary)]">{webProject.context}</span>
            </div>

            <h3 className="text-2xl font-bold font-heading text-[var(--text-primary)]">
              {webProject.title}
            </h3>

            <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
              {webProject.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1 font-mono">
              {webProject.tech.map((t) => (
                <Chip key={t} label={t} variant="default" />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-center font-mono">
            <a
              href={webProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[#FAF3E8] font-bold text-xs transition-all shadow-md"
            >
              <FiExternalLink className="w-4 h-4" />
              <span>Live Deployment</span>
            </a>

            <a
              href={webProject.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-semibold text-xs transition-colors shadow-xs"
            >
              <FiGithub className="w-4 h-4" />
              <span>Repository</span>
            </a>
          </div>
        </Card>

      </div>
    </Section>
  );
}
