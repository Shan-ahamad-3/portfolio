import { useState, useEffect } from 'react';

/**
 * Tracks the current active section for sticky navbar highlighting.
 * Strips any stale URL hash on initial load at the top of the page,
 * returns '' while in the Hero, and highlights sections accurately on scroll.
 */
export function useActiveSection(sectionIds, offset = 140) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash && window.scrollY < 40) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY < 100) {
            setActiveSection('');
            ticking = false;
            return;
          }

          const isAtBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
          if (isAtBottom && sectionIds.length > 0) {
            setActiveSection(sectionIds[sectionIds.length - 1]);
            ticking = false;
            return;
          }

          let current = '';
          for (let i = sectionIds.length - 1; i >= 0; i--) {
            const sectionId = sectionIds[i];
            const element = document.getElementById(sectionId);
            if (element) {
              const rect = element.getBoundingClientRect();
              if (rect.top <= offset && rect.bottom > 80) {
                current = sectionId;
                break;
              }
            }
          }

          setActiveSection(current);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeSection;
}
