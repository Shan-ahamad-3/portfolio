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
    <div className={`relative min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent-primary)] selection:text-[#050707] transition-colors duration-300 ${hasCompletedIntro ? 'animate-portfolio-in' : ''}`}>
      
      {/* Direction 2 Atmospheric Swiss Grid Canvas */}
      <div 
        aria-hidden="true" 
        className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden"
      >
        {/* Subtle architectural Swiss blueprint hairline grid (64px x 64px) */}
        <div className="absolute inset-0 swiss-blueprint-grid opacity-70" />

        {/* Ambient Restrained Glacial Ice Blue (#38BDF8/10) and Chrome (#D8D8D8/08) Light */}
        {/* Top-Left Glacial Ice Glow */}
        <div className="absolute top-[-5%] left-[-5%] w-[480px] h-[480px] rounded-full bg-[#38BDF8]/10 blur-[140px]" />

        {/* Mid-Right Chrome Silver Glow */}
        <div className="absolute top-[35%] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#D8D8D8]/08 blur-[150px]" />

        {/* Bottom-Center Glacial Frost Blend */}
        <div className="absolute bottom-[-10%] left-[20%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#38BDF8]/08 via-[#A0CED9]/06 to-transparent blur-[160px]" />
      </div>

      {/* 1. Terminal Boot Intro (plays once per session) */}
      {showBootIntro && (
        <TerminalBootIntro onComplete={handleBootComplete} />
      )}

      {/* 2. Precision Glass Navbar */}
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

      {/* 5. High-Contrast Swiss Colophon Footer */}
      <Footer />

    </div>
  );
}
