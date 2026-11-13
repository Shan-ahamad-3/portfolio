import { FiCode, FiDatabase, FiLayout, FiCpu } from 'react-icons/fi';
import Section from './ui/Section';
import Card from './ui/Card';

const foundations = [
  {
    num: "01",
    category: "Core Languages",
    icon: FiCode,
    description: "Algorithmic computation, object-oriented design, and foundational scripting.",
    skills: [
      "Python 3.x",
      "Object-Oriented Programming (OOP)",
      "Data Structures & Algorithms",
      "Scripting & Automation"
    ]
  },
  {
    num: "02",
    category: "Data Science & Analytics",
    icon: FiDatabase,
    description: "Statistical distributions, numerical matrices, and exploratory pipelines.",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "SQL (PostgreSQL / Relational)",
      "EDA & IQR Scrubbing",
      "Statistical Hygiene"
    ]
  },
  {
    num: "03",
    category: "Web Fundamentals",
    icon: FiLayout,
    description: "Accessible semantic structure, responsive luxury styling, and reactive state.",
    skills: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "React.js",
      "Responsive Layouts"
    ]
  },
  {
    num: "04",
    category: "Developer Tools & Infrastructure",
    icon: FiCpu,
    description: "Version-controlled development, command-line tooling, and modern bundling.",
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
      title="Technical Foundations" 
      index="03"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {foundations.map((item) => {
          const Icon = item.icon;
          return (
            <Card 
              key={item.category} 
              className="p-6 sm:p-7 space-y-5 rounded-2xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono tracking-widest text-[var(--accent-primary)] font-bold">
                      {item.num} //
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)] tracking-tight">
                      {item.category}
                    </h3>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)]">
                    <Icon className="w-4 h-4 shrink-0" />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 w-full pt-2">
                {item.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] text-xs font-medium tracking-wide transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
