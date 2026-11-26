import { motion } from 'framer-motion';
import Section from './ui/Section';

const stackRows = [
  {
    category: "Core Languages",
    core: ["Python 3.x", "Core Java", "JavaScript"],
    supporting: ["Object-Oriented Programming", "Data Structures & Algorithms", "Automation Scripting"]
  },
  {
    category: "Data Science & Analytics",
    core: ["Pandas", "NumPy", "SQL"],
    supporting: ["Matplotlib", "Exploratory Data Analysis", "IQR Outlier Scrubbing", "Data Validation"]
  },
  {
    category: "Web Fundamentals",
    core: ["HTML5", "CSS3", "React.js"],
    supporting: ["Tailwind CSS", "Responsive Layouts", "RESTful API Integration"]
  },
  {
    category: "Developer Tools",
    core: ["Git & GitHub", "VS Code", "Linux CLI"],
    supporting: ["Vite", "Windows System Diagnostics"]
  }
];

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

export default function TechFoundations() {
  return (
    <Section 
      id="stack" 
      title="Technical Stack"
      contextLabel="Core Competencies"
    >
      {/* 2x2 Structured Editorial Grid with crisp top hairlines */}
      <motion.div
        variants={listVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8"
      >
        {stackRows.map((item) => (
          <motion.div
            key={item.category}
            variants={rowVariants}
            className="border-t border-[var(--border-subtle)] pt-5 space-y-2.5"
          >
            <h3 className="font-display text-lg sm:text-[19px] font-semibold leading-snug text-[var(--text-primary)]">
              {item.category}
            </h3>

            <div className="space-y-1">
              <p className="font-sans text-[15px] sm:text-[15.5px] font-medium text-[var(--text-primary)] leading-[1.68]">
                {item.core.join(' · ')}
              </p>
              <p className="font-sans text-[15px] sm:text-[15.5px] text-[var(--text-secondary)] leading-[1.68]">
                {item.supporting.join(' · ')}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
