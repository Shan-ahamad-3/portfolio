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
  'milestones',
  'projects',
  'skills',
  'certifications',
  'volunteering',
  'pursuits'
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
    <div className={`relative min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent-primary)] selection:text-[#FAF3E8] transition-colors duration-300 ${hasCompletedIntro ? 'animate-portfolio-in' : ''}`}>
      
      {/* Editorial Atmospheric Canvas: Architectural hairlines & warm ambient radial glows */}
      <div 
        aria-hidden="true" 
        className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden"
      >
        {/* Subtle architectural vertical guide lines */}
        <div className="max-w-[1140px] h-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-4 md:grid-cols-12 pointer-events-none opacity-20 dark:opacity-15">
          <div className="border-r border-[var(--border-subtle)] h-full col-span-1 hidden md:block" />
          <div className="border-r border-[var(--border-subtle)] h-full col-span-3 hidden md:block" />
          <div className="border-r border-[var(--border-subtle)] h-full col-span-4" />
          <div className="border-r border-[var(--border-subtle)] h-full col-span-4" />
        </div>

        {/* Ambient Warm Glow 1: Burnt Amber (Top-Right) */}
        <div 
          className="absolute top-[-10%] right-[-5%] w-[550px] h-[550px] rounded-full blur-[140px] opacity-25 dark:opacity-20 transition-all duration-700"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        />

        {/* Ambient Warm Glow 2: Sage / Editorial Teal (Mid-Left) */}
        <div 
          className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[140px] opacity-20 dark:opacity-15 transition-all duration-700"
          style={{ backgroundColor: 'var(--accent-secondary)' }}
        />

        {/* Ambient Warm Glow 3: Champagne / Coral Blend (Bottom-Center) */}
        <div 
          className="absolute bottom-[-10%] left-[30%] w-[600px] h-[600px] rounded-full blur-[150px] opacity-15 dark:opacity-10 transition-all duration-700"
          style={{ backgroundColor: 'var(--accent-highlight)' }}
        />
      </div>

      {/* 1. Terminal Boot Intro (plays once per session) */}
      {showBootIntro && (
        <TerminalBootIntro onComplete={handleBootComplete} />
      )}

      {/* 2. Sticky Navbar with Reliable Contact Trigger */}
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

      {/* 5. Minimal Code-Comment Footer */}
      <Footer />

    </div>
  );
}
