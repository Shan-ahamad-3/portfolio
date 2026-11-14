import { FiCode, FiDatabase, FiLayout, FiCpu } from 'react-icons/fi';
import Section from './ui/Section';

const quadrants = [
  {
    num: "01",
    category: "CORE LANGUAGES",
    icon: FiCode,
    skills: [
      "Python 3.x",
      "Object-Oriented Programming (OOP)",
      "Data Structures & Algorithms",
      "Automated Scripting"
    ]
  },
  {
    num: "02",
    category: "DATA SCIENCE & ANALYTICS",
    icon: FiDatabase,
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "SQL (PostgreSQL / Relational Queries)",
      "EDA & IQR Scrubbing",
      "Data Hygiene & Validation"
    ]
  },
  {
    num: "03",
    category: "WEB FUNDAMENTALS",
    icon: FiLayout,
    skills: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "React.js",
      "Responsive Viewports"
    ]
  },
  {
    num: "04",
    category: "DEVELOPER TOOLS & INFRASTRUCTURE",
    icon: FiCpu,
    skills: [
      "Git & GitHub",
      "VS Code",
      "Linux CLI",
      "Vite",
      "RESTful API Integration"
    ]
  }
];

export default function TechFoundations() {
  return (
    <Section 
      id="skills" 
      title="Tech Foundations" 
      tag="[ 03 // FOUNDATIONS ]"
    >
      {/* Seamless 4-Quadrant Swiss Capability Matrix */}
      <div className="swiss-glass rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 font-mono">
        {quadrants.map((q, idx) => {
          const Icon = q.icon;
          // Apply internal 1px crosshair dividers:
          // Left column (idx 0, 2) gets md:border-r border-[var(--border-subtle)]
          // Top row (idx 0, 1) gets md:border-b border-[var(--border-subtle)]
          const isLeft = idx % 2 === 0;
          const isTop = idx < 2;

          return (
            <div
              key={q.category}
              className={`p-6 sm:p-8 space-y-4 flex flex-col justify-between ${
                isLeft ? 'md:border-r md:border-[var(--border-subtle)]' : ''
              } ${
                isTop ? 'md:border-b md:border-[var(--border-subtle)]' : ''
              }`}
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[var(--accent-primary)]">
                    {q.num} //
                  </span>
                  <h3 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">
                    {q.category}
                  </h3>
                </div>
                <Icon className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
              </div>

              <div className="flex flex-wrap gap-2 w-full pt-1">
                {q.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] text-xs font-medium tracking-wide transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
