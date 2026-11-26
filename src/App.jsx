import { useState, useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import TerminalBootIntro from './components/TerminalBootIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Projects from './components/Projects';
import TechFoundations from './components/TechFoundations';
import Certifications from './components/Certifications';
import Volunteering from './components/Volunteering';
import Pursuits from './components/Pursuits';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';

const sectionIds = [
  'education',
  'projects',
  'stack',
  'certifications',
  'volunteering',
  'interests'
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds, 140);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Terminal boot intro: runs once per session via sessionStorage
  const [showBootIntro, setShowBootIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('has_booted_intro');
  });

  const [hasCompletedIntro, setHasCompletedIntro] = useState(!showBootIntro);

  const handleBootComplete = () => {
    sessionStorage.setItem('has_booted_intro', 'true');
    setShowBootIntro(false);
    setHasCompletedIntro(true);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && showBootIntro) {
        handleBootComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showBootIntro]);

  return (
    <div className={`relative min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent-primary)] selection:text-[var(--text-on-accent)] transition-colors duration-250 ${hasCompletedIntro ? 'animate-portfolio-in' : ''}`}>
      
      {/* Editorial Architectural Canvas: Subtle vertical guide hairlines */}
      <div 
        aria-hidden="true" 
        className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden"
      >
        <div className="max-w-5xl h-full mx-auto px-6 grid grid-cols-4 md:grid-cols-12 pointer-events-none opacity-25 dark:opacity-20">
          <div className="border-r border-[var(--border-subtle)] h-full col-span-1 hidden md:block" />
          <div className="border-r border-[var(--border-subtle)] h-full col-span-3 hidden md:block" />
          <div className="border-r border-[var(--border-subtle)] h-full col-span-4" />
          <div className="border-r border-[var(--border-subtle)] h-full col-span-4" />
        </div>
      </div>

      {/* 1. Terminal Boot Intro (plays once per session) */}
      {showBootIntro && (
        <TerminalBootIntro onComplete={handleBootComplete} />
      )}

      {/* 2. Sticky Editorial Navbar */}
      <Navbar 
        activeSection={activeSection} 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* 3. Main Stream */}
      <main>
        <Hero />
        <Journey />
        <Projects />
        <TechFoundations />
        <Certifications />
        <Volunteering />
        <Pursuits />
      </main>

      {/* 4. Contact Modal */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />

      {/* 5. Consolidated Editorial Footer */}
      <Footer />

    </div>
  );
}
